import React from 'react'
import { Users, ClipboardList, TrendingUp } from 'lucide-react'
import { clientFacingTasks, adminTasks, revenueTasks } from '../data/content'

export default function TasksTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title">The 38-Task Blueprint</h2>
                <p className="section-header__subtitle">Every front desk responsibility, organized by type and frequency.</p>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                <span className="badge badge--blue">Client Facing</span>
                <span className="badge" style={{ background: 'var(--surface-dim)', color: 'var(--text-secondary)' }}>Administrative</span>
                <span className="badge badge--green">Revenue</span>
            </div>

            <div className="task-columns">
                {/* Client Facing */}
                <div>
                    <h3 className="task-col__header task-col__header--client">
                        <Users size={14} /> Client Facing
                    </h3>
                    <div className="task-list">
                        {clientFacingTasks.map((t) => (
                            <div className="task-item" key={t.id}>
                                <span className="task-item__num">{t.id}</span>
                                <span className="task-item__name">{t.name}</span>
                                <span className="task-item__meta">{t.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Administrative */}
                <div>
                    <h3 className="task-col__header task-col__header--admin">
                        <ClipboardList size={14} /> Administrative
                    </h3>
                    <div className="task-list task-list--scrollable">
                        {adminTasks.map((t) => (
                            <div className="task-item" key={t.id}>
                                <span className="task-item__num">{t.id}</span>
                                <span className="task-item__name">{t.name}</span>
                                <span className="task-item__meta">{t.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Revenue */}
                <div>
                    <h3 className="task-col__header task-col__header--revenue">
                        <TrendingUp size={14} /> Revenue Generation
                    </h3>
                    <div className="task-list">
                        {revenueTasks.map((t) => (
                            <div className="task-item" key={t.id}>
                                <span className="task-item__num">{t.id}</span>
                                <span className="task-item__name">{t.name}</span>
                                <span className="task-item__meta">{t.impact}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
