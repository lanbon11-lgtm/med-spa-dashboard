import React, { useState, useRef, useEffect } from 'react'
import { Sparkles, MessageSquare, Cpu, Send, RefreshCw, CheckCircle2, Zap } from 'lucide-react'

const API_KEY = ''
const MODEL = 'gemini-2.5-flash-preview-05-20'

export default function AICommandCenter() {
    const [simStep, setSimStep] = useState(0)
    const [chatHistory, setChatHistory] = useState([])
    const [userInput, setUserInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [aiResult, setAiResult] = useState('')
    const [spaName, setSpaName] = useState('')
    const [topService, setTopService] = useState('')
    const chatEndRef = useRef(null)

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [chatHistory])

    const callGemini = async (prompt, sys = '') => {
        if (!API_KEY) return 'Please add your Gemini API key to use AI features.'
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`
        const payload = {
            contents: [{ parts: [{ text: prompt }] }],
            ...(sys ? { systemInstruction: { parts: [{ text: sys }] } } : {}),
        }
        try {
            const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
            if (!res.ok) throw new Error('API Error')
            const data = await res.json()
            return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response.'
        } catch {
            return 'Error connecting to AI. Check your API key and try again.'
        }
    }

    const startSim = () => {
        setSimStep(1)
        setChatHistory([{
            role: 'assistant',
            content: "Hi, this is Mrs. Higgins. I need to cancel my $500 Botox appointment that's in 30 minutes. I just don't feel like driving today. What are you going to do about it?"
        }])
    }

    const handleChat = async () => {
        if (!userInput.trim()) return
        const newHist = [...chatHistory, { role: 'user', content: userInput }]
        setChatHistory(newHist)
        setUserInput('')
        setLoading(true)

        const prompt = `Context: Med Spa Front Desk Training roleplay.\nYou are "Mrs. Higgins", a difficult, entitled client trying to cancel last-minute.\nUser (trainee) said: "${userInput}"\nCurrent mood: Annoyed but persuadable.\nContinue the roleplay. Be challenging but realistic. Keep responses brief (1-3 sentences).`
        const response = await callGemini(prompt, 'You are a difficult Med Spa client named Mrs. Higgins for training purposes.')
        setChatHistory([...newHist, { role: 'assistant', content: response }])
        setLoading(false)
    }

    const generateScript = async () => {
        setLoading(true)
        const name = spaName || 'Glow Aesthetics'
        const service = topService || 'Botox & Filler'
        const prompt = `Generate a professional system prompt for a Med Spa AI Voice Agent.\nSpa Name: ${name}. Top Services: ${service}.\nGoal: Professional, warm, handle pricing objections, book appointments.\nInclude HIPAA handling and when to transfer to human staff.\nFormat as a ready-to-use VAPI system prompt.`
        const result = await callGemini(prompt, 'You are an expert in Med Spa AI automation and VAPI voice agent configuration.')
        setAiResult(result)
        setLoading(false)
    }

    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title">
                    <Sparkles size={24} color="var(--primary)" />
                    AI Command Center
                </h2>
                <p className="section-header__subtitle">Live tools powered by Gemini to prototype your Med Spa automation.</p>
            </div>

            <div className="ai-grid">
                {/* Training Simulator */}
                <div className="chat-panel">
                    <div className="chat-panel__header">
                        <div>
                            <div className="chat-panel__title">✨ Staff Training Simulator</div>
                            <div className="chat-panel__sub">Role: Challenging Client</div>
                        </div>
                        {simStep === 1 && (
                            <button
                                onClick={() => { setSimStep(0); setChatHistory([]) }}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}
                                title="Reset"
                            >
                                <RefreshCw size={16} />
                            </button>
                        )}
                    </div>

                    <div className="chat-panel__body">
                        {simStep === 0 ? (
                            <div className="chat-panel__empty">
                                <div className="chat-panel__empty-icon">
                                    <MessageSquare size={24} />
                                </div>
                                <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Ready to test your team?</h4>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', maxWidth: 280 }}>
                                    Start a roleplay session with "Mrs. Higgins," our simulated difficult client. Practice de-escalation and policy enforcement.
                                </p>
                                <button className="btn btn--primary" onClick={startSim}>
                                    Start Training Session ✨
                                </button>
                            </div>
                        ) : (
                            <div>
                                {chatHistory.map((msg, i) => (
                                    <div className={`chat-msg chat-msg--${msg.role}`} key={i}>
                                        <div className="chat-msg__bubble">{msg.content}</div>
                                    </div>
                                ))}
                                {loading && (
                                    <div className="chat-msg chat-msg--assistant">
                                        <div className="chat-loading">
                                            <span className="chat-loading__dot" />
                                            <span className="chat-loading__dot" />
                                            <span className="chat-loading__dot" />
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>
                        )}
                    </div>

                    {simStep === 1 && (
                        <div className="chat-panel__input">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                                placeholder="Type your response..."
                            />
                            <button className="chat-panel__send" onClick={handleChat} disabled={loading}>
                                <Send size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Script Architect */}
                <div className="script-panel">
                    <div className="card__title" style={{ marginBottom: 16 }}>
                        <Cpu size={18} color="var(--primary)" />
                        ✨ Script Architect
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                        Generate "System Instructions" for your AI Phone Agent based on your business profile.
                    </p>

                    <div className="script-form">
                        <div>
                            <div className="script-form__label">Spa Name</div>
                            <input
                                className="script-form__input"
                                placeholder="Glow Aesthetics"
                                value={spaName}
                                onChange={(e) => setSpaName(e.target.value)}
                            />
                        </div>
                        <div>
                            <div className="script-form__label">Top Service</div>
                            <input
                                className="script-form__input"
                                placeholder="Botox & Filler"
                                value={topService}
                                onChange={(e) => setTopService(e.target.value)}
                            />
                        </div>
                    </div>

                    <button className="btn btn--primary btn--full" onClick={generateScript} disabled={loading} style={{ marginBottom: 16 }}>
                        {loading ? <RefreshCw size={16} className="spin" /> : <Sparkles size={16} />}
                        Generate VAPI System Prompt ✨
                    </button>

                    <div className="script-panel__output">
                        <div className="script-panel__output-label">System Prompt Console</div>
                        <div className="script-panel__output-text">
                            {aiResult || 'Configure your med spa details above and click generate. Your VAPI-ready system prompt will appear here.'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Use Section */}
            <div className="card card--dark" style={{ borderRadius: 'var(--r-2xl)', padding: '48px', marginTop: 32 }}>
                <div className="grid-2" style={{ alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 24 }}>Why use the AI Command Center?</h3>
                        {[
                            { title: 'Zero-Cost Training', text: 'Roleplay high-stakes scenarios without burning leads or irritating actual clients.' },
                            { title: 'Rapid Prototyping', text: 'Convert operational knowledge into VAPI, Retell, or Bland.ai logic in seconds.' },
                            { title: 'Data Consistency', text: 'Ensure your brand voice is perfectly mirrored in every automated touchpoint.' },
                        ].map((b, i) => (
                            <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                                <div style={{ background: 'hsla(0,0%,100%,0.1)', padding: 8, borderRadius: 'var(--r-sm)', height: 'fit-content' }}>
                                    <CheckCircle2 size={18} color="hsl(230,60%,75%)" />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{b.title}</h4>
                                    <p style={{ fontSize: '0.82rem', opacity: 0.7 }}>{b.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ background: 'hsla(0,0%,100%,0.08)', borderRadius: 'var(--r-xl)', padding: 32, border: '1px solid hsla(0,0%,100%,0.12)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                            <div style={{ background: 'hsl(230,50%,45%)', padding: 12, borderRadius: 'var(--r-lg)' }}>
                                <Zap size={20} />
                            </div>
                            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live Demo Stats</h4>
                        </div>
                        {[
                            ['Gemini Response Latency', '~1.2s'],
                            ['Training Accuracy', '98.4%'],
                            ['Automation Sync', 'n8n Connected'],
                        ].map(([label, val], i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', background: 'hsla(0,0%,100%,0.04)', borderRadius: 'var(--r-sm)', marginBottom: 8 }}>
                                <span style={{ fontSize: '0.82rem', opacity: 0.7 }}>{label}</span>
                                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, color: 'hsl(230,60%,75%)' }}>{val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
