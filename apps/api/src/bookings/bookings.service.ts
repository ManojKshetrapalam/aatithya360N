import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { BookingStatus, PaymentStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  // 1. Tour Package Booking Calculation & Booking Creation
  async createTourBooking(customerId: string, data: {
    packageId: string;
    dateId: string;
    travelerCount: number;
    travelerDetails: any;
    couponCode?: string;
    affiliateId?: string;
    addOns?: any;
  }) {
    return this.prisma.$transaction(async (tx) => {
      // Fetch Package and Date details
      const pkg = await tx.tourPackage.findUnique({
        where: { id: data.packageId },
      });
      if (!pkg) throw new NotFoundException('Tour package not found');

      const pkgDate = await tx.tourPackageDate.findUnique({
        where: { id: data.dateId },
      });
      if (!pkgDate) throw new NotFoundException('Package date slot not found');

      // Check capacity
      if (pkgDate.status !== 'AVAILABLE' || pkgDate.bookedCount + data.travelerCount > pkgDate.capacity) {
        throw new BadRequestException('Requested travelers count exceeds date slot capacity');
      }

      // Calculate pricing
      const unitPrice = pkgDate.priceOverride ? Number(pkgDate.priceOverride) : Number(pkg.priceSale);
      const totalBase = unitPrice * data.travelerCount;

      // Apply coupon if exists
      let discount = 0;
      if (data.couponCode) {
        const coupon = await tx.coupon.findUnique({ where: { code: data.couponCode } });
        if (coupon && coupon.isActive && new Date() >= coupon.startsAt && new Date() <= coupon.endsAt) {
          if (totalBase >= Number(coupon.minBookingValue)) {
            if (coupon.discountType === 'PERCENTAGE') {
              discount = totalBase * (Number(coupon.value) / 100);
              if (coupon.maxDiscount && discount > Number(coupon.maxDiscount)) {
                discount = Number(coupon.maxDiscount);
              }
            } else if (coupon.discountType === 'FLAT') {
              discount = Number(coupon.value);
            }
          }
        }
      }

      // Calculate GST (Tours is 5% flat operator GST)
      const taxableAmount = totalBase - discount;
      const gstRate = Number(pkg.gstRate) / 100;
      const gstAmount = taxableAmount * gstRate;
      const payableAmount = taxableAmount + gstAmount;

      // Calculate affiliate commission (if referred)
      let commissionEarned = 0;
      let affiliateProfileId: string | null = null;
      if (data.affiliateId) {
        const affiliate = await tx.affiliateProfile.findUnique({
          where: { id: data.affiliateId },
        });
        if (affiliate && affiliate.kycStatus === 'APPROVED') {
          affiliateProfileId = affiliate.id;
          commissionEarned = taxableAmount * (Number(affiliate.commissionRate) / 100);
        }
      }

      // Generate Invoice & Booking Numbers
      const uniqueSuffix = Math.floor(1000 + Math.random() * 9000);
      const dateString = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const bookingNo = `AAT-T-${dateString}-${uniqueSuffix}`;

      // Register Booking
      const booking = await tx.tourBooking.create({
        data: {
          bookingNo,
          packageId: pkg.id,
          dateId: pkgDate.id,
          customerId,
          affiliateId: affiliateProfileId,
          status: BookingStatus.PENDING_PAYMENT,
          travelerCount: data.travelerCount,
          travelerDetails: data.travelerDetails,
          addOns: data.addOns || {},
          totalAmount: totalBase,
          gstAmount,
          discountAmount: discount,
          payableAmount,
          commissionEarned,
        },
      });

      // Create a pending payment tracking record
      await tx.payment.create({
        data: {
          tourBookingId: booking.id,
          gateway: 'RAZORPAY',
          gatewayOrderId: `order_${Math.random().toString(36).substring(2, 15)}`, // Mocking Razorpay Order ID for initial step
          amount: payableAmount,
          gstAmount,
          status: PaymentStatus.PENDING,
          invoiceNo: `INV-T-${dateString}-${uniqueSuffix}`,
        },
        include: { tourBooking: true }
      });

      return booking;
    });
  }

  // 2. Hotel Room Booking Calculation & Registration
  async createHotelBooking(customerId: string, data: {
    hotelId: string;
    roomTypeId: string;
    checkIn: string;
    checkOut: string;
    guestCount: number;
    guestDetails: any;
    couponCode?: string;
  }) {
    return this.prisma.$transaction(async (tx) => {
      const hotel = await tx.hotel.findUnique({ where: { id: data.hotelId } });
      if (!hotel) throw new NotFoundException('Hotel not found');

      const roomType = await tx.roomType.findUnique({ where: { id: data.roomTypeId } });
      if (!roomType) throw new NotFoundException('Room type not found');

      const checkInDate = new Date(data.checkIn);
      const checkOutDate = new Date(data.checkOut);
      const daysCount = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysCount <= 0) throw new BadRequestException('Checkout date must be after Checkin date');

      // Loop through check-in to check-out dates to confirm availability and extract rates
      let totalBase = 0;
      for (let i = 0; i < daysCount; i++) {
        const currentDate = new Date(checkInDate);
        currentDate.setDate(checkInDate.getDate() + i);
        currentDate.setHours(0, 0, 0, 0);

        // Fetch availability row
        const availability = await tx.roomAvailability.findUnique({
          where: {
            roomTypeId_date: {
              roomTypeId: roomType.id,
              date: currentDate,
            },
          },
        });

        if (!availability || availability.status !== 'AVAILABLE' || availability.inventoryBooked >= roomType.inventoryTotal) {
          throw new BadRequestException(`Room type is unavailable on ${currentDate.toDateString()}`);
        }

        // Seasonal price override
        const priceForDay = availability.priceOverride ? Number(availability.priceOverride) : Number(roomType.basePrice);
        totalBase += priceForDay;
      }

      // Calculate dynamic room tariff per night to define GST rates (India-ready HSN/SAC rules)
      const avgNightlyTariff = totalBase / daysCount;
      let gstPercent = 12.00; // 12% if < 7500 INR
      if (avgNightlyTariff >= 7500.00) {
        gstPercent = 18.00; // 18% if >= 7500 INR
      }

      // Apply coupon if exists
      let discount = 0;
      if (data.couponCode) {
        const coupon = await tx.coupon.findUnique({ where: { code: data.couponCode } });
        if (coupon && coupon.isActive && new Date() >= coupon.startsAt && new Date() <= coupon.endsAt) {
          if (totalBase >= Number(coupon.minBookingValue)) {
            if (coupon.discountType === 'PERCENTAGE') {
              discount = totalBase * (Number(coupon.value) / 100);
              if (coupon.maxDiscount && discount > Number(coupon.maxDiscount)) {
                discount = Number(coupon.maxDiscount);
              }
            } else if (coupon.discountType === 'FLAT') {
              discount = Number(coupon.value);
            }
          }
        }
      }

      const taxableAmount = totalBase - discount;
      const gstAmount = taxableAmount * (gstPercent / 100);
      const payableAmount = taxableAmount + gstAmount;

      // Register Hotel Booking
      const uniqueSuffix = Math.floor(1000 + Math.random() * 9000);
      const dateString = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const bookingNo = `AAT-H-${dateString}-${uniqueSuffix}`;

      const booking = await tx.hotelBooking.create({
        data: {
          bookingNo,
          hotelId: hotel.id,
          roomTypeId: roomType.id,
          customerId,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          status: BookingStatus.PENDING_PAYMENT,
          guestCount: data.guestCount,
          guestDetails: data.guestDetails,
          totalAmount: totalBase,
          gstAmount,
          discountAmount: discount,
          payableAmount,
        },
      });

      // Register Pending Payment
      await tx.payment.create({
        data: {
          hotelBookingId: booking.id,
          gateway: 'RAZORPAY',
          gatewayOrderId: `order_${Math.random().toString(36).substring(2, 15)}`,
          amount: payableAmount,
          gstAmount,
          status: PaymentStatus.PENDING,
          invoiceNo: `INV-H-${dateString}-${uniqueSuffix}`,
        },
      });

      return booking;
    });
  }

  // 3. Confirm Payment (Typically triggered by Razorpay payment hooks)
  async confirmPayment(gatewayOrderId: string, gatewayPaymentId: string, gatewaySignature: string) {
    return this.prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { gatewayOrderId },
        include: { tourBooking: true, hotelBooking: true },
      });
      if (!payment) throw new NotFoundException('Payment record not found');

      // Update payment
      const updatedPayment = await tx.payment.update({
        where: { gatewayOrderId },
        data: {
          gatewayPaymentId,
          gatewaySignature,
          status: PaymentStatus.SUCCESS,
        },
      });

      // Update booking status & modify available calendars
      if (payment.tourBookingId && payment.tourBooking) {
        await tx.tourBooking.update({
          where: { id: payment.tourBookingId },
          data: { status: BookingStatus.CONFIRMED },
        });

        // Deduct calendar slots
        const tourBooking = payment.tourBooking;
        await tx.tourPackageDate.update({
          where: { id: tourBooking.dateId },
          data: {
            bookedCount: { increment: tourBooking.travelerCount },
          },
        });
      }

      if (payment.hotelBookingId && payment.hotelBooking) {
        await tx.hotelBooking.update({
          where: { id: payment.hotelBookingId },
          data: { status: BookingStatus.CONFIRMED },
        });

        // Increments booked rooms inside room availability calendar
        const hotelBooking = payment.hotelBooking;
        const checkInDate = new Date(hotelBooking.checkIn);
        const checkOutDate = new Date(hotelBooking.checkOut);
        const daysCount = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

        for (let i = 0; i < daysCount; i++) {
          const currentDate = new Date(checkInDate);
          currentDate.setDate(checkInDate.getDate() + i);
          currentDate.setHours(0, 0, 0, 0);

          await tx.roomAvailability.update({
            where: {
              roomTypeId_date: {
                roomTypeId: hotelBooking.roomTypeId,
                date: currentDate,
              },
            },
            data: {
              inventoryBooked: { increment: 1 },
            },
          });
        }
      }

      return updatedPayment;
    });
  }

  // 4. Retrieve Bookings for user / admin dashboards
  async getBookingsByUser(customerId: string) {
    const tours = await this.prisma.tourBooking.findMany({
      where: { customerId },
      include: { package: true, payments: true },
      orderBy: { createdAt: 'desc' },
    });
    const hotels = await this.prisma.hotelBooking.findMany({
      where: { customerId },
      include: { hotel: true, roomType: true, payments: true },
      orderBy: { createdAt: 'desc' },
    });
    return { tours, hotels };
  }

  async getAllBookings() {
    const tours = await this.prisma.tourBooking.findMany({
      include: { package: true, customer: true },
      orderBy: { createdAt: 'desc' },
    });
    const hotels = await this.prisma.hotelBooking.findMany({
      include: { hotel: true, customer: true, roomType: true },
      orderBy: { createdAt: 'desc' },
    });
    return { tours, hotels };
  }
}
