import React from 'react'
import { Zap, AlertTriangle } from 'lucide-react'
import { automationTasks, painPoints } from '../data/content'
import { nlmArtifacts } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

const levelBadge = (l) => {
    switch (l) {
        case 'Full': return <span className="badge badge--green">🟢 Full</span>
        case 'Partial': return <span className="badge badge--yellow">🟡 Partial</span>
        case 'Human': return <span className="badge badge--red">🔴 Human</span>
        default: return null
    }
}

const priorityBadge = (p) => {
    switch (p) {
        case 'Critical': return <span className="badge badge--red">{p}</span>
        case 'High': return <span className="badge badge--gold">{p}</span>
        case 'Medium': return <span className="badge badge--blue">{p}</span>
        default: return <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>—</span>
    }
}

export default function AutomationTab() {
    const fullCount = automationTasks.filter(t => t.level === 'Full').length
    const partialCount = automationTasks.filter(t => t.level === 'Partial').length
    const humanCount = automationTasks.filter(t => t.level === 'Human').length

    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><Zap size={24} color="var(--primary)" /> Automation Potential</h2>
                <p className="section-header__subtitle">Task-by-task analysis — ~83% of front desk tasks can be fully or partially automated.</p>
            </div>

            <div className="auto-summary mb-6">
                <div className="auto-summary__item">
                    <div className="auto-summary__count" style={{ color: 'var(--green)' }}>{fullCount}</div>
                    <div className="auto-summary__label">Fully Automatable</div>
                </div>
                <div className="auto-summary__item">
                    <div className="auto-summary__count" style={{ color: 'var(--yellow)' }}>{partialCount}</div>
                    <div className="auto-summary__label">Partially Automatable</div>
                </div>
                <div className="auto-summary__item">
                    <div className="auto-summary__count" style={{ color: 'var(--red)' }}>{humanCount}</div>
                    <div className="auto-summary__label">Requires Human</div>
                </div>
            </div>

            {/* NLM Infographic — Pain Points */}
            <NlmVisual
                src={nlmArtifacts.infographics.painPoints.local}
                title={nlmArtifacts.infographics.painPoints.title}
                caption="Visual breakdown of the top operational pain points — what they cost and how to solve them"
            />

            <div className="auto-table-wrap mb-8">
                <div className="auto-table-wrap__inner">
                    <table className="data-table">
                        <thead>
                            <tr><th>Task</th><th>Automation</th><th>Method</th><th>Priority</th></tr>
                        </thead>
                        <tbody>
                            {automationTasks.map((t, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 500 }}>{t.name}</td>
                                    <td>{levelBadge(t.level)}</td>
                                    <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{t.method}</td>
                                    <td>{priorityBadge(t.priority)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={20} color="var(--accent-rose)" /> Top 10 Pain Points
            </h3>
            <div className="pain-grid">
                {painPoints.map((p) => (
                    <div className="pain-card" key={p.id}>
                        <div className="pain-card__num">{p.id}</div>
                        <div>
                            <div className="pain-card__title">{p.name}</div>
                            <div className="pain-card__impact">{p.impact}</div>
                            <div className="pain-card__scale">{p.scale}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
