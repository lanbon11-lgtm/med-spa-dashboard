import React from 'react'
import { Settings, Download, ExternalLink } from 'lucide-react'
import { tier1, tier2, tier3, humanOnlyTasks } from '../data/content'
import { nlmArtifacts, NOTEBOOK_URL } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

function TierCard({ item, showPain }) {
    return (
        <div className="tier-card">
            <div className="tier-card__title">{item.title}</div>
            {showPain && item.pain && <div className="tier-card__pain">Pain solved: {item.pain}</div>}

            <div className="tier-card__section">
                <div className="tier-card__label">What It Does</div>
                <ul className="tier-card__list">
                    {item.does.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
            </div>

            <div className="tier-card__build">
                <strong>Build with:</strong> {item.buildWith}
            </div>

            {item.impact && (
                <div className="tier-card__impact">
                    <strong>Expected impact:</strong> {item.impact}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
                <div className="tier-card__workflow-box">
                    <div className="tier-card__workflow-label tier-card__workflow-label--n8n">n8n Workflow</div>
                    <div className="tier-card__workflow-text">{item.noCode}</div>
                </div>
                <div className="tier-card__workflow-box">
                    <div className="tier-card__workflow-label tier-card__workflow-label--claude">Claude Code Skill</div>
                    <div className="tier-card__workflow-text">{item.claudeSkill}</div>
                </div>
            </div>
        </div>
    )
}

export default function BlueprintTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><Settings size={24} color="var(--primary)" /> The 3-Tier Build Plan</h2>
                <p className="section-header__subtitle">Prioritized automation roadmap with n8n workflows and Claude Code skills for each item.</p>
            </div>

            {/* NLM Automation Roadmap Infographic */}
            <NlmVisual
                src={nlmArtifacts.infographics.automationRoadmap.local}
                title={nlmArtifacts.infographics.automationRoadmap.title}
                caption="The journey from manual operations to fully automated front desk — tools, timelines, and expected ROI at each tier"
            />

            {/* Slide Deck + Mind Map Links */}
            <div className="grid-2 mb-8">
                <a
                    href={nlmArtifacts.slideDeck.local}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card"
                    style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: 16, alignItems: 'center' }}
                >
                    <div style={{ background: 'hsl(260, 40%, 94%)', padding: 14, borderRadius: 'var(--r-md)', flexShrink: 0 }}>
                        <Download size={22} color="hsl(260,60%,55%)" />
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 2 }}>Implementation Slide Deck</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>PDF — Download the full implementation guide presentation</div>
                    </div>
                </a>
                <a
                    href={NOTEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card"
                    style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: 16, alignItems: 'center' }}
                >
                    <div style={{ background: 'hsl(172, 40%, 92%)', padding: 14, borderRadius: 'var(--r-md)', flexShrink: 0 }}>
                        <ExternalLink size={22} color="hsl(172,50%,35%)" />
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 2 }}>Mind Map & More in NotebookLM</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Open the full research notebook — mind map, slides, and all sources</div>
                    </div>
                </a>
            </div>

            {/* Tier 1 */}
            <div className="tier-section">
                <div className="tier-badge tier-badge--critical">🔴 Tier 1 — Critical (Build First)</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                    Highest-impact automations that stop the bleeding. These solve the exact problems that cost med spas $150K+/year.
                </p>
                <div className="tier-cards">
                    {tier1.map((t, i) => <TierCard key={i} item={t} showPain />)}
                </div>
            </div>

            {/* Tier 2 */}
            <div className="tier-section">
                <div className="tier-badge tier-badge--high">🟡 Tier 2 — High Impact (Build Second)</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                    Revenue multipliers — these systems generate new bookings, retain clients, and capture leads automatically.
                </p>
                <div className="tier-cards">
                    {tier2.map((t, i) => <TierCard key={i} item={t} />)}
                </div>
            </div>

            {/* Tier 3 */}
            <div className="tier-section">
                <div className="tier-badge tier-badge--optimize">🟢 Tier 3 — Optimization (Build Third)</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                    Polish and optimization — dashboards, smart scheduling, reputation management, and loyalty programs.
                </p>
                <div className="tier-cards">
                    {tier3.map((t, i) => <TierCard key={i} item={t} />)}
                </div>
            </div>

            {/* Human Only */}
            <div className="human-section">
                <h3 className="human-section__title">What Still Needs a Human</h3>
                <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: 20 }}>
                    Even with full automation, you need 1 person focused on in-person hospitality and high-touch sales.
                </p>
                <div className="human-grid">
                    {humanOnlyTasks.map((t, i) => (
                        <div className="human-item" key={i}>
                            <div className="human-item__title">{t.title}</div>
                            <div className="human-item__reason">{t.reason}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
