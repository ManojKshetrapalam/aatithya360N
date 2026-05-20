import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { LeadStatus, LeadSource, UserRole } from '@prisma/client';

@Injectable()
export class CrmService {
  constructor(private prisma: PrismaService) {}

  // 1. Ingest Leads & Trigger Round-Robin Assignment
  async createLead(data: {
    source: LeadSource;
    name: string;
    email: string;
    phone: string;
    details: any;
  }) {
    // Find all active sales staff
    const agents = await this.prisma.user.findMany({
      where: { role: UserRole.SALES },
      orderBy: { createdAt: 'asc' },
    });

    let assignedToId: string | null = null;

    if (agents.length > 0) {
      // Find which agent has the lowest lead count to balance assignments (Round-Robin with balanced load!)
      const agentsWithCounts = await Promise.all(
        agents.map(async (agent) => {
          const count = await this.prisma.lead.count({
            where: { assignedToId: agent.id },
          });
          return { id: agent.id, count };
        })
      );

      // Sort by count ascending
      agentsWithCounts.sort((a, b) => a.count - b.count);
      assignedToId = agentsWithCounts[0].id;
    }

    // Create the lead
    return this.prisma.lead.create({
      data: {
        source: data.source,
        status: LeadStatus.NEW,
        name: data.name,
        email: data.email,
        phone: data.phone,
        details: data.details,
        assignedToId,
      },
    });
  }

  // 2. Fetch Leads assigned to a Sales Agent / All Leads for Admins
  async getLeadsByAgent(agentId: string) {
    return this.prisma.lead.findMany({
      where: { assignedToId: agentId },
      orderBy: { updatedAt: 'desc' },
      include: { notes: { include: { agent: true } } },
    });
  }

  async getAllLeads() {
    return this.prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: { assignedSales: true, notes: { include: { agent: true } } },
    });
  }

  // 3. Update Lead Status & Reminders
  async updateLeadStatus(leadId: string, status: LeadStatus, followUpAt?: Date) {
    const lead = await this.prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundException('Lead record not found');

    return this.prisma.lead.update({
      where: { id: leadId },
      data: {
        status,
        followUpAt: followUpAt ? new Date(followUpAt) : undefined,
      },
    });
  }

  // 4. Add Follow-up Note to Lead
  async addNote(leadId: string, agentId: string, content: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundException('Lead record not found');

    return this.prisma.leadNote.create({
      data: {
        leadId,
        agentId,
        content,
      },
      include: { agent: true },
    });
  }
}
