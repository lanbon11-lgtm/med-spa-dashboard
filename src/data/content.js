// ═══════════════════════════════════════════════
// Med Spa Front Desk Operations — Data Layer
// ═══════════════════════════════════════════════

export const NOTEBOOK_URL = 'https://notebooklm.google.com/notebook/b7b4a831-56e6-4e4e-80f5-3476b801259c';

export const heroStats = [
    { value: '38', label: 'Core Tasks' },
    { value: '83%', label: 'Automatable' },
    { value: '$150K+', label: 'Lost/yr to Missed Calls' },
    { value: '10+', label: 'Software Platforms' },
];

// ─── Section 1: 38 Tasks ─────────────────────
export const clientFacingTasks = [
    { id: 1, name: 'Greeting clients', freq: 'Every client', time: 'Ongoing' },
    { id: 2, name: 'Answering phone calls', freq: '20–30+ calls/day', time: '2–4 hrs/day' },
    { id: 3, name: 'Scheduling appointments', freq: 'Constant', time: '1–2 hrs/day' },
    { id: 4, name: 'Client check-in', freq: 'Every client', time: '5–10 min/client' },
    { id: 5, name: 'Client check-out', freq: 'Every client', time: '5–15 min/client' },
    { id: 6, name: 'Walk-in management', freq: 'Multiple/day', time: 'Variable' },
    { id: 7, name: 'Handling complaints', freq: 'As needed', time: '10–30 min each' },
    { id: 8, name: 'Service/product info', freq: 'Multiple/day', time: 'Ongoing' },
    { id: 9, name: 'Waiting area management', freq: 'Ongoing', time: 'Background' },
    { id: 10, name: 'Retail product sales', freq: 'At checkout', time: 'Variable' },
];

export const adminTasks = [
    { id: 11, name: 'Appointment calendar management', freq: 'Ongoing', time: '1–2 hrs/day' },
    { id: 12, name: 'Email response', freq: 'Throughout day', time: '30–60 min/day' },
    { id: 13, name: 'Text message response', freq: 'Throughout day', time: '30–60 min/day' },
    { id: 14, name: 'Appointment reminders', freq: 'Daily batch', time: '20–40 min/day' },
    { id: 15, name: 'No-show/cancellation management', freq: 'Daily', time: '20–30 min/day' },
    { id: 16, name: 'CRM updates', freq: 'After every visit', time: '5 min/client' },
    { id: 17, name: 'Payment processing', freq: 'Every client', time: '5 min/client' },
    { id: 18, name: 'Daily cash-out & settlements', freq: 'End of day', time: '15–30 min' },
    { id: 19, name: 'KPI tracking & data entry', freq: 'End of day', time: '15–20 min' },
    { id: 20, name: 'Prepping client files/charts', freq: 'Before each appt', time: '5 min/client' },
    { id: 21, name: 'Coordinating with providers', freq: 'Ongoing', time: 'Background' },
    { id: 22, name: 'Inventory/supply orders', freq: 'Weekly', time: '30–60 min/week' },
    { id: 23, name: 'Opening procedures', freq: 'Daily', time: '15–30 min' },
    { id: 24, name: 'Closing procedures', freq: 'Daily', time: '15–30 min' },
    { id: 25, name: 'Laundry cycles', freq: 'Ongoing', time: '30–60 min/day' },
    { id: 26, name: 'Shipping product orders', freq: 'As needed', time: 'Variable' },
    { id: 27, name: 'Social media monitoring', freq: 'Throughout day', time: '20–30 min/day' },
    { id: 28, name: 'Review collection', freq: 'At checkout', time: '2–3 min/client' },
    { id: 29, name: 'Insurance/billing tasks', freq: 'As needed', time: 'Variable' },
    { id: 30, name: 'Provider follow-up emails', freq: 'As requested', time: 'Variable' },
];

export const revenueTasks = [
    { id: 31, name: 'Upselling services', impact: 'Direct revenue' },
    { id: 32, name: 'Selling memberships', impact: 'Recurring revenue' },
    { id: 33, name: 'Selling packages', impact: 'Upfront revenue' },
    { id: 34, name: 'Managing gift cards', impact: 'Revenue + retention' },
    { id: 35, name: 'Rebooking at checkout', impact: 'Retention' },
    { id: 36, name: 'Filling empty slots', impact: 'Revenue recovery' },
    { id: 37, name: 'Promoting specials/events', impact: 'Marketing' },
    { id: 38, name: 'Testimonials & B/A content', impact: 'Marketing' },
];

// ─── Section 2: Hiring ───────────────────────
export const hiringRequirements = [
    { category: 'Education', detail: 'High school diploma minimum; associates degree or medical office training preferred' },
    { category: 'Experience', detail: '1–3 years in customer service, reception, or hospitality; med spa experience highly preferred' },
    { category: 'Technical Skills', detail: 'Proficiency in scheduling software (Zenoti, Boulevard, Mindbody, Vagaro), POS systems, EHR/EMR platforms' },
    { category: 'Personality', detail: 'Warm/welcoming, professional appearance, empathetic, high energy, calm under pressure' },
    { category: 'Competencies', detail: 'Multitasking, organizational skills, attention to detail, time management, conflict resolution' },
    { category: 'Communication', detail: 'Excellent phone manner, ability to explain medical/aesthetic services in layman terms' },
    { category: 'Sales Ability', detail: 'Comfort with upselling, closing memberships, discussing pricing confidently' },
    { category: 'Compliance', detail: 'HIPAA awareness, patient confidentiality, consent form procedures' },
    { category: 'Availability', detail: 'Weekends required, flexible hours, split-shift capability' },
    { category: 'Pay Range', detail: '$15–$25/hr base + commission on retail/memberships; ~$35K–$52K/year' },
];

export const interviewQuestions = [
    'How do you handle a high volume of calls and patients simultaneously?',
    'Describe a time you dealt with a difficult or upset client.',
    'How do you ensure patient confidentiality (HIPAA)?',
    'What experience do you have with medical billing, scheduling software, or POS systems?',
    'How do you manage your time and organize daily tasks?',
    'Are you comfortable discussing pricing and upselling services?',
    'This work can be repetitive — how do you stay motivated?',
    'Why is a good receptionist important for a business?',
];

// ─── Section 3: Training ─────────────────────
export const trainingPhases = [
    { phase: 'Week 1', title: 'Orientation', focus: 'Software training, service menu memorization, phone scripts, opening/closing procedures, HIPAA training', color: 'var(--accent-gold)' },
    { phase: 'Week 2', title: 'Shadowing', focus: 'Observing experienced staff, handling calls with supervision, practicing check-in/out', color: 'var(--accent-teal)' },
    { phase: 'Weeks 3–4', title: 'Supervised Solo', focus: 'Handling front desk independently with backup available, learning to manage the schedule', color: 'var(--primary)' },
    { phase: 'Month 2–3', title: 'Full Ramp-up', focus: 'Independent operation, sales training, handling edge cases, building confidence with consultations', color: 'var(--accent-rose)' },
];

export const trainingComponents = [
    { title: 'Software Systems', desc: 'Learning booking/POS/CRM platform in-depth — biggest learning curve', icon: 'Monitor' },
    { title: 'Service Menu', desc: 'Every treatment: what it does, who it\'s for, pricing, contraindications, duration', icon: 'FileText' },
    { title: 'Phone Scripts', desc: 'How to answer calls, handle inquiries, book appointments, handle pricing questions', icon: 'Phone' },
    { title: 'Check-in/out', desc: 'Step-by-step workflows for client arrivals and departures', icon: 'ClipboardList' },
    { title: 'Consent & Intake', desc: 'What\'s required for each service — forms, signatures, medical history', icon: 'Shield' },
    { title: 'HIPAA & Privacy', desc: 'Handling sensitive information, screen privacy, document storage', icon: 'Lock' },
    { title: 'Sales Training', desc: 'How to present memberships, packages, upsell add-ons', icon: 'TrendingUp' },
    { title: 'Emergency Handling', desc: 'De-escalation techniques, when to involve management', icon: 'AlertTriangle' },
    { title: 'Provider Coordination', desc: 'Understanding provider preferences, room setup, communication norms', icon: 'Users' },
    { title: 'Brand Voice', desc: 'How to represent the spa\'s luxury/wellness brand in every interaction', icon: 'Sparkles' },
];

// ─── Section 4: Software ─────────────────────
export const softwarePlatforms = [
    { name: 'Zenoti', bestFor: 'Enterprise, multi-location', features: 'Centralized ops, automation at scale, AI tools', price: 'Custom (enterprise)' },
    { name: 'Boulevard', bestFor: 'Upscale med spas', features: 'Precision scheduling, premium POS, smart calendar', price: 'From $369/mo' },
    { name: 'Mindbody', bestFor: 'Wellness & fitness crossover', features: 'Large marketplace, class scheduling, marketing', price: 'From $139/mo' },
    { name: 'Vagaro', bestFor: 'Budget-friendly small spas', features: 'Low-cost booking + POS, simple inventory', price: 'From $25/mo' },
    { name: 'Mangomint', bestFor: 'Boutique, design-forward', features: 'Clean UI, fast onboarding, retail tracking', price: 'From $165/mo' },
    { name: 'Pabau', bestFor: 'Clinical + business all-in-one', features: 'EMR, forms, inventory, batch tracking, marketing', price: 'From $69/mo' },
    { name: 'AestheticsPro', bestFor: 'Treatment-heavy med spas', features: 'Aesthetics-specific EMR + POS + inventory', price: 'From $160/mo' },
    { name: 'PatientNow', bestFor: 'Mid-to-large practices', features: 'Deep EMR + POS + marketing automation', price: 'Custom' },
    { name: 'OptiMantra', bestFor: 'Wellness/multi-modality', features: 'Lot-level inventory, dispensary tracking, telehealth', price: 'From $99/mo' },
    { name: 'Aesthetic Record', bestFor: 'Aesthetics-focused EMR', features: 'Consent forms, charting, before/after photos', price: 'From $150/mo' },
];

export const softwareCategories = [
    { category: 'Payment Processing', examples: 'Square, Stripe, CareCredit, Cherry, Klarna', use: 'Processing payments, financing plans' },
    { category: 'SMS/Text', examples: 'Twilio, Podium, Birdeye', use: 'Appointment reminders, confirmations' },
    { category: 'Email Marketing', examples: 'Mailchimp, Constant Contact', use: 'Campaigns, newsletters, follow-ups' },
    { category: 'Review Management', examples: 'Podium, Birdeye, Google Business', use: 'Collecting and managing reviews' },
    { category: 'Telehealth', examples: 'Doxy.me, platform built-in', use: 'Virtual consultations' },
    { category: 'Accounting', examples: 'QuickBooks, Xero', use: 'Financial tracking, payroll' },
    { category: 'Forms/Intake', examples: 'JotForm, platform built-in', use: 'Consent, intake, medical history' },
    { category: 'AI Voice/Chat', examples: 'My AI Front Desk, Callselor, VAPI', use: 'Answering calls 24/7, booking, FAQs' },
];

// ─── Section 5: Workflows ────────────────────
export const morningWorkflow = [
    'Arrive & unlock facility',
    'Disarm security system',
    'Turn on lights, music, computer systems, wax pots, equipment',
    'Start a load of laundry if needed',
    'Review today\'s appointment schedule',
    'Check voicemails from overnight / after-hours',
    'Check and respond to emails',
    'Check and respond to text messages',
    'Prep product pickup orders for the day',
    'Pull client files/charts for morning appointments',
    'Confirm today\'s appointments (send reminders if not automated)',
    'Brief providers on the day\'s schedule',
    'Ensure reception area is clean and welcoming',
];

export const middayWorkflow = [
    'Greet arriving clients',
    'Check clients in — verify info, collect intake/consent forms',
    'Answer incoming phone calls (20-30+/day)',
    'Respond to texts, emails, web chat, social DMs',
    'Coordinate with providers on room readiness',
    'Process walk-ins — assess availability',
    'Check clients out — process payment, reschedule',
    'Upsell retail products, memberships, packages',
    'Ask for Google/Yelp reviews',
    'Update client records in CRM',
    'Manage cancellations — call waitlist to fill gaps',
    'Handle no-shows — notes, follow-up, enforce policies',
    'Rotate laundry loads',
    'Ship online product orders',
    'Write follow-up emails on behalf of providers',
];

export const closingWorkflow = [
    'Check out final clients',
    'Verify all payments processed correctly',
    'Run daily settlement / cash-out report',
    'Log KPI metrics — revenue, services, new clients, retail',
    'Restock retail displays if needed',
    'Print or save daily reports',
    'Final laundry load',
    'Clean and reset reception area',
    'Turn off lights, computers, wax pots, equipment',
    'Lock up, arm security system',
];

// ─── Section 6: Communication ────────────────
export const communicationChannels = [
    { channel: 'Phone calls', percentage: '40–50%', use: 'New inquiries, complex scheduling, pricing, complaints' },
    { channel: 'Text/SMS', percentage: '25–30%', use: 'Confirmations, reminders, quick questions, follow-ups' },
    { channel: 'Email', percentage: '10–15%', use: 'Detailed inquiries, aftercare, marketing' },
    { channel: 'In-person', percentage: '15–20%', use: 'Check-in/out, upselling, complaints, walk-ins' },
    { channel: 'Website chat/DMs', percentage: '5–10%', use: 'Initial inquiries, FAQ, booking requests' },
];

// ─── Section 7: Revenue ──────────────────────
export const revenueStats = [
    { stat: '91%', desc: 'of clients check reviews before booking' },
    { stat: '48%', desc: 'of patients buy recommended retail' },
    { stat: '97%', desc: 'rebook when offers are personalized' },
    { stat: '5%+', desc: 'higher revenue growth from memberships' },
    { stat: '103%', desc: 'higher LTV from add-on services' },
];

export const commissionStructures = [
    { type: 'Membership sold', rate: '$10–$15 per membership' },
    { type: 'Retail commission', rate: '10–20% on product sales' },
    { type: 'Package bonus', rate: '$25–$30 per package sold' },
    { type: 'Review bonus', rate: '$5–$50 per verified 5-star review' },
    { type: 'Utilization bonus', rate: 'Monthly bonus for hitting targets' },
];

// ─── Section 8: Pain Points ──────────────────
export const painPoints = [
    { id: 1, name: 'Missed phone calls', impact: 'Lost bookings, revenue, clients go to competitors', scale: 'Med spas miss 30%+ of calls; $150K+/year in lost revenue' },
    { id: 2, name: 'After-hours inquiries unanswered', impact: 'Leads lost to voicemail', scale: 'Clients don\'t call back — they call the next spa' },
    { id: 3, name: 'No-shows', impact: 'Empty chairs, wasted provider time', scale: 'Industry average 10–30% no-show rate' },
    { id: 4, name: 'Scheduling errors / double bookings', impact: 'Client frustration, provider downtime', scale: 'Common with manual scheduling' },
    { id: 5, name: 'Slow response times', impact: 'Texts, emails, DMs unanswered', scale: 'Leads go cold; satisfaction drops' },
    { id: 6, name: 'Administrative overload', impact: 'Staff 60% on admin vs. client experience', scale: 'Burnout, errors, poor client experience' },
    { id: 7, name: 'High employee turnover', impact: 'Rehiring costs, retraining (4–8 weeks)', scale: 'Highest-turnover position' },
    { id: 8, name: 'Inconsistent client experience', impact: 'Different staff = different quality', scale: 'Hard to standardize' },
    { id: 9, name: 'CRM/data entry neglect', impact: 'Incomplete records, no follow-up triggers', scale: 'Missed retention opportunities' },
    { id: 10, name: 'Failure to upsell/cross-sell', impact: 'Revenue left on the table', scale: 'Most staff are not sales-trained' },
];

// ─── Section 9: Automation ───────────────────
export const automationTasks = [
    { name: 'Answering phone calls', level: 'Full', method: 'AI Voice Receptionist (VAPI, Bland.ai, Retell)', priority: 'Critical' },
    { name: 'Scheduling appointments', level: 'Full', method: 'Online booking widget + AI voice/chat', priority: 'Critical' },
    { name: 'Appointment reminders', level: 'Full', method: 'n8n workflow → SMS/email automation', priority: 'Critical' },
    { name: 'Appointment confirmations', level: 'Full', method: 'n8n workflow → auto-confirm via text', priority: 'Critical' },
    { name: 'No-show follow-up', level: 'Full', method: 'n8n workflow → automated text/email', priority: 'Critical' },
    { name: 'Cancellation handling', level: 'Full', method: 'AI voice + n8n → reschedule or waitlist', priority: 'Critical' },
    { name: 'Filling empty slots', level: 'Full', method: 'n8n → auto-notify waitlist on cancellation', priority: 'High' },
    { name: 'Post-treatment follow-up', level: 'Full', method: 'n8n → timed text/email sequences', priority: 'High' },
    { name: 'Review collection', level: 'Full', method: 'n8n → auto-send review request', priority: 'High' },
    { name: 'Responding to FAQs (phone)', level: 'Full', method: 'AI voice agent with knowledge base', priority: 'Critical' },
    { name: 'Responding to FAQs (text/chat)', level: 'Full', method: 'AI chatbot + n8n workflow', priority: 'High' },
    { name: 'Website inquiries', level: 'Full', method: 'AI chatbot on website', priority: 'High' },
    { name: 'CRM data entry', level: 'Full', method: 'n8n → auto-sync from booking/call data', priority: 'High' },
    { name: 'Intake form collection', level: 'Full', method: 'Digital forms sent automatically', priority: 'High' },
    { name: 'Birthday/anniversary messages', level: 'Full', method: 'n8n → CRM trigger → personalized msg', priority: 'Medium' },
    { name: 'Lapsed client re-engagement', level: 'Full', method: 'n8n → timed sequence (60–90 days)', priority: 'High' },
    { name: 'Email marketing campaigns', level: 'Full', method: 'Email platform + n8n triggers', priority: 'Medium' },
    { name: 'KPI reporting', level: 'Full', method: 'Dashboard auto-populated from POS', priority: 'Medium' },
    { name: 'Daily settlement reports', level: 'Partial', method: 'Auto-generated from POS, human reviews', priority: 'Medium' },
    { name: 'Upselling services', level: 'Partial', method: 'AI-suggested upsells; human delivers', priority: 'High' },
    { name: 'Membership sales', level: 'Partial', method: 'AI presents offers; human closes', priority: 'High' },
    { name: 'Retail recommendations', level: 'Partial', method: 'AI suggests; human assists', priority: 'Medium' },
    { name: 'Greeting clients in-person', level: 'Human', method: 'Core hospitality — cannot be replaced', priority: 'N/A' },
    { name: 'Handling complex complaints', level: 'Human', method: 'Empathy, judgment, de-escalation', priority: 'N/A' },
    { name: 'Provider coordination', level: 'Human', method: 'Interpersonal, real-time judgment', priority: 'N/A' },
    { name: 'Room/facility management', level: 'Human', method: 'Physical tasks — laundry, cleaning', priority: 'N/A' },
    { name: 'Opening/closing physical space', level: 'Human', method: 'Unlocking, alarm, lights, equipment', priority: 'N/A' },
    { name: 'Walk-in client management', level: 'Partial', method: 'Kiosk check-in; human for complex cases', priority: 'Medium' },
    { name: 'Inventory management', level: 'Partial', method: 'Auto-tracking; human places orders', priority: 'Medium' },
    { name: 'Insurance verification', level: 'Partial', method: 'Some platforms auto-verify; human reviews', priority: 'Medium' },
];

// ─── Section 10: Blueprint ───────────────────
export const tier1 = [
    {
        title: 'AI Voice Receptionist',
        pain: 'Missed calls = $150K+/year in lost revenue',
        does: ['Answers every inbound call 24/7', 'Books, reschedules, and cancels appointments', 'Answers FAQs (pricing, hours, services)', 'Qualifies leads and captures contact info', 'Transfers complex calls to human staff'],
        buildWith: 'VAPI / Bland.ai / Retell → booking platform API → CRM via n8n',
        impact: '20–47% increase in bookings, 60–70% reduction in call workload',
        noCode: 'n8n: Webhook → VAPI event → Update booking system → Log to CRM → Send confirmation SMS',
        claudeSkill: 'Build a Claude Code skill that generates VAPI system prompts customized per spa, including service menus, pricing, hours, and transfer rules',
    },
    {
        title: 'Automated Reminders & Confirmations',
        pain: 'No-shows (10–30% industry average)',
        does: ['SMS/email confirmation upon booking', 'Reminder 48 hrs before', 'Day-of reminder with instructions', 'Handles confirm/reschedule replies'],
        buildWith: 'n8n workflow → Twilio SMS + email → booking platform webhook',
        impact: '30–50% reduction in no-shows',
        noCode: 'n8n: Booking webhook → Schedule node (48h before) → Twilio SMS → Wait for reply → If "reschedule" → Trigger rebooking flow',
        claudeSkill: 'Claude Code skill to generate per-service reminder templates with personalized aftercare instructions and pre-visit prep steps',
    },
    {
        title: 'Cancellation → Waitlist Engine',
        pain: 'Empty slots = lost revenue',
        does: ['Auto-notifies waitlisted clients', 'One-click confirm open slot', 'Auto-updates calendar'],
        buildWith: 'n8n workflow → booking webhook → SMS to waitlist → calendar update',
        impact: 'Recovers 15–25% of cancelled appointment revenue',
        noCode: 'n8n: Cancellation webhook → Query waitlist → Loop: Send SMS offers → First confirm → Update calendar → Notify provider',
        claudeSkill: 'Claude Code skill that analyzes cancellation patterns and suggests optimal waitlist contact order based on client history and preferences',
    },
];

export const tier2 = [
    {
        title: 'Post-Treatment Follow-Up Sequences',
        does: ['Aftercare instructions (immediately)', '"How are you feeling?" check (24–48 hrs)', 'Google review request (3–7 days)', 'Rebooking reminder (2–4 weeks)'],
        buildWith: 'n8n → checkout event trigger → timed SMS/email sequence',
        noCode: 'n8n: Checkout webhook → Send aftercare → Wait 24h → Satisfaction check → Wait 5 days → Review request → Wait 3 weeks → Rebooking reminder',
        claudeSkill: 'Claude Code skill to generate treatment-specific aftercare instructions and review request templates based on the service performed',
    },
    {
        title: 'AI Website Chatbot / Text Responder',
        does: ['Answers FAQs on website 24/7', 'Books appointments through chat', 'Captures lead info for follow-up'],
        buildWith: 'Custom chatbot (Claude/GPT) → booking via n8n',
        noCode: 'n8n: Chat webhook → Claude API (with service knowledge base) → If booking intent → Create appointment → Send confirmation',
        claudeSkill: 'Claude Code skill that generates a complete chatbot knowledge base from a spa\'s service menu, FAQs, and policies — ready to deploy',
    },
    {
        title: 'CRM Auto-Population & Sync',
        does: ['Every interaction auto-creates/updates CRM records', 'Eliminates manual data entry', 'Complete client history without staff effort'],
        buildWith: 'n8n → webhooks from all touchpoints → CRM write',
        noCode: 'n8n: Multi-trigger (call log, booking, form, text) → Merge data → Upsert CRM record → Tag client journey stage',
        claudeSkill: 'Claude Code skill that maps data fields between any booking platform and CRM, auto-generating the n8n workflow config',
    },
    {
        title: 'Lapsed Client Re-engagement',
        does: ['Identifies clients inactive 60, 90, 120 days', 'Sends personalized re-engagement', 'Offers incentive to rebook'],
        buildWith: 'n8n → CRM query → personalized SMS/email',
        noCode: 'n8n: Cron (daily) → Query CRM for lapsed → Segment by days inactive → Personalized message per tier → Track responses',
        claudeSkill: 'Claude Code skill that generates personalized re-engagement copy based on client treatment history and preferences',
    },
    {
        title: 'Lead Capture & Nurture Pipeline',
        does: ['Every inquiry enters a pipeline', 'Automated follow-up nurtures leads', 'Staff contacts warm leads only'],
        buildWith: 'n8n → lead scoring → nurture pipeline → staff notification',
        noCode: 'n8n: Lead webhook → Score lead → If hot → Notify staff; If warm → Nurture sequence; If cold → Add to long-term drip',
        claudeSkill: 'Claude Code skill that builds a lead scoring model based on interaction type, service interest, and response speed',
    },
];

export const tier3 = [
    {
        title: 'Daily KPI Dashboard',
        does: ['Revenue, bookings, no-shows, new clients, retail — auto-calculated', 'Daily report to owner inbox'],
        buildWith: 'n8n → POS/booking aggregation → dashboard or email',
        noCode: 'n8n: Cron (end of day) → Pull POS data → Pull booking data → Calculate KPIs → Format report → Email to owner',
        claudeSkill: 'Claude Code skill that generates customized KPI report templates with trend analysis and actionable insights',
    },
    {
        title: 'Smart Scheduling Optimization',
        does: ['Identifies calendar gaps', 'Suggests optimal booking times', 'Auto-suggests add-ons based on duration'],
        buildWith: 'Custom logic in n8n or Claude skill → calendar analysis',
        noCode: 'n8n: Cron (hourly) → Analyze calendar → Identify gaps → Suggest fill options → Notify front desk',
        claudeSkill: 'Claude Code skill that analyzes scheduling patterns, finds optimal time slots, and recommends treatment pairings',
    },
    {
        title: 'Review & Reputation Management',
        does: ['Auto review requests after positive interactions', 'Routes negative feedback to staff', 'Tracks review velocity'],
        buildWith: 'n8n → satisfaction survey → conditional routing',
        noCode: 'n8n: Post-visit trigger → Satisfaction survey → If positive (4-5 stars) → Google review link; If negative → Alert manager',
        claudeSkill: 'Claude Code skill that monitors review sentiment, generates response drafts, and identifies recurring complaints',
    },
    {
        title: 'Birthday/Loyalty Messages',
        does: ['Auto-triggered personalized messages', 'Membership renewal reminders', 'Anniversary celebrations'],
        buildWith: 'n8n → CRM date triggers → personalized SMS/email',
        noCode: 'n8n: Cron (daily) → Query CRM for upcoming dates → Generate personalized message → Send via SMS/email',
        claudeSkill: 'Claude Code skill that creates personalized celebration messages with relevant offers based on client purchase history',
    },
];

export const humanOnlyTasks = [
    { title: 'In-person greeting & hospitality', reason: 'The warm welcome when someone walks in' },
    { title: 'Complex complaint handling', reason: 'Empathy, judgment, creative problem-solving' },
    { title: 'Physical facility management', reason: 'Opening/closing, laundry, room setup, cleaning' },
    { title: 'High-touch sales conversations', reason: 'Membership closes needing personal attention' },
    { title: 'Real-time provider coordination', reason: 'Schedule changes, client needs, emergencies' },
];
