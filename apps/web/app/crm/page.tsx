"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, User, Phone, Mail, Compass, Star, Plus, MoreHorizontal, ArrowRight, MessageSquare, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';

const mockAgents = ['Manoj Kumar', 'Anjali Sharma', 'Rohit Sen', 'Priya Patel'];

const initialLeads = [
  {
    id: 'LD-1029',
    client: 'Vikram & Radhika Mehta',
    email: 'vikram.mehta@gmail.com',
    phone: '+91 99100 88277',
    packageInterest: 'Royal Rajasthan Chronicle: Palaces & Dunes',
    priority: 'High',
    temp: 'Hot',
    status: 'Proposal Sent',
    score: 94,
    assignedAgent: 'Manoj Kumar',
    distributor: 'Automated Round-Robin Routing Active',
    notes: [
      { date: 'May 19, 2026', author: 'Manoj Kumar', text: 'Spoke regarding heritage suits. Prefers courtyard view at Taj Umaid Bhawan Jodhpur. Sending refined package.' },
      { date: 'May 18, 2026', author: 'System API', text: 'Lead ingested from Custom Itinerary builder. Score calculated: 94 (High engagement history).' },
    ]
  },
  {
    id: 'LD-1030',
    client: 'Siddharth Roy',
    email: 'siddharth.roy@outlook.com',
    phone: '+91 98111 22334',
    packageInterest: 'Ananda In The Himalayas Palace Wellness',
    priority: 'Medium',
    temp: 'Warm',
    status: 'Contacted',
    score: 72,
    assignedAgent: 'Anjali Sharma',
    distributor: 'Automated Round-Robin Routing Active',
    notes: [
      { date: 'May 17, 2026', author: 'Anjali Sharma', text: 'Client wants ayurvedic consultation. Requesting BAMS specialist availability calendar for pre-trip brief.' }
    ]
  },
  {
    id: 'LD-1031',
    client: 'Dr. Elizabeth Blackwell',
    email: 'e.blackwell@wellnessinstitute.org',
    phone: '+1 415 555 9812',
    packageInterest: 'Bespoke Private Group Charter',
    priority: 'High',
    temp: 'Hot',
    status: 'Lead Received',
    score: 98,
    assignedAgent: 'Manoj Kumar',
    distributor: 'Automated Round-Robin Routing Active',
    notes: [
      { date: 'May 20, 2026', author: 'System API', text: 'Lead ingested from high-value VIP corporate builder page. Immediate action recommended.' }
    ]
  },
  {
    id: 'LD-1032',
    client: 'Arjun & Neha Kapoor',
    email: 'arjun.kapoor@realtycorp.in',
    phone: '+91 97722 33445',
    packageInterest: 'Kerala Backwaters & Beach Escape',
    priority: 'Low',
    temp: 'Cold',
    status: 'Deposit Received',
    score: 45,
    assignedAgent: 'Rohit Sen',
    distributor: 'Automated Round-Robin Routing Active',
    notes: [
      { date: 'May 15, 2026', author: 'Rohit Sen', text: '50% advance booking deposit confirmed via Razorpay stub. Transaction: TXN-Razor-882903. Booking locked.' }
    ]
  }
];

const statusColumns = ['Lead Received', 'Contacted', 'Proposal Sent', 'Deposit Received'];

export default function SalesCrmDashboard() {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedLeadId, setSelectedLeadId] = useState<string>('LD-1029');
  const [newNote, setNewNote] = useState('');
  
  const currentLead = leads.find((l) => l.id === selectedLeadId) || leads[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const updatedLeads = leads.map((lead) => {
      if (lead.id === currentLead.id) {
        return {
          ...lead,
          notes: [
            {
              date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              author: 'Manoj Kumar (CRM Represent)',
              text: newNote
            },
            ...lead.notes
          ]
        };
      }
      return lead;
    });

    setLeads(updatedLeads);
    setNewNote('');
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium': return 'bg-yellow-50 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getTempStyle = (temp: string) => {
    switch (temp) {
      case 'Hot': return 'bg-rose-600 text-white';
      case 'Warm': return 'bg-orange-400 text-white';
      default: return 'bg-sky-400 text-white';
    }
  };

  return (
    <div className="bg-[#fbf9f1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-gold-200/50">
          <div>
            <h1 className="font-serif text-3xl font-bold text-secondary">Operational Sales CRM Pipeline</h1>
            <p className="text-sm text-gray-500 mt-1 font-sans">
              Balanced Round-Robin distribution active across 4 primary sales agents. Core lead score analytics synced.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs bg-green-100 text-green-800 font-bold border border-green-200 px-3 py-1.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Round-Robin Server Active
            </span>
            <button className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all">
              <Plus className="w-4 h-4" /> Add Custom Lead
            </button>
          </div>
        </div>

        {/* CRM Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statusColumns.map((col) => {
            const colLeads = leads.filter((l) => l.status === col);
            return (
              <div key={col} className="bg-white/50 border border-gold-200/30 rounded-3xl p-5 space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gold-100">
                  <h3 className="font-sans text-xs uppercase font-bold tracking-widest text-secondary">{col}</h3>
                  <span className="text-xs font-bold text-gold-600 bg-gold-100/50 px-2 py-0.5 rounded-full font-mono">
                    {colLeads.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all space-y-3 text-left ${
                        selectedLeadId === lead.id
                          ? 'border-gold-500 shadow-md ring-2 ring-gold-100'
                          : 'border-gold-200/30 hover:border-gold-300 shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold font-mono text-gray-400">{lead.id}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${getTempStyle(lead.temp)}`}>
                          {lead.temp}
                        </span>
                      </div>

                      <h4 className="font-serif text-sm font-bold text-secondary leading-tight">{lead.client}</h4>
                      
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                        <Compass className="w-3.5 h-3.5 text-gold-500" />
                        <span className="truncate max-w-[150px]">{lead.packageInterest}</span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gold-50/50 text-[10px]">
                        <span className={`px-2 py-0.5 rounded-full font-bold border ${getPriorityStyle(lead.priority)}`}>
                          {lead.priority} Priority
                        </span>
                        <span className="font-bold text-secondary bg-gold-50 px-1.5 py-0.5 rounded font-mono">
                          Score: {lead.score}%
                        </span>
                      </div>
                    </div>
                  ))}

                  {colLeads.length === 0 && (
                    <div className="p-8 text-center text-xs text-gray-400 italic">
                      Zero active leads.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lead Detail & Communications Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* Detail card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gold-200/40 p-6 sm:p-8 shadow-lg text-left space-y-6">
            <div className="flex justify-between items-start pb-4 border-b border-gold-100">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 font-mono">
                  Currently Auditing Client Lead {currentLead.id}
                </span>
                <h2 className="font-serif text-2xl font-bold text-secondary mt-1">{currentLead.client}</h2>
                <p className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                  <User className="w-3.5 h-3.5 text-gold-500" /> Assigned to Rep: <strong>{currentLead.assignedAgent}</strong>
                </p>
              </div>

              <span className="text-xs px-3 py-1.5 rounded-full bg-gold-50 border border-gold-200/60 font-bold text-secondary font-mono">
                Ingested via Round-Robin Queue
              </span>
            </div>

            {/* Demographics details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="flex items-center gap-2 bg-[#fbf9f1] p-3 rounded-xl border border-gold-100">
                <Mail className="w-4 h-4 text-gold-500" />
                <span className="text-secondary font-semibold">{currentLead.email}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#fbf9f1] p-3 rounded-xl border border-gold-100">
                <Phone className="w-4 h-4 text-gold-500" />
                <span className="text-secondary font-semibold">{currentLead.phone}</span>
              </div>
            </div>

            {/* Inferred product pathing */}
            <div className="p-4 rounded-xl border border-gold-200/60 space-y-2 text-xs">
              <h4 className="font-bold text-secondary uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-gold-500" /> Target Itinerary & Package Link
              </h4>
              <p className="text-gray-700">
                The client requested details regarding the: <strong>{currentLead.packageInterest}</strong>.
              </p>
              <div className="pt-2">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 text-xs text-gold-600 font-bold hover:underline"
                >
                  Inspect Itinerary Blueprint <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Lead Status Progression Monitor */}
            <div className="space-y-3">
              <h4 className="font-sans text-xs uppercase font-bold tracking-widest text-gold-600">Lead Progression Status</h4>
              <div className="flex items-center justify-between text-xs font-bold font-sans">
                {statusColumns.map((st, sIdx) => {
                  const isActive = currentLead.status === st;
                  const isPast = statusColumns.indexOf(currentLead.status) >= sIdx;
                  return (
                    <div key={st} className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono ${
                        isActive
                          ? 'bg-accent text-white'
                          : isPast
                          ? 'bg-secondary text-gold-400'
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        {sIdx + 1}
                      </span>
                      <span className={`hidden sm:inline ${isActive ? 'text-secondary font-extrabold' : 'text-gray-400'}`}>
                        {st}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CRM Internal Notes & Logs Column */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gold-200/40 p-6 shadow-lg text-left space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-secondary flex items-center gap-1.5 pb-2 border-b border-gold-100">
                <MessageSquare className="w-5 h-5 text-gold-500" />
                Communication Logs & Notes
              </h3>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {currentLead.notes.map((note, nIdx) => (
                  <div key={nIdx} className="p-4 rounded-xl bg-gold-50/40 border border-gold-100/60 text-xs space-y-1.5">
                    <div className="flex justify-between items-center font-bold text-secondary">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-gold-500" />
                        {note.author}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">{note.date}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{note.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Note addition */}
            <form onSubmit={handleAddNote} className="pt-4 border-t border-gold-100 space-y-3">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Append client callback summaries or custom package options..."
                rows={3}
                className="w-full p-3 text-xs rounded-xl border border-gold-200 bg-[#fbf9f1]/20 font-sans focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
              <button
                type="submit"
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
              >
                Log Internal Communication Note
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
