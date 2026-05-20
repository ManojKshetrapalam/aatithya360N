import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PackagesService {
  constructor(private prisma: PrismaService) {}

  async getDestinations() {
    return this.prisma.destination.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async getFeaturedDestinations() {
    return this.prisma.destination.findMany({
      where: { isFeatured: true },
      take: 6,
    });
  }

  async getDestinationBySlug(slug: string) {
    const dest = await this.prisma.destination.findUnique({
      where: { slug },
      include: { packages: true, hotels: true },
    });
    if (!dest) {
      throw new NotFoundException(`Destination with slug "${slug}" not found`);
    }
    return dest;
  }

  async getPackages(filter?: { destinationSlug?: string; isFeatured?: boolean }) {
    const where: any = {};
    if (filter?.destinationSlug) {
      where.destination = { slug: filter.destinationSlug };
    }
    if (filter?.isFeatured !== undefined) {
      where.isFeatured = filter.isFeatured;
    }
    return this.prisma.tourPackage.findMany({
      where,
      include: { destination: true, dates: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPackageBySlug(slug: string) {
    const pkg = await this.prisma.tourPackage.findUnique({
      where: { slug },
      include: { destination: true, dates: true },
    });
    if (!pkg) {
      throw new NotFoundException(`Tour package with slug "${slug}" not found`);
    }
    return pkg;
  }

  async createPackage(data: any) {
    return this.prisma.tourPackage.create({
      data: {
        destinationId: data.destinationId,
        slug: data.slug,
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        durationDays: data.durationDays,
        durationNights: data.durationNights,
        priceBase: data.priceBase,
        priceSale: data.priceSale,
        gstRate: data.gstRate || 5.00,
        coverImage: data.coverImage,
        images: data.images || [],
        highlights: data.highlights || [],
        inclusions: data.inclusions || [],
        exclusions: data.exclusions || [],
        itineraryDraft: data.itineraryDraft,
        isFeatured: data.isFeatured || false,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        schemaData: data.schemaData,
      },
    });
  }

  async addPackageDate(packageId: string, startDate: Date, endDate: Date, capacity: number, priceOverride?: number) {
    return this.prisma.tourPackageDate.create({
      data: {
        packageId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        capacity,
        priceOverride,
      },
    });
  }
}
