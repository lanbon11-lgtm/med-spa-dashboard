import React from 'react'
import { Cpu } from 'lucide-react'
import { softwarePlatforms, softwareCategories } from '../data/content'
import { nlmArtifacts } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

export default function SoftwareTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><Cpu size={24} color="var(--primary)" /> Software Ecosystem</h2>
                <p className="section-header__subtitle">10 primary platforms and 8 supporting software categories used by med spas.</p>
            </div>

            {/* NLM Infographic */}
            <NlmVisual
                src={nlmArtifacts.infographics.software.local}
                title={nlmArtifacts.infographics.software.title}
                caption="Visual comparison of practice management platforms — features, pricing, and integrations"
            />

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Primary Practice Management Platforms</h3>
            <div className="software-grid mb-8">
                {softwarePlatforms.map((s, i) => (
                    <div className="software-card" key={i}>
                        <div className="software-card__name">{s.name}</div>
                        <div className="software-card__best">{s.bestFor}</div>
                        <div className="software-card__features">{s.features}</div>
                        <div className="software-card__price">{s.price}</div>
                    </div>
                ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 16 }}>Supporting Software Categories</h3>
            <div className="auto-table-wrap">
                <table className="data-table">
                    <thead>
                        <tr><th>Category</th><th>Examples</th><th>Used For</th></tr>
                    </thead>
                    <tbody>
                        {softwareCategories.map((c, i) => (
                            <tr key={i}>
                                <td style={{ fontWeight: 600 }}>{c.category}</td>
                                <td>{c.examples}</td>
                                <td>{c.use}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
