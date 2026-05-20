import { Controller, Post, Get, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { CrmService } from './crm.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole, LeadStatus, LeadSource } from '@prisma/client';

class CreateLeadDto {
  source: LeadSource;
  name: string;
  email: string;
  phone: string;
  details: any;
}

@Controller('crm')
export class CrmController {
  constructor(private crmService: CrmService) {}

  @Post('leads')
  async createLead(@Body() dto: CreateLeadDto) {
    return this.crmService.createLead(dto);
  }

  @Get('leads')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OPERATIONS, UserRole.SALES)
  async getLeads(@Request() req: any) {
    if (req.user.role === UserRole.SALES) {
      return this.crmService.getLeadsByAgent(req.user.id);
    }
    return this.crmService.getAllLeads();
  }

  @Post('leads/:id/status')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OPERATIONS, UserRole.SALES)
  async updateStatus(
    @Param('id') leadId: string,
    @Body() body: { status: LeadStatus; followUpAt?: string }
  ) {
    const followUp = body.followUpAt ? new Date(body.followUpAt) : undefined;
    return this.crmService.updateLeadStatus(leadId, body.status, followUp);
  }

  @Post('leads/:id/notes')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OPERATIONS, UserRole.SALES)
  async addNote(
    @Param('id') leadId: string,
    @Request() req: any,
    @Body() body: { content: string }
  ) {
    return this.crmService.addNote(leadId, req.user.id, body.content);
  }
}
