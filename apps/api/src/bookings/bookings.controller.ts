import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('bookings')
export class BookingsController {
  constructor(private bookingsService: BookingsService) {}

  @Post('tour')
  @UseGuards(AuthGuard('jwt'))
  async bookTour(@Request() req: any, @Body() body: any) {
    return this.bookingsService.createTourBooking(req.user.id, body);
  }

  @Post('hotel')
  @UseGuards(AuthGuard('jwt'))
  async bookHotel(@Request() req: any, @Body() body: any) {
    return this.bookingsService.createHotelBooking(req.user.id, body);
  }

  @Post('confirm')
  async confirmPayment(@Body() body: { orderId: string; paymentId: string; signature: string }) {
    return this.bookingsService.confirmPayment(body.orderId, body.paymentId, body.signature);
  }

  @Get('my')
  @UseGuards(AuthGuard('jwt'))
  async getMyBookings(@Request() req: any) {
    return this.bookingsService.getBookingsByUser(req.user.id);
  }

  @Get('admin')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OPERATIONS, UserRole.SALES)
  async getAllBookings() {
    return this.bookingsService.getAllBookings();
  }
}
