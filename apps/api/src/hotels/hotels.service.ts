import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class HotelsService {
  constructor(private prisma: PrismaService) {}

  async getHotels(destinationSlug?: string) {
    const where: any = {};
    if (destinationSlug) {
      where.destination = { slug: destinationSlug };
    }
    return this.prisma.hotel.findMany({
      where,
      include: { destination: true, rooms: true },
      orderBy: { stars: 'desc' },
    });
  }

  async getHotelBySlug(slug: string) {
    const hotel = await this.prisma.hotel.findUnique({
      where: { slug },
      include: { destination: true, rooms: true },
    });
    if (!hotel) {
      throw new NotFoundException(`Hotel with slug "${slug}" not found`);
    }
    return hotel;
  }

  async getRoomTypes(hotelId: string) {
    return this.prisma.roomType.findMany({
      where: { hotelId },
    });
  }

  async getRoomAvailability(roomTypeId: string, startDate: Date, endDate: Date) {
    return this.prisma.roomAvailability.findMany({
      where: {
        roomTypeId,
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      },
      orderBy: { date: 'asc' },
    });
  }

  async createHotel(vendorProfileId: string, data: any) {
    return this.prisma.hotel.create({
      data: {
        vendorProfileId,
        destinationId: data.destinationId,
        slug: data.slug,
        name: data.name,
        description: data.description,
        stars: data.stars || 3,
        address: data.address,
        amenities: data.amenities || [],
        coverImage: data.coverImage,
        images: data.images || [],
        isFeatured: data.isFeatured || false,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
      },
    });
  }

  async createRoomType(hotelId: string, data: any) {
    return this.prisma.roomType.create({
      data: {
        hotelId,
        name: data.name,
        description: data.description,
        basePrice: data.basePrice,
        capacityAdults: data.capacityAdults,
        capacityChildren: data.capacityChildren || 0,
        bedType: data.bedType,
        inventoryTotal: data.inventoryTotal,
        amenities: data.amenities || [],
      },
    });
  }

  async setRoomAvailability(roomTypeId: string, date: Date, priceOverride?: number, status?: string) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    return this.prisma.roomAvailability.upsert({
      where: {
        roomTypeId_date: {
          roomTypeId,
          date: d,
        },
      },
      update: {
        priceOverride,
        status,
      },
      create: {
        roomTypeId,
        date: d,
        priceOverride,
        status: status || 'AVAILABLE',
      },
    });
  }
}
