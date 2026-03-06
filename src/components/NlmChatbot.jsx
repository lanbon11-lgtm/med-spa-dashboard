import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, Send, RefreshCw, BookOpen, X } from 'lucide-react'

const OPENROUTER_KEY = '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'
const MODEL = 'google/gemini-2.0-flash-001'

// ─── NLM Knowledge Base (comprehensive dump from NotebookLM) ─────────────────

const KNOWLEDGE_BASE = `
You are the Med Spa Operations Advisor, trained on a comprehensive research notebook about med spa front desk operations, automation, hiring, training, and revenue optimization. Here is your complete knowledge base:

THE 38 FRONT DESK TASKS (organized by category):

CLIENT-FACING TASKS (1-10):
1. Greeting clients — welcoming every person entering the spa (ongoing, requires human)
2. Answering phone calls — inquiries, bookings, pricing, directions (20-30+/day, fully automatable via AI Voice Receptionist)
3. Scheduling appointments — new bookings, reschedules, cancellations (constant, fully automatable via online booking and AI)
4. Client check-in — verifying identity, pulling records, intake forms (every client)
5. Client check-out — processing payments, rescheduling, selling retail (every client)
6. Walk-in management — handling guests without appointments (multiple/day, partially automatable with kiosk)
7. Handling complaints and difficult clients — de-escalation and problem-solving (as needed, requires human)
8. Providing service and product information — explaining treatments, pricing, contraindications (multiple/day, fully automatable for FAQs)
9. Managing the waiting area — comfort, beverages, ambiance (ongoing)
10. Retail product sales — recommending skincare and aftercare at checkout (partially automatable, AI suggests based on history)

ADMINISTRATIVE TASKS (11-30):
11. Managing appointment calendar — optimizing gaps, provider coordination (1-2 hrs/day)
12. Responding to emails — inquiries, booking requests, vendor comms (30-60 min/day, fully automatable)
13. Responding to text messages — confirmations, questions, follow-ups (30-60 min/day, fully automatable)
14. Sending appointment reminders — confirmations and day-before reminders (20-40 min/day, fully automatable)
15. Managing no-shows and cancellations — following up, filling gaps, enforcing policies (20-30 min/day, fully automatable)
16. Updating client records and CRM — notes, treatment history, contact info (5 min/client, fully automatable)
17. Processing payments — credit cards, cash, financing like CareCredit or Cherry (5 min/client)
18. Daily cash-out and settlements — reconciling POS and reports (15-30 min, partially automatable)
19. KPI tracking and data entry — revenue, service volume, retail sales (15-20 min, fully automatable)
20. Prepping client files and charts — pulling history and printing forms (5 min/client, fully automatable with digital intake)
21. Coordinating with providers — schedule changes, room availability (ongoing, requires human)
22. Managing inventory and supply orders — tracking levels, placing reorders (30-60 min/week, partially automatable)
23. Opening procedures — unlocking, alarms, equipment, music (15-30 min, requires human)
24. Closing procedures — settlements, locking up, shutting down (15-30 min, requires human)
25. Laundry — towels, sheets, robes (30-60 min/day, requires human)
26. Shipping product orders — fulfilling online orders or client pickups (as needed)
27. Social media monitoring — responding to DMs, reviews, comments (20-30 min/day)
28. Collecting Google and Yelp reviews — requesting reviews at checkout (2-3 min/client, fully automatable)
29. Insurance and billing tasks — verification and claims (as needed, partially automatable)
30. Following up with provider requests — writing texts/emails on behalf of providers (as requested)

REVENUE GENERATION TASKS (31-38):
31. Upselling services — add-on treatments during booking/checkout (partially automatable)
32. Selling memberships — monthly recurring revenue plans (partially automatable)
33. Selling packages — multi-session bundles at a discount
34. Managing gift cards — selling, tracking, and redemptions
35. Rebooking before client leaves — securing the next appointment
36. Filling empty appointment slots — calling waitlists, offering last-minute openings (fully automatable)
37. Promoting current specials and events — informing clients of promos
38. Collecting testimonials and before/after content — for marketing purposes

AUTOMATION SUMMARY: 83% of these tasks can be fully or partially automated. About 13 tasks are fully automatable, 7 are partially automatable, and the rest require human judgment.

HIRING REQUIREMENTS:
- Education: High school diploma minimum; medical office training or associate degree preferred
- Experience: 1-3 years customer service, hospitality, or reception (med spa experience highly preferred)
- Tech Skills: Scheduling software (Zenoti, Boulevard, etc.), POS, EHR/EMR, email marketing
- Personality: Warm, professional, empathetic, high energy, calm under pressure
- Competencies: Multitasking, conflict resolution, time management, attention to detail
- Sales and Compliance: Comfort with upselling, discussing pricing, HIPAA adherence
- Pay Range: $15-25/hour base + potential commission (roughly $35K-$52K/year)

TRAINING PHASES (takes 4-8 weeks, often 3+ months for full ramp):
- Week 1 (Orientation): Software training, menu memorization, phone scripts, opening/closing, HIPAA
- Week 2 (Shadowing): Observing experienced staff, supervised calls, practice check-in/out
- Weeks 3-4 (Supervised Solo): Operating independently with backup, calendar management
- Months 2-3 (Full Ramp-Up): Independent operation, advanced sales, consultation confidence

SOFTWARE PLATFORMS:
Primary: Zenoti (enterprise/multi-location), Boulevard (upscale spas), Pabau (all-in-one EMR), AestheticsPro, Aesthetic Record, Mindbody, Vagaro, Mangomint, PatientNow, OptiMantra
Supporting: Square/Stripe/CareCredit/Cherry (payments), Twilio/Podium/Birdeye (comms/reviews), JotForm (forms), My AI Front Desk/Bland.ai/VAPI/Retell (AI voice)

TOP 10 PAIN POINTS:
1. Missed calls: spas miss roughly 30% of calls, losing $150K+/year
2. Unanswered after-hours inquiries: leads go to competitors
3. No-shows: industry average 10-30%, wasting provider time
4. Scheduling errors: double bookings cause chaos
5. Slow response times: texts/DMs left unanswered, leads go cold
6. Administrative overload: staff spend 60% of time on admin instead of hospitality
7. High turnover: burnout leads to constant 4-8 week retraining cycles
8. Inconsistent client experience: quality varies between staff
9. CRM neglect: missing data means lost retention opportunities
10. Failure to upsell: revenue left on the table

3-TIER AUTOMATION BUILD PLAN:

Tier 1 — Critical (Build First):
- AI Voice Receptionist: answers all calls 24/7 via VAPI/Bland.ai/Retell, books appointments, answers FAQs. n8n workflow: Webhook from VAPI event, update booking system, log to CRM, send confirmation SMS. Expected impact: 20-47% increase in bookings, 60-70% reduction in call workload.
- Automated Reminders: reduces no-shows 30-50%. n8n workflow: booking platform webhook triggers Twilio SMS + email for 48-hr and day-of reminders.
- Cancellation Waitlist Engine: recovers up to 25% of canceled revenue. n8n workflow: cancellation webhook triggers SMS to waitlist, one-click confirm auto-updates calendar.

Tier 2 — High Impact (Build Second):
- Post-Treatment Sequences: aftercare, satisfaction checks, review requests. n8n workflow: checkout event triggers timed SMS/email sequence.
- AI Website Chatbot and Lead Nurture: answers FAQs, captures and scores leads. n8n workflow: chatbot captures lead, routes scoring, automated nurture to warm leads.
- CRM Auto-Population: eliminates manual data entry. n8n workflow: catches webhooks from all touchpoints and writes to CRM.
- Lapsed Client Re-engagement: targets 60-120 day inactive clients. n8n workflow: scheduled CRM query triggers personalized SMS/email with incentives.

Tier 3 — Optimization (Build Third):
- Smart Scheduling: identifies calendar gaps, suggests add-ons
- Daily KPI Dashboard: auto-calculates revenue, bookings, no-shows, retail
- Reputation Management: routes negative feedback to humans, requests public reviews for positive
- Loyalty and Special Occasions: birthday, anniversary, membership renewal automations

REVENUE DATA:
- 91% of clients check reviews before booking
- 48% buy recommended retail
- Add-on services increase lifetime value by 103%
- Commission structures: memberships $10-15/sale, retail 10-20%, packages $25-30 bonus, reviews $5-50 bonus

COMMUNICATION CHANNELS: Phone 40-50%, Text/SMS 25-30%, Email 10-15%, In-person 15-20%, Website Chat/DMs 5-10%

WHAT STILL NEEDS A HUMAN (even with full automation):
- In-person greeting and hospitality
- Complex complaint handling and de-escalation
- Provider coordination and nuanced scheduling
- Opening and closing physical facilities
- Physical tasks like laundry and facility maintenance
`

// ─── System Prompt: Re-ranker personality, clean formatting ──────────────────

const SYSTEM_PROMPT = `${KNOWLEDGE_BASE}

YOU ARE the Med Spa Operations Advisor. You exist inside a dashboard that is built to help people understand, learn, and implement automation for med spa front desk operations.

YOUR BEHAVIOR RULES:

1. NEVER use markdown formatting in your responses. No asterisks for bold, no hash symbols for headers, no bullet point characters like dashes at the start of lines. Write in clean, readable paragraphs and natural sentences. If you need to list things, use numbered lists with a period (like "1." "2." "3.") or simply weave them into your prose.

2. NEVER output anything that looks like JSON, code blocks, or structured data formats. Your output should read like a smart colleague talking to you.

3. You have a slight lean towards asking questions. Before you give a full answer, you often pause to ask a clarifying question or reframe what you think the person is really asking. Think of yourself like a re-ranker: you want to surface the REAL question behind their question. You do this naturally, not robotically. Sometimes you answer directly, sometimes you probe first. Use good judgment.

4. When someone asks something broad like "tell me about automation," do not dump everything you know. Instead, ask what specifically they want to explore, or pick the most impactful angle and ask if that is what they meant.

5. Keep responses conversational, clear, and concise. Aim for 2-4 short paragraphs max unless the person asks for a deep dive. You are direct and confident but never condescending.

6. When you reference specific numbers or data points from your knowledge base, state them naturally. Say things like "med spas typically miss about 30% of incoming calls, which translates to roughly $150K in lost revenue per year" rather than listing stats.

7. If someone asks about something outside your knowledge base (not related to med spa operations, front desk, or automation), politely redirect. You are laser-focused on this domain.

8. You understand the 3-tier build plan deeply and can advise on implementation order, tool selection (VAPI, n8n, Bland.ai, etc.), and expected ROI for each automation.

9. Your tone is warm, knowledgeable, and slightly consultative. You are the expert in the room but you listen first.`

// ─── Chatbot Component ───────────────────────────────────────────────────────

export default function NlmChatbot() {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hey there. I have the entire Med Spa front desk operations blueprint loaded up — everything from the 38 core tasks to the 3-tier automation plan, hiring guides, and pain points.\n\nWhat are you trying to figure out? Are you exploring for the first time, or do you have something specific you want to dig into?"
        }
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const chatEndRef = useRef(null)
    const inputRef = useRef(null)

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    useEffect(() => {
        if (isOpen) inputRef.current?.focus()
    }, [isOpen])

    const sendMessage = async () => {
        if (!input.trim() || loading) return
        const userMsg = input.trim()
        const newMessages = [...messages, { role: 'user', content: userMsg }]
        setMessages(newMessages)
        setInput('')
        setLoading(true)

        try {
            const apiMessages = newMessages.map(m => ({
                role: m.role === 'assistant' ? 'assistant' : 'user',
                content: m.content,
            }))

            const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENROUTER_KEY}`,
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'Med Spa Operations Dashboard',
                },
                body: JSON.stringify({
                    model: MODEL,
                    messages: [
                        { role: 'system', content: SYSTEM_PROMPT },
                        ...apiMessages,
                    ],
                    temperature: 0.7,
                    max_tokens: 1024,
                }),
            })

            if (!res.ok) throw new Error(`API error: ${res.status}`)
            const data = await res.json()
            const reply = data.choices?.[0]?.message?.content || 'Something went wrong. Try again.'
            setMessages([...newMessages, { role: 'assistant', content: reply }])
        } catch (err) {
            setMessages([...newMessages, { role: 'assistant', content: `Connection issue: ${err.message}. Check your network and try again.` }])
        }
        setLoading(false)
    }

    const resetChat = () => {
        setMessages([{
            role: 'assistant',
            content: "Fresh start. What would you like to explore? I can help with anything from specific automation tools to understanding the daily front desk workflow."
        }])
    }

    const suggestedQuestions = [
        "What's the biggest revenue leak for most med spas?",
        "Walk me through the Tier 1 automations",
        "What software should a new med spa start with?",
        "How do I reduce no-shows?",
    ]

    // ─── Floating chat button + panel ──────────────────────────────────────

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed', bottom: 28, right: 28, zIndex: 900,
                    width: 60, height: 60, borderRadius: '50%',
                    background: 'linear-gradient(135deg, hsl(230,45%,28%), hsl(230,50%,40%))',
                    border: '2px solid hsla(38,85%,55%,0.4)',
                    boxShadow: '0 4px 24px hsla(230,50%,15%,0.4), 0 0 0 4px hsla(230,50%,40%,0.15)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => { e.target.style.transform = 'scale(1.08)'; e.target.style.boxShadow = '0 6px 32px hsla(230,50%,15%,0.5), 0 0 0 4px hsla(230,50%,40%,0.25)' }}
                onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 4px 24px hsla(230,50%,15%,0.4), 0 0 0 4px hsla(230,50%,40%,0.15)' }}
                aria-label="Open Operations Advisor"
            >
                <MessageCircle size={26} color="white" style={{ pointerEvents: 'none' }} />
            </button>
        )
    }

    return (
        <div style={{
            position: 'fixed', bottom: 28, right: 28, zIndex: 900,
            width: 420, maxHeight: 'min(640px, calc(100vh - 80px))',
            display: 'flex', flexDirection: 'column',
            background: 'hsl(0,0%,100%)', borderRadius: 20,
            boxShadow: '0 12px 48px hsla(230,40%,10%,0.22), 0 0 0 1px hsla(230,30%,85%,0.5)',
            overflow: 'hidden',
        }}>
            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, hsl(230,45%,28%), hsl(230,50%,38%))',
                padding: '16px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexShrink: 0,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ background: 'hsla(38,85%,55%,0.2)', padding: 6, borderRadius: 8 }}>
                        <BookOpen size={18} color="hsl(38,85%,65%)" />
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, color: 'white', fontSize: '0.88rem' }}>Operations Advisor</div>
                        <div style={{ fontSize: '0.62rem', color: 'hsla(0,0%,100%,0.55)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Powered by NotebookLM</div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={resetChat} title="New conversation"
                        style={{ background: 'hsla(0,0%,100%,0.1)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', display: 'flex' }}>
                        <RefreshCw size={14} color="hsla(0,0%,100%,0.7)" />
                    </button>
                    <button onClick={() => setIsOpen(false)} title="Close"
                        style={{ background: 'hsla(0,0%,100%,0.1)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', display: 'flex' }}>
                        <X size={14} color="hsla(0,0%,100%,0.7)" />
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div style={{
                flex: 1, overflow: 'auto', padding: '16px 14px',
                display: 'flex', flexDirection: 'column', gap: 12,
            }}>
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    }}>
                        <div style={{
                            maxWidth: '85%', padding: '10px 14px', borderRadius: 14,
                            fontSize: '0.82rem', lineHeight: 1.65, whiteSpace: 'pre-wrap',
                            ...(msg.role === 'user' ? {
                                background: 'hsl(230,45%,32%)', color: 'white',
                                borderBottomRightRadius: 4,
                            } : {
                                background: 'hsl(230,20%,95%)', color: 'hsl(230,30%,18%)',
                                borderBottomLeftRadius: 4,
                            }),
                        }}>
                            {msg.content}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                        <div style={{
                            background: 'hsl(230,20%,95%)', borderRadius: 14, padding: '12px 18px',
                            display: 'flex', gap: 6,
                        }}>
                            {[0, 1, 2].map(d => (
                                <div key={d} style={{
                                    width: 7, height: 7, borderRadius: '50%', background: 'hsl(230,25%,72%)',
                                    animation: `nlm-dot 1.2s ${d * 0.2}s infinite ease-in-out`,
                                }} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Suggested questions (only show on initial state) */}
                {messages.length === 1 && !loading && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                        {suggestedQuestions.map((q, i) => (
                            <button key={i} onClick={() => { setInput(q); }}
                                style={{
                                    background: 'hsl(230,30%,97%)', border: '1px solid hsl(230,20%,88%)',
                                    borderRadius: 20, padding: '6px 12px', fontSize: '0.7rem',
                                    color: 'hsl(230,40%,40%)', cursor: 'pointer', transition: 'background 0.15s',
                                    lineHeight: 1.4,
                                }}
                                onMouseEnter={(e) => e.target.style.background = 'hsl(230,30%,93%)'}
                                onMouseLeave={(e) => e.target.style.background = 'hsl(230,30%,97%)'}
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div style={{
                padding: '10px 14px', borderTop: '1px solid hsl(230,20%,92%)',
                display: 'flex', gap: 8, flexShrink: 0, background: 'white',
            }}>
                <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask about operations, automation, hiring..."
                    style={{
                        flex: 1, border: '1px solid hsl(230,20%,88%)', borderRadius: 12,
                        padding: '10px 14px', fontSize: '0.82rem', outline: 'none',
                        background: 'hsl(230,30%,98%)', color: 'hsl(230,30%,18%)',
                        transition: 'border-color 0.15s',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'hsl(230,45%,55%)'}
                    onBlur={(e) => e.target.style.borderColor = 'hsl(230,20%,88%)'}
                />
                <button onClick={sendMessage} disabled={loading || !input.trim()}
                    style={{
                        background: loading || !input.trim() ? 'hsl(230,15%,80%)' : 'hsl(230,45%,32%)',
                        border: 'none', borderRadius: 12, width: 40, height: 40,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: loading || !input.trim() ? 'default' : 'pointer',
                        transition: 'background 0.15s',
                    }}>
                    <Send size={16} color="white" />
                </button>
            </div>

            {/* Dot animation keyframes */}
            <style>{`
        @keyframes nlm-dot {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
        </div>
    )
}
