import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PackagesModule } from './packages/packages.module';
import { HotelsModule } from './hotels/hotels.module';
import { BookingsModule } from './bookings/bookings.module';
import { CrmModule } from './crm/crm.module';
import { BlogModule } from './blog/blog.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [
    AuthModule,
    PackagesModule,
    HotelsModule,
    BookingsModule,
    CrmModule,
    BlogModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
