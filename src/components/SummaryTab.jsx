import React from 'react'
import { Sparkles, Zap, CheckCircle2, ChevronRight, Headphones, Image, Presentation, Map, ExternalLink } from 'lucide-react'
import { heroStats } from '../data/content'
import { NOTEBOOK_URL, nlmArtifacts } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

export default function SummaryTab({ onNavigate }) {
    return (
        <div>
            {/* Hero */}
            <div className="hero">
                <span className="hero__badge">Operational Strategy</span>
                <h1 className="hero__title">
                    Front Desk Operations<br />& Automation Blueprint
                </h1>
                <p className="hero__desc">
                    A complete operational map of every med spa front desk responsibility, analyzed for
                    automation potential using AI agents, n8n workflows, and modern software integrations.
                </p>
                <div className="hero__stats">
                    {heroStats.map((s, i) => (
                        <div className="stat-card" key={i}>
                            <div className="stat-card__value">{s.value}</div>
                            <div className="stat-card__label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Audio Player */}
            <div className="audio-player">
                <div className="audio-player__icon">
                    <Headphones size={24} />
                </div>
                <div className="audio-player__info">
                    <div className="audio-player__title">Audio Overview</div>
                    <div className="audio-player__sub">{nlmArtifacts.audio.title} — AI-generated deep dive podcast</div>
                </div>
                <div className="audio-player__controls">
                    <audio controls preload="none" style={{ width: '100%', height: 36 }}>
                        <source src={nlmArtifacts.audio.local} type="audio/mpeg" />
                        Audio not available — <a href={NOTEBOOK_URL} target="_blank" rel="noopener noreferrer">listen on NotebookLM</a>
                    </audio>
                </div>
            </div>

            {/* NLM Infographic */}
            <NlmVisual
                src={nlmArtifacts.infographics.summary.local}
                title={nlmArtifacts.infographics.summary.title}
                caption="AI-generated overview of key front desk metrics, responsibilities, and automation opportunities"
            />

            {/* NLM Visual Learning Hub */}
            <div className="card card--dark" style={{ borderRadius: 'var(--r-2xl)', padding: 40, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <div style={{ background: 'hsla(0,0%,100%,0.12)', padding: 10, borderRadius: 'var(--r-md)' }}>
                        <Sparkles size={20} color="hsl(38,85%,55%)" />
                    </div>
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>Visual Learning Hub</h3>
                        <p style={{ fontSize: '0.72rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Powered by NotebookLM</p>
                    </div>
                </div>
                <p style={{ fontSize: '0.88rem', opacity: 0.7, lineHeight: 1.7, marginBottom: 28, maxWidth: 600 }}>
                    Every tab includes AI-generated infographics tailored to that topic.
                    Explore the visuals throughout the dashboard, or dive into the full notebook:
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                    {[
                        { icon: Image, label: '6 Infographics', desc: 'Embedded across tabs', color: 'hsl(172,50%,45%)' },
                        { icon: Headphones, label: 'Audio Overview', desc: 'Deep dive podcast', color: 'hsl(38,85%,55%)' },
                        { icon: Presentation, label: 'Slide Deck', desc: 'Implementation guide', color: 'hsl(260,60%,65%)' },
                        { icon: Map, label: 'Mind Map', desc: 'Operations overview', color: 'hsl(348,65%,55%)' },
                    ].map((item, i) => (
                        <div key={i} style={{
                            background: 'hsla(0,0%,100%,0.06)', border: '1px solid hsla(0,0%,100%,0.1)',
                            borderRadius: 'var(--r-md)', padding: '16px 14px',
                        }}>
                            <item.icon size={20} color={item.color} style={{ marginBottom: 8 }} />
                            <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: 2 }}>{item.label}</div>
                            <div style={{ fontSize: '0.68rem', opacity: 0.5 }}>{item.desc}</div>
                        </div>
                    ))}
                </div>
                <a href={NOTEBOOK_URL} target="_blank" rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 24,
                        padding: '10px 24px', background: 'hsla(0,0%,100%,0.12)', border: '1px solid hsla(0,0%,100%,0.2)',
                        borderRadius: 'var(--r-md)', color: 'white', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600,
                    }}>
                    <ExternalLink size={15} /> Open Full Research Notebook
                </a>
            </div>

            {/* Quick Nav Cards */}
            <div className="grid-2">
                <div className="card" style={{ cursor: 'pointer' }} onClick={() => onNavigate('ai-tools')}>
                    <div className="card__title">
                        <Sparkles size={18} color="var(--primary)" />
                        AI Command Center
                    </div>
                    <p className="card__text" style={{ marginBottom: 16 }}>
                        Practice handling difficult clients with our AI training simulator, or generate
                        VAPI system prompts for your AI receptionist.
                    </p>
                    <span className="btn btn--secondary" style={{ fontSize: '0.78rem' }}>
                        Launch Tools <ChevronRight size={14} />
                    </span>
                </div>

                <div className="card">
                    <div className="card__title">
                        <Zap size={18} color="var(--primary)" />
                        Automation Quick Wins
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {['AI Voice Receptionist (24/7)', 'Waitlist Auto-fill Engine', 'n8n Follow-up Sequences', 'Post-Treatment Review Prompts'].map((p, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: 'var(--surface)', borderRadius: 'var(--r-sm)', fontSize: '0.82rem' }}>
                                <CheckCircle2 size={16} color="var(--green)" />
                                {p}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Callout */}
            <div className="callout callout--quote">
                <div className="callout__text">
                    "The front desk is not a receptionist. They are your Conversion Catalyst,
                    your Chief Experience Officer, and your Sales Engine."
                </div>
            </div>
        </div>
    )
}
