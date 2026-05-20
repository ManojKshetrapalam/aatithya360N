import { Controller, Get, Post, Body, Query, Param, UseGuards, Request } from '@nestjs/common';
import { HotelsService } from './hotels.service';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('hotels')
export class HotelsController {
  constructor(private hotelsService: HotelsService) {}

  @Get()
  async getHotels(@Query('destination') destinationSlug?: string) {
    return this.hotelsService.getHotels(destinationSlug);
  }

  @Get(':slug')
  async getHotelBySlug(@Param('slug') slug: string) {
    return this.hotelsService.getHotelBySlug(slug);
  }

  @Get(':id/rooms')
  async getRooms(@Param('id') hotelId: string) {
    return this.hotelsService.getRoomTypes(hotelId);
  }

  @Get('rooms/:roomTypeId/availability')
  async getRoomAvailability(
    @Param('roomTypeId') roomTypeId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string
  ) {
    return this.hotelsService.getRoomAvailability(
      roomTypeId,
      new Date(startDate),
      new Date(endDate)
    );
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.VENDOR)
  async createHotel(@Request() req: any, @Body() body: any) {
    // If Admin, vendorProfileId must be passed in body, otherwise derived from vendor profile
    let vendorProfileId = body.vendorProfileId;
    if (req.user.role === UserRole.VENDOR) {
      const profile = await this.hotelsService['prisma'].vendorProfile.findUnique({
        where: { userId: req.user.id },
      });
      vendorProfileId = profile.id;
    }
    return this.hotelsService.createHotel(vendorProfileId, body);
  }

  @Post(':id/rooms')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.VENDOR)
  async createRoomType(@Param('id') hotelId: string, @Body() body: any) {
    return this.hotelsService.createRoomType(hotelId, body);
  }

  @Post('rooms/:roomTypeId/availability')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.VENDOR)
  async setRoomAvailability(
    @Param('roomTypeId') roomTypeId: string,
    @Body() body: { date: string; priceOverride?: number; status?: string }
  ) {
    return this.hotelsService.setRoomAvailability(
      roomTypeId,
      new Date(body.date),
      body.priceOverride,
      body.status
    );
  }
}
