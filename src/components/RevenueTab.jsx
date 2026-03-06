import React from 'react'
import { TrendingUp } from 'lucide-react'
import { revenueStats, commissionStructures, communicationChannels } from '../data/content'

export default function RevenueTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><TrendingUp size={24} color="var(--primary)" /> Revenue Catalyst</h2>
                <p className="section-header__subtitle">The front desk as a sales engine — not just a scheduler.</p>
            </div>

            <div className="callout callout--quote mb-6">
                <div className="callout__text">
                    "The front desk is not a receptionist. They are your Conversion Catalyst, your Chief Experience Officer, and your Sales Engine."
                </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Revenue Impact Data</h3>
            <div className="revenue-stats">
                {revenueStats.map((s, i) => (
                    <div className="revenue-stat" key={i}>
                        <div className="revenue-stat__value">{s.stat}</div>
                        <div className="revenue-stat__desc">{s.desc}</div>
                    </div>
                ))}
            </div>

            <div className="grid-2 mb-8">
                <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Revenue Tasks</h3>
                    <div className="task-list">
                        {[
                            'Convert phone inquiries into booked appointments',
                            'Upsell add-on services at booking and checkout',
                            'Sell memberships — monthly plans, recurring revenue',
                            'Sell packages — multi-session bundles',
                            'Retail product sales — skincare, aftercare',
                            'Re-book before client leaves',
                            'Fill last-minute openings from waitlist',
                            'Collect Google reviews',
                            'Gift card sales',
                        ].map((t, i) => (
                            <div className="task-item" key={i}>
                                <span className="task-item__num">{i + 1}</span>
                                <span className="task-item__name">{t}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Commission Structures</h3>
                    <div className="auto-table-wrap" style={{ marginBottom: 24 }}>
                        <table className="data-table">
                            <thead><tr><th>Type</th><th>Rate</th></tr></thead>
                            <tbody>
                                {commissionStructures.map((c, i) => (
                                    <tr key={i}><td style={{ fontWeight: 600 }}>{c.type}</td><td>{c.rate}</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Communication Channels</h3>
                    <div className="auto-table-wrap">
                        <table className="data-table">
                            <thead><tr><th>Channel</th><th>%</th><th>Primary Use</th></tr></thead>
                            <tbody>
                                {communicationChannels.map((c, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 600 }}>{c.channel}</td>
                                        <td><span className="badge badge--blue">{c.percentage}</span></td>
                                        <td>{c.use}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
