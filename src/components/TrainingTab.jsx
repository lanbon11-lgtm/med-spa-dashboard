import React from 'react'
import { GraduationCap, Monitor, FileText, Phone, ClipboardList, Shield, Lock, TrendingUp, AlertTriangle, Users, Sparkles } from 'lucide-react'
import { trainingPhases, trainingComponents } from '../data/content'

const iconMap = { Monitor, FileText, Phone, ClipboardList, Shield, Lock, TrendingUp, AlertTriangle, Users, Sparkles }

export default function TrainingTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><GraduationCap size={24} color="var(--primary)" /> Training Roadmap</h2>
                <p className="section-header__subtitle">From first day to fully operational — the typical 4–8 week onboarding journey.</p>
            </div>

            <div className="training-grid">
                {trainingPhases.map((p, i) => (
                    <div className="training-phase" key={i} style={{ borderTop: `3px solid ${p.color}` }}>
                        <div className="training-phase__label" style={{ color: p.color }}>{p.phase}</div>
                        <div className="training-phase__title">{p.title}</div>
                        <div className="training-phase__desc">{p.focus}</div>
                    </div>
                ))}
            </div>

            <div className="callout callout--insight" style={{ marginBottom: 32 }}>
                <div className="callout__text">
                    <strong>Key insight:</strong> Training typically takes 4–8 weeks before a front desk hire is fully operational. Many businesses report it takes 3+ months before a new hire truly "gets it."
                </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>10 Training Components</h3>
            <div className="training-components">
                {trainingComponents.map((c, i) => {
                    const Icon = iconMap[c.icon] || Monitor
                    return (
                        <div className="training-comp" key={i}>
                            <div className="training-comp__icon"><Icon size={18} /></div>
                            <div>
                                <div className="training-comp__title">{c.title}</div>
                                <div className="training-comp__desc">{c.desc}</div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
