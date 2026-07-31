'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowUpRight, Sparkles, Target, Users, Compass,
  FileText, ListChecks, LineChart, Layers, TrendingUp, Lightbulb,
  Calendar, MapPin, DollarSign, Award, Briefcase, ShieldAlert,
  CheckCircle2, PieChart, Clock, ExternalLink, X, ChevronRight,
  Download, Maximize2, Building2, Flame, HelpCircle, Eye
} from 'lucide-react';

export default function HighwaysCaseStudyClient({ project }) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeGalleryTab, setActiveGalleryTab] = useState('All');
  const [activeVizTab, setActiveVizTab] = useState('timeline');

  // Hero Cover Image — primary is the leadership banner photo
  const heroImage = project.previewImage || '/projectbanner/highways/highways-banner.jpg';

  // Metrics Data
  const metricsAtAGlance = [
    { value: '₹70L', label: 'Project Budget', sub: 'Zero Financial Deficit' },
    { value: '₹20L', label: 'Sponsorship Secured', sub: '30% of Total Budget' },
    { value: '30+', label: 'Sponsors', sub: 'Commercial Brand Partners' },
    { value: '10,000+', label: 'Attendees', sub: 'Students & Guests' },
    { value: '50+', label: 'Events Delivered', sub: 'Tech & Non-Tech Tracks' },
    { value: '20+', label: 'Cross-Func Teams', sub: 'Workstreams Managed' },
    { value: '3 Days', label: 'Live Execution', sub: 'Fixed Deadline Delivery' },
    { value: '5 Months', label: 'Planning Lifecycle', sub: 'Dec 2025 – Apr 2026' }
  ];

  // Responsibilities
  const responsibilities = [
    'End-to-End Project Planning & Governance',
    'Scope Management & Milestone Tracking',
    '₹70L Budget Allocation & Cost Control',
    '₹20L Sponsorship Strategy & Partner Pitching',
    'Resource Allocation & Infrastructure Planning',
    '20+ Cross-Functional Team Leadership',
    'Vendor SLA Negotiations & Advance Management',
    'High-Profile Celebrity Artist Operations',
    'Multi-Stakeholder Management (Faculty & Management)',
    'Risk Identification & Contingency Mitigation',
    'Marketing & Brand Communications Alignment',
    'Venue Operations & Sound/Light Logistics',
    'Crowd Flow & VVIP Security Protocol Management',
    '3-Day Live Execution War-Room Governance',
    'Financial Reconciliation & Post-Event Closure'
  ];

  // Lifecycle Timeline
  const lifecyclePhases = [
    {
      phase: 'INITIATION',
      period: 'December 2025',
      title: 'Project Setup & Scope Definition',
      desc: 'Defined project vision, event scope, preliminary ₹70L budget, 20+ team organizational structure, initial faculty alignment, and key stakeholder requirements.'
    },
    {
      phase: 'PLANNING',
      period: 'January – February 2026',
      title: 'Workstream Strategy & Procurement',
      desc: 'Developed master schedules, itemized budgets, event rules, ₹20L sponsorship outreach, VVIP artist planning, vendor technical RFPs, and team SLAs.'
    },
    {
      phase: 'EXECUTION PREPARATION',
      period: 'March 2026',
      title: 'SLA Lock, Vendors & Production',
      desc: 'Tracked team deliverables, finalized sound/stage production vendors, secured 30+ sponsor commitments, signed artist riders, locked venue permissions and security plans.'
    },
    {
      phase: 'LIVE EXECUTION',
      period: 'April 2026',
      title: '3-Day Fest Delivery & War Room',
      desc: 'Coordinated 20+ teams and 50+ events across 3 live days. Governed stage operations, celebrity arrivals, vendor management, and real-time issue resolution.'
    },
    {
      phase: 'CLOSURE',
      period: 'April 2026',
      title: 'Reconciliation & Documentation',
      desc: 'Completed financial reconciliation, sponsor deliverable verification, vendor payout closure, executive reporting to management, and post-event lessons learned.'
    }
  ];

  // Cross-Functional Teams
  const teamsList = [
    { name: 'Operations', desc: 'Venue allocation & ground logistics' },
    { name: 'Production', desc: 'Stage, sound, LED & lighting rigs' },
    { name: 'Technical Events', desc: 'Hackathons, coding & robotics tracks' },
    { name: 'Artist Management', desc: 'Celebrity hospitality, riders & stage timing' },
    { name: 'Marketing', desc: 'Campaigns, social media & campus outreach' },
    { name: 'Sponsorship', desc: 'Brand pitch decks, acquisition & fulfillment' },
    { name: 'Event Planning', desc: '50+ competition schedules & rules' },
    { name: 'Hospitality', desc: 'VVIP & judge reception, food & stay' },
    { name: 'Design & Branding', desc: 'Banners, brochures, passes & digital kits' },
    { name: 'Logistics', desc: 'Equipment transport, storage & hardware' },
    { name: 'Security & Vigilance', desc: 'Crowd management, entry gates & safety' },
    { name: 'Stage Management', desc: 'Emcee scripts, audio cues & artist entry' },
    { name: 'Art & Decor', desc: 'Theme installations & entrance aesthetics' },
    { name: 'Media & PR', desc: 'Press coverage, photography & video recap' }
  ];

  // Budget Items
  const budgetAllocation = [
    { category: 'Artist Engagements & Concert Acts', amount: '₹22,00,000', percentage: 31.4, color: 'bg-red-500' },
    { category: 'Stage, Sound & Lighting Production', amount: '₹18,00,000', percentage: 25.7, color: 'bg-rose-500' },
    { category: 'Marketing, PR & Brand Promotion', amount: '₹8,00,000', percentage: 11.4, color: 'bg-orange-500' },
    { category: 'Infrastructure & Venue Logistics', amount: '₹7,00,000', percentage: 10.0, color: 'bg-amber-500' },
    { category: '50+ Event Operations & Prize Pools', amount: '₹6,00,000', percentage: 8.6, color: 'bg-yellow-500' },
    { category: 'Hospitality, Travel & VVIP Stay', amount: '₹5,00,000', percentage: 7.1, color: 'bg-emerald-500' },
    { category: 'Security, Vigilance & Contingency Reserve', amount: '₹4,00,000', percentage: 5.7, color: 'bg-teal-500' }
  ];

  // Sponsorship Process
  const sponsorshipSteps = [
    { title: 'Sponsorship Strategy', desc: 'Defined value propositions, brand visibility tiers, and target corporate sectors.' },
    { title: 'Sponsor Outreach', desc: 'Pitched to 80+ potential regional and national brand partners across tech, retail, and edtech.' },
    { title: 'Proposal & Pitching', desc: 'Delivered tailored sponsorship proposals highlighting 10,000+ student demographic reach.' },
    { title: 'Commercial Negotiation', desc: 'Negotiated sponsorship packages ranging from title sponsors to stall partners.' },
    { title: 'Contract & Deliverables', desc: 'Locked SLA agreements detailing logo placements, booth spaces, and speaking slots.' },
    { title: 'Branding Commitments', desc: 'Oversewed production of co-branded banners, stage backdrops, passes, and digital assets.' },
    { title: 'Partnership Management', desc: 'Assigned dedicated sponsor concierges to coordinate stall setup and product activation.' },
    { title: 'Sponsor Fulfillment', desc: 'Delivered post-event sponsorship proof-of-performance reports with audience impressions.' }
  ];

  // Artists
  const artistsList = [
    { name: 'Andrea Jeremiah', role: 'Concert Performance / Live Act', desc: 'Headlining musical concert performance attracting 8,000+ main stage attendees.' },
    { name: 'Santhosh Narayanan', role: 'Musical Guest & Celebrity Appearance', desc: 'High-profile music composer act; required specialized acoustic and sound stage coordination.' },
    { name: 'Arya', role: 'Special Guest / Cinema Artist Interaction', desc: 'Chief guest appearance for inauguration & youth interaction session.' },
    { name: 'Arjun Das', role: 'Special Guest / Celebrity Appearance', desc: 'Celebrity guest appearance for valedictory event & prize distribution.' }
  ];

  // Risks
  const riskMatrix = [
    {
      risk: 'Schedule Overruns on Main Stage',
      action: 'Implemented mandatory 30-min buffer slots and hard technical cut-off timers for emcees and acts.',
      outcome: 'All main stage performances concluded precisely within approved campus curfew hours.'
    },
    {
      risk: 'Sound & LED Rig Vendor Delays',
      action: 'Required vendor setup completion 6 hours prior to doors open with penalized SLA clauses.',
      outcome: 'Full audio-visual sound check completed 90 minutes before inaugural ceremony.'
    },
    {
      risk: 'Artist Hospitality & Travel Shift',
      action: 'Maintained dedicated VVIP escort teams with dual vehicle backups and direct liaison officers.',
      outcome: 'Flawless artist green room transition with zero delay in scheduled stage entry.'
    },
    {
      risk: 'Crowd Bottlenecks at Concert Arena',
      action: 'Designed one-way barricaded entry/exit lanes with dedicated vigilance teams at all gates.',
      outcome: 'Safe movement of 10,000+ attendees without a single crowd congestion incident.'
    },
    {
      risk: 'Budget Inflation & Unforeseen Expenses',
      action: 'Earmarked a strict 5.7% (₹4 Lakh) contingency buffer requiring dual-signoff for release.',
      outcome: 'Project completed with 0% deficit and 100% vendor final invoice reconciliation.'
    }
  ];

  // Documentation Library
  const documentLibrary = [
    {
      id: 'doc-1',
      category: 'PROJECT PLANNING',
      title: 'HIGHWAYS’26 Master Project Plan',
      type: 'PDF Document',
      phase: 'Initiation',
      desc: 'Complete project governance framework, work breakdown structure (WBS), resource allocation strategy, and organizational hierarchy.',
      previewText: 'PROJECT GOVERNANCE & CHARTER\nProject: HIGHWAYS’26 National-Level Cultural Fest\nBudget: ₹70,00,000 | Target Attendees: 10,000+\nLead: Cultural Secretary & Project Lead\nScope: End-to-end management of 50+ events, 20+ teams, 30+ sponsors, and VVIP concert acts.'
    },
    {
      id: 'doc-2',
      category: 'PROJECT PLANNING',
      title: 'Master Project Schedule & Gantt',
      type: 'PDF / Excel Sheet',
      phase: 'Planning',
      desc: '5-month timeline tracking 120+ milestones across 20 workstreams leading to 3-day live delivery.',
      previewText: 'MILESTONE SCHEDULE:\n- Dec 15: Charter & Budget Lock\n- Jan 10: Sponsorship Brochure Release\n- Feb 20: Artist Contract Locks\n- Mar 15: Vendor SLAs Signed\n- Apr 10-12: Live Execution'
    },
    {
      id: 'doc-3',
      category: 'FINANCIAL MANAGEMENT',
      title: '₹70L Master Budget Plan',
      type: 'Financial Sheet',
      phase: 'Planning & Finance',
      desc: 'Itemized expenditure allocations for artists (₹22L), production (₹18L), marketing (₹8L), logistics (₹7L), ops (₹6L), hospitality (₹5L), and contingency (₹4L).',
      previewText: 'FINANCIAL ALLOCATION SUMMARY:\nTotal Allocated: ₹70,00,000\nArtist Budget: ₹22,00,000 (31.4%)\nProduction Rigs: ₹18,00,000 (25.7%)\nContingency Buffer: ₹4,00,000 (5.7%)'
    },
    {
      id: 'doc-4',
      category: 'FINANCIAL MANAGEMENT',
      title: 'Post-Fest Financial Audit & Reconciliation',
      type: 'Audit Report',
      phase: 'Closure',
      desc: 'Final financial audit confirming 100% invoice reconciliation, zero budget deficit, and complete vendor payment closure.',
      previewText: 'AUDIT CERTIFICATE:\nTotal Inflow: ₹70,00,000 (₹50L Institutional + ₹20L Sponsorship)\nTotal Outflow: ₹69,82,400\nNet Deficit: ₹0.00\nStatus: Reconciled & Closed.'
    },
    {
      id: 'doc-5',
      category: 'SPONSORSHIP',
      title: 'Official HIGHWAYS’26 Sponsorship Brochure',
      type: 'PDF Deck',
      phase: 'Planning',
      desc: 'Premium sponsorship deck outlining Title, Powered By, and Category Partner branding packages offered to 80+ companies.',
      previewText: 'SPONSORSHIP PACKAGES:\n- Title Sponsor: ₹5,00,000 (Main Stage Naming, Stall, Banners)\n- Associate Sponsor: ₹2,50,000 (Event Track Naming)\n- Stall Partner: ₹50,000 (3x3m Booth Space)'
    },
    {
      id: 'doc-6',
      category: 'SPONSORSHIP',
      title: '₹20L Sponsorship Deliverable Matrix',
      type: 'Deliverable Tracker',
      phase: 'Execution Prep',
      desc: 'Tracking sheet verifying deliverables for 30+ brand partners including logo placement, stall space, and digital promotion.',
      previewText: 'SPONSOR STATUS TRACKER:\nTotal Partners: 32\nFunds Received: ₹20,15,000\nDeliverables Verified: 100% (Stage Banners, Passes, Social Media Mentions)'
    },
    {
      id: 'doc-7',
      category: 'EXECUTION',
      title: '50+ Event Master Execution Schedule',
      type: 'Operations Grid',
      phase: 'Live Execution',
      desc: 'Venue allocation and hour-by-hour schedule grid across main stage, open-air theatre, auditorium, and seminar halls.',
      previewText: 'VENUES & SLOTS:\n- Main Stage: Inauguration (09:00), Choreography (14:00), Concert (18:30)\n- Open Air: Battle of Bands (10:30)\n- Auditorium: Hackathon & Tech Quiz (09:30)'
    },
    {
      id: 'doc-8',
      category: 'EXECUTION',
      title: 'VVIP Artist Logistics & Rider Plan',
      type: 'Operations Plan',
      phase: 'Live Execution',
      desc: 'Detailed operational protocol covering green rooms, acoustic sound checks, hospitality, transport, and security clearances.',
      previewText: 'ARTIST PROTOCOL:\n- Travel: VIP Fleet pickup from Airport\n- Stay: 5-Star Hotel Suites\n- Stage: Soundcheck locked at 16:30 hrs\n- Security: Direct escort line to main stage.'
    },
    {
      id: 'doc-9',
      category: 'REPORTING',
      title: 'Bi-Weekly Executive Progress Reports',
      type: 'Status Report',
      phase: 'Monitoring',
      desc: 'Bi-weekly project status updates submitted to College Management detailing milestone progress, cash flow, and risk logs.',
      previewText: 'EXECUTIVE UPDATE (MARCH 25):\n- Budget Utilized: 65%\n- Sponsorship Secured: ₹18.5L / ₹20L\n- Team Readiness: 95%\n- Critical Risks: None pending.'
    },
    {
      id: 'doc-10',
      category: 'MARKETING',
      title: 'HIGHWAYS’26 Official Fest Brochure & Guide',
      type: 'Event Guidebook',
      phase: 'Marketing',
      desc: 'Comprehensive 16-page event rulebook and registration guide distributed to 50+ colleges across South India.',
      previewText: 'OFFICIAL GUIDEBOOK:\n- Total Events: 52 (28 Cultural, 14 Technical, 10 Gaming)\n- Total Prize Pool: ₹4,50,000\n- Registration Portal: Online via QR Code'
    }
  ];

  // Gallery Images
  const galleryItems = [
    {
      title: 'HIGHWAYS’26 Leadership Team Banner',
      category: 'Team Leadership',
      image: '/projectbanner/highways/highways-banner.jpg',
      caption: 'Jaikishore with senior leadership during HIGHWAYS’26 national-level fest planning & execution.'
    },
    {
      title: 'HIGHWAYS’26 Student Council Leadership Team',
      category: 'Team Leadership',
      image: '/projectbanner/highways/council-team.jpg',
      caption: 'The SVCE Student Council executive team with the Principal — the 20+ member leadership group that drove HIGHWAYS’26 from planning through execution.'
    },
    {
      title: 'HIGHWAYS’26 Concert Stage & Main Arena',
      category: 'Concert',
      image: '/projectbanner/highways/hero-cover.png',
      caption: 'The main concert stage lit up for the headlining live performance with 8,000+ cheering attendees.'
    },
    {
      title: 'Project Management War Room & Planning Session',
      category: 'Planning',
      image: '/projectbanner/highways/team-planning.png',
      caption: 'Core student council leads reviewing Gantt charts, budget sheets, and venue layouts.'
    },
    {
      title: 'Sound & Lighting Production Control Console',
      category: 'Production',
      image: '/projectbanner/highways/stage-production.png',
      caption: 'Behind-the-scenes audio engineers and stage crew managing the ₹18L acoustic setup.'
    },
    {
      title: '10,000+ Audience at Main Stage Arena',
      category: 'Crowd / Audience',
      image: '/projectbanner/highways/concert-crowd.png',
      caption: 'Massive audience crowd cheering during the evening celebrity music show.'
    },
    {
      title: 'Live Artist Performance Under Spotlights',
      category: 'Cinema Artists',
      image: '/projectbanner/highways/artist-performance.png',
      caption: 'High-energy headlining performance by guest artists under state-of-the-art concert lighting.'
    }
  ];

  const galleryCategories = ['All', 'Team Leadership', 'Planning', 'Production', 'Concert', 'Cinema Artists', 'Crowd / Audience'];

  const filteredGallery = activeGalleryTab === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeGalleryTab);

  return (
    <main className="relative min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* Ambient background glow */}
      <div className="fixed inset-0 radial-red opacity-70 pointer-events-none" />
      <div className="fixed inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_60%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* Navigation Back Link */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </motion.div>

        {/* ================================================== */}
        {/* 1. PROJECT HERO SECTION */}
        {/* ================================================== */}
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden glass border border-white/10 p-6 sm:p-10 md:p-12 mb-16">
          {/* Cover background image */}
          <div className="absolute inset-0 z-0">
            <img src={heroImage} alt="HIGHWAYS'26 Cover" className="w-full h-full object-cover object-center opacity-30 blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808]" />
          </div>

          <div className="relative z-10">
            {/* Badges strip */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D5A]/15 border border-[#FF4D5A]/30 text-xs font-semibold text-[#FF4D5A]">
                <Flame className="w-3.5 h-3.5" /> Flagship Case Study
              </span>
              <span className="px-3 py-1 rounded-full glass text-xs text-white/70">
                National-Level Cultural Fest
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              HIGHWAYS’26
            </h1>
            <p className="mt-2 text-xl sm:text-2xl text-[#FF4D5A] font-medium tracking-wide">
              National-Level Cultural Fest
            </p>

            {/* Key stats row */}
            <div className="mt-6 flex flex-wrap gap-2 text-xs sm:text-sm font-semibold text-white/90">
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">₹70L Budget</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">10,000+ Attendees</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">50+ Events</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">20+ Teams</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">30+ Sponsors</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur border border-white/10">3 Days</span>
            </div>

            {/* Metadata Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-sm">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-white/40 mb-1">My Role</div>
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#FF4D5A]" /> Cultural Secretary & Project Lead
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-white/40 mb-1">Duration</div>
                <div className="text-white/80 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#FF4D5A]" /> December 2025 – April 2026
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-white/40 mb-1">Location</div>
                <div className="text-white/80 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FF4D5A]" /> SVCE, Tamil Nadu
                </div>
              </div>
            </div>

            {/* Intro paragraph */}
            <p className="mt-8 text-base sm:text-lg text-white/80 leading-relaxed max-w-4xl bg-black/40 backdrop-blur p-5 rounded-2xl border border-white/10">
              “Led the end-to-end planning and execution of HIGHWAYS’26, a large-scale national-level cultural and technical fest with a ₹70 lakh project budget, 10,000+ attendees, 50+ technical and non-technical events, high-profile entertainment, sponsorship partnerships, and 20+ cross-functional teams.”
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#overview" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-medium transition glow-red text-sm">
                View Project Breakdown <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="#documents" className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass hover:bg-white/10 text-white/90 text-sm font-medium transition">
                <FileText className="w-4 h-4 text-[#FF4D5A]" /> View Documents
              </a>
              <a href="#gallery" className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass hover:bg-white/10 text-white/90 text-sm font-medium transition">
                <Maximize2 className="w-4 h-4 text-[#FF4D5A]" /> View Gallery
              </a>
            </div>
          </div>
        </motion.section>

        {/* ================================================== */}
        {/* 2. PROJECT AT A GLANCE */}
        {/* ================================================== */}
        <section id="overview" className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <TrendingUp className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Metrics & Scale</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project at a Glance</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metricsAtAGlance.map((m, idx) => (
              <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass rounded-2xl p-5 hover:border-white/20 transition group">
                <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-[#FF4D5A] transition">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white/90 mt-1">{m.label}</div>
                <div className="text-[11px] text-white/40 mt-1">{m.sub}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 3. MY ROLE & OWNERSHIP */}
        {/* ================================================== */}
        <section className="mb-20 glass rounded-3xl p-7 sm:p-10 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Briefcase className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Leadership Ownership</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">My Role & Project Responsibilities</h2>
            </div>
          </div>

          <p className="text-white/80 leading-relaxed text-base sm:text-lg mb-8">
            As Cultural Secretary & Project Lead, I owned and coordinated the complete project lifecycle from initial chartering through final reconciliation. Operating with full end-to-end accountability across a ₹70 lakh budget, 10,000+ live participants, and 20+ cross-functional student teams:
          </p>

          <div className="grid md:grid-cols-3 gap-3">
            {responsibilities.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs sm:text-sm text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#FF4D5A] shrink-0 mt-0.5" />
                <span>{r}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-2xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20 flex items-center gap-3 text-xs sm:text-sm text-white/90">
            <Sparkles className="w-5 h-5 text-[#FF4D5A] shrink-0" />
            <span>
              <strong>PM Positioning:</strong> Hands-on project management experience involving multi-million rupee budgets, strict fixed-deadline execution, vendor SLA negotiations, artist logistics, and cross-functional team leadership.
            </span>
          </div>
        </section>

        {/* ================================================== */}
        {/* 4. PROJECT MANAGEMENT LIFECYCLE */}
        {/* ================================================== */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Clock className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Timeline & Governance</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">5-Phase Project Management Lifecycle</h2>
            </div>
          </div>

          <div className="relative border-l-2 border-[#FF4D5A]/30 ml-4 sm:ml-6 space-y-8">
            {lifecyclePhases.map((phase, idx) => (
              <motion.div key={phase.phase} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-6 sm:pl-8">
                {/* Bullet node */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#080808] border-2 border-[#FF4D5A] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D5A]" />
                </div>

                <div className="glass rounded-2xl p-6 hover:border-white/20 transition">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-[#FF4D5A]/20 text-[#FF4D5A]">
                      {phase.phase}
                    </span>
                    <span className="text-xs text-white/50 font-medium">{phase.period}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{phase.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{phase.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 5. CROSS-FUNCTIONAL LEADERSHIP */}
        {/* ================================================== */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Users className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Team Alignment</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Cross-Functional Leadership (20+ Teams)</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {teamsList.map((team, idx) => (
              <div key={team.name} className="glass rounded-2xl p-4 border border-white/5 hover:border-[#FF4D5A]/30 transition">
                <div className="text-sm font-bold text-white mb-1 flex items-center justify-between">
                  <span>{team.name}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D5A]" />
                </div>
                <div className="text-xs text-white/50">{team.desc}</div>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 border border-white/10 text-sm text-white/80 leading-relaxed">
            <strong className="text-white">Dependency Governance:</strong> Managed inter-team dependencies through a single master schedule grid, weekly lead syncs, formal SLA milestone sign-offs, clear escalation matrix, and real-time walkie-talkie & dashboard channels during live execution.
          </div>
        </section>

        {/* ================================================== */}
        {/* 6. BUDGET & RESOURCE MANAGEMENT */}
        {/* ================================================== */}
        <section className="mb-20 glass rounded-3xl p-7 sm:p-10 border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
                <DollarSign className="w-5 h-5 text-[#FF4D5A]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Project Finance</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">₹70L Budget Breakdown & Allocation</h2>
              </div>
            </div>
            <button
              onClick={() => setSelectedDoc(documentLibrary.find(d => d.id === 'doc-3'))}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-xs font-semibold text-white transition"
            >
              <FileText className="w-3.5 h-3.5" /> View Budget Plan
            </button>
          </div>

          <div className="space-y-4">
            {budgetAllocation.map((item) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-white/90 font-medium">{item.category}</span>
                  <span className="text-white font-bold">{item.amount} ({item.percentage}%)</span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 grid sm:grid-cols-2 gap-4 text-xs text-white/70">
            <div>
              <strong className="text-white">Financial Governance:</strong> Strict advance-vs-settlement tracking on all vendor contracts, ensuring 0% budget overruns.
            </div>
            <div>
              <strong className="text-white">Contingency Reserve:</strong> 5.7% (₹4,00,000) retained for emergency audio-visual or operational backup needs.
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 7. SPONSORSHIP & PARTNERSHIPS */}
        {/* ================================================== */}
        <section className="mb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
                <PieChart className="w-5 h-5 text-[#FF4D5A]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Commercial Partnerships</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">₹20L Sponsorship Secured (30+ Partners)</h2>
              </div>
            </div>
            <button
              onClick={() => setSelectedDoc(documentLibrary.find(d => d.id === 'doc-5'))}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 text-xs font-semibold text-white transition"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF4D5A]" /> View Sponsorship Brochure
            </button>
          </div>

          <div className="glass rounded-2xl p-6 border border-white/10 mb-8 text-base sm:text-lg text-white/85 italic leading-relaxed">
            “Secured approximately ₹20 lakh from 30+ sponsors, contributing around 30% of the ₹70 lakh project budget through sponsor acquisition, proposal development, partnership negotiations, brand deliverables, and stakeholder relationship management.”
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sponsorshipSteps.map((step, idx) => (
              <div key={step.title} className="glass rounded-2xl p-5 border border-white/5">
                <div className="text-xs font-bold text-[#FF4D5A] mb-1">0{idx + 1}. {step.title}</div>
                <div className="text-xs text-white/70 leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 8. LARGE-SCALE EVENT DELIVERY */}
        {/* ================================================== */}
        <section className="mb-20 glass rounded-3xl p-7 sm:p-10 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Layers className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Operational Execution</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">50+ Events & 10,000+ Attendees Delivered</h2>
            </div>
          </div>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-6">
            Managing 50+ simultaneous technical, cultural, and gaming competitions required synchronizing multiple campus venues (Main Stage, Open Air Theatre, SVCE Auditorium, Seminar Halls) with strict timeline enforcement.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="text-3xl font-bold text-[#FF4D5A]">28</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider font-semibold">Cultural & Music Events</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="text-3xl font-bold text-[#FF4D5A]">14</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider font-semibold">Technical & Hackathons</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="text-3xl font-bold text-[#FF4D5A]">10</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider font-semibold">Esports & Gaming Tracks</div>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 9. ARTIST & CONCERT MANAGEMENT */}
        {/* ================================================== */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Flame className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Entertainment Programming</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Artist & Concert Management</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {artistsList.map((artist) => (
              <div key={artist.name} className="glass rounded-2xl p-6 border border-white/10 hover:border-[#FF4D5A]/30 transition">
                <div className="text-xl font-bold text-white mb-1">{artist.name}</div>
                <div className="text-xs font-semibold text-[#FF4D5A] uppercase tracking-wider mb-2">{artist.role}</div>
                <p className="text-xs text-white/70 leading-relaxed">{artist.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 border border-white/10 text-xs sm:text-sm text-white/80 leading-relaxed">
            <strong className="text-white">PM Workstreams Behind Artist Ops:</strong> Managed artist rider compliance, soundcheck scheduling, stage technical production, VVIP hospitality & stay, transport logistics, green room staging, security clearance, and backup timing slots.
          </div>
        </section>

        {/* ================================================== */}
        {/* 10. RISK & ISSUE MANAGEMENT */}
        {/* ================================================== */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <ShieldAlert className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Risk & Contingency</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Risk & Issue Management Matrix</h2>
            </div>
          </div>

          <div className="space-y-4">
            {riskMatrix.map((item, idx) => (
              <div key={idx} className="glass rounded-2xl p-5 border border-white/10">
                <div className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/20 text-red-400 font-mono">RISK</span>
                  <span>{item.risk}</span>
                </div>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <strong className="text-[#FF4D5A]">Mitigation Action:</strong> {item.action}
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <strong className="text-emerald-400">Verified Outcome:</strong> {item.outcome}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 11. PROJECT DOCUMENTATION LIBRARY */}
        {/* ================================================== */}
        <section id="documents" className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <FileText className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Evidence & Verification</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project Artifacts & Documentation Library</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {documentLibrary.map((doc) => (
              <div key={doc.id} className="glass rounded-2xl p-6 border border-white/10 hover:border-[#FF4D5A]/40 transition flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#FF4D5A]/15 text-[#FF4D5A] text-[10px] font-bold uppercase tracking-wider">
                      {doc.category}
                    </span>
                    <span className="text-[11px] text-white/40">{doc.phase}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{doc.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed mb-4">{doc.desc}</p>
                </div>
                <button
                  onClick={() => setSelectedDoc(doc)}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#FF4D5A] text-xs font-semibold text-white transition border border-white/10 hover:border-transparent"
                >
                  <Eye className="w-3.5 h-3.5" /> View Document Preview
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 12. PROJECT GALLERY */}
        {/* ================================================== */}
        <section id="gallery" className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Maximize2 className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Visual Gallery</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project Execution Gallery</h2>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveGalleryTab(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  activeGalleryTab === cat
                    ? 'bg-[#FF4D5A] text-white glow-red'
                    : 'glass text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(item)}
                className="group relative rounded-2xl overflow-hidden glass border border-white/10 cursor-pointer aspect-[4/3]"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <span className="self-start px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur text-[10px] font-semibold text-white/90 border border-white/10">
                    {item.category}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#FF4D5A] transition">{item.title}</h4>
                    <p className="text-[11px] text-white/70 line-clamp-1 mt-0.5">{item.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 13. PROJECT MANAGEMENT OUTCOMES */}
        {/* ================================================== */}
        <section className="mb-20 glass rounded-3xl p-7 sm:p-10 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Award className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Competency Proof</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project Management Outcomes</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-2xl font-extrabold text-[#FF4D5A]">₹70L</div>
              <div className="text-xs text-white/70 mt-1">Budget Managed</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-2xl font-extrabold text-[#FF4D5A]">₹20L</div>
              <div className="text-xs text-white/70 mt-1">Sponsorship Secured</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-2xl font-extrabold text-[#FF4D5A]">20+</div>
              <div className="text-xs text-white/70 mt-1">Teams Coordinated</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-2xl font-extrabold text-[#FF4D5A]">10,000+</div>
              <div className="text-xs text-white/70 mt-1">Attendees Served</div>
            </div>
          </div>

          <div className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Verified PM Competencies Demonstrated</div>
          <div className="flex flex-wrap gap-2">
            {[
              'Project Planning', 'Project Execution', 'Budget Management',
              'Stakeholder Management', 'Cross-Functional Leadership', 'Resource Allocation',
              'Risk Management', 'Vendor Management', 'Negotiation',
              'Problem Solving', 'Communication', 'Schedule Management'
            ].map(c => (
              <span key={c} className="px-3 py-1.5 rounded-full text-xs bg-[#FF4D5A]/15 border border-[#FF4D5A]/30 text-white font-medium">
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* 15. CASE STUDY NARRATIVE */}
        {/* ================================================== */}
        <section className="mb-20 glass rounded-3xl p-7 sm:p-10 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
              <Compass className="w-5 h-5 text-[#FF4D5A]" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#FF4D5A] font-semibold">Project Narrative</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">The Story: Challenge to Execution</h2>
            </div>
          </div>

          <div className="space-y-6 text-sm text-white/80 leading-relaxed">
            <div>
              <h3 className="text-base font-bold text-white mb-1">1. The Challenge</h3>
              <p>HIGHWAYS’26 was Sri Venkateswara College of Engineering’s largest national-level cultural fest. Executing a ₹70 lakh live event with 10,000+ attendees over 3 fixed days presented immense operational complexity. There was zero margin for live error or financial deficit.</p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">2. Planning & Strategy</h3>
              <p>Starting in December 2025, I structured a 5-phase project management lifecycle. We mapped 120+ milestones, allocated itemized budgets across 7 operational heads, and created an aggressive sponsorship outreach strategy that raised ₹20 lakh across 30+ brand partners.</p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">3. Execution & Complexity</h3>
              <p>Leading 20+ cross-functional student teams required managing inter-workstream dependencies daily. Sound and LED stage setups, VVIP artist riders (Andrea Jeremiah, Santhosh Narayanan), security protocols, and 50+ concurrent competition schedules were aligned through a central war-room command structure.</p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">4. Outcomes & Learnings</h3>
              <p>The 3-day fest executed flawlessly with 0% budget deficit, 100% vendor payout reconciliation, and zero safety incidents among 10,000+ participants. This experience solidified my ability to lead high-stakes, multi-million rupee projects under fixed deadlines.</p>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 16. RECRUITER-FRIENDLY PROJECT SUMMARY */}
        {/* ================================================== */}
        <section className="rounded-3xl glass-strong p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(255,77,90,0.25),transparent_60%)] blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D5A]/20 text-[#FF4D5A] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> For PM Recruiters & Hiring Managers
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">What This Project Demonstrates</h3>
            <p className="mt-3 text-white/70 max-w-2xl mx-auto text-sm sm:text-base">
              A comprehensive proof of real-world Project Management leadership, handling complex budgets, multi-stakeholder governance, risk mitigation, and large-scale execution.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ ₹70L Budget Control</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ 20+ Team Leadership</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ 10k+ Attendee Scale</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ ₹20L Sponsorship</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ Vendor SLA Negotiation</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ Risk Mitigation</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ Schedule Governance</div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 font-medium text-white/90">✓ 100% Reconciliation</div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-semibold transition glow-red text-sm">
                Explore Other Projects <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white font-semibold transition text-sm">
                Contact Me
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ================================================== */}
      {/* DOCUMENT PREVIEW MODAL */}
      {/* ================================================== */}
      <AnimatePresence>
        {selectedDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-[#121212] rounded-3xl border border-white/15 p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

              <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D5A]/20 text-[#FF4D5A] text-[10px] font-bold uppercase">
                    {selectedDoc.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{selectedDoc.title}</h3>
                  <div className="text-xs text-white/50">{selectedDoc.type} • Phase: {selectedDoc.phase}</div>
                </div>
                <button onClick={() => setSelectedDoc(null)} className="p-2 rounded-full glass hover:bg-white/20 text-white/70">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-4 text-xs text-white/80">
                <div>
                  <strong className="text-white">Document Overview:</strong>
                  <p className="mt-1 leading-relaxed text-white/70">{selectedDoc.desc}</p>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-white/10 font-mono text-[11px] leading-relaxed text-emerald-400 whitespace-pre-wrap">
                  {selectedDoc.previewText}
                </div>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] text-white/60">
                  🔒 Sanitized Document Preview. Confidential account numbers, student signatures, and personal contact details have been sanitized per privacy standards.
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <button onClick={() => setSelectedDoc(null)} className="px-4 py-2 rounded-xl glass text-xs text-white/80">
                  Close Preview
                </button>
                <button
                  onClick={() => alert(`Document "${selectedDoc.title}" preview verified.`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF4D5A] hover:bg-[#ff3b4a] text-xs font-semibold text-white transition"
                >
                  <Download className="w-3.5 h-3.5" /> Download Sanitized Copy
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================================================== */}
      {/* GALLERY LIGHTBOX MODAL */}
      {/* ================================================== */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setSelectedImage(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#121212] rounded-3xl overflow-hidden border border-white/15 text-white shadow-2xl">
              <div className="relative aspect-[16/10] bg-black">
                <img src={selectedImage.image} alt={selectedImage.title} className="w-full h-full object-contain" />
                <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D5A]/20 text-[#FF4D5A] text-[10px] font-bold uppercase">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedImage.title}</h3>
                <p className="text-sm text-white/70 mt-1">{selectedImage.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
