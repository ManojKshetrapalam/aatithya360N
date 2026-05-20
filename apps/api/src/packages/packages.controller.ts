import { Controller, Get, Post, Body, Query, Param, UseGuards } from '@nestjs/common';
import { PackagesService } from './packages.service';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('packages')
export class PackagesController {
  constructor(private packagesService: PackagesService) {}

  @Get('destinations')
  async getDestinations() {
    return this.packagesService.getDestinations();
  }

  @Get('destinations/featured')
  async getFeaturedDestinations() {
    return this.packagesService.getFeaturedDestinations();
  }

  @Get('destinations/:slug')
  async getDestinationBySlug(@Param('slug') slug: string) {
    return this.packagesService.getDestinationBySlug(slug);
  }

  @Get()
  async getPackages(
    @Query('destination') destinationSlug?: string,
    @Query('featured') isFeatured?: string
  ) {
    const featured = isFeatured === 'true' ? true : isFeatured === 'false' ? false : undefined;
    return this.packagesService.getPackages({ destinationSlug, isFeatured: featured });
  }

  @Get(':slug')
  async getPackageBySlug(@Param('slug') slug: string) {
    return this.packagesService.getPackageBySlug(slug);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.EDITOR)
  async createPackage(@Body() body: any) {
    return this.packagesService.createPackage(body);
  }

  @Post(':id/dates')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OPERATIONS)
  async addPackageDate(
    @Param('id') packageId: string,
    @Body() body: { startDate: string; endDate: string; capacity: number; priceOverride?: number }
  ) {
    return this.packagesService.addPackageDate(
      packageId,
      new Date(body.startDate),
      new Date(body.endDate),
      body.capacity,
      body.priceOverride
    );
  }
}
