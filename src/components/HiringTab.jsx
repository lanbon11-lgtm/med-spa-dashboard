import React from 'react'
import { Users } from 'lucide-react'
import { hiringRequirements, interviewQuestions } from '../data/content'
import { nlmArtifacts } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

export default function HiringTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><Users size={24} color="var(--primary)" /> Hiring & Skills</h2>
                <p className="section-header__subtitle">What employers look for and how candidates are evaluated.</p>
            </div>

            {/* NLM Infographic */}
            <NlmVisual
                src={nlmArtifacts.infographics.hiring.local}
                title={nlmArtifacts.infographics.hiring.title}
                caption="Visual guide to front desk hiring requirements, skills assessment, and onboarding stages"
            />

            <div className="grid-2 mb-8">
                <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Requirements</h3>
                    <div className="auto-table-wrap">
                        <table className="data-table">
                            <thead>
                                <tr><th>Category</th><th>Detail</th></tr>
                            </thead>
                            <tbody>
                                {hiringRequirements.map((r, i) => (
                                    <tr key={i}><td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{r.category}</td><td>{r.detail}</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Interview Questions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {interviewQuestions.map((q, i) => (
                            <div key={i} className="card" style={{ padding: '12px 16px' }}>
                                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--primary-muted)', flexShrink: 0 }}>{i + 1}</span>
                                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{q}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
