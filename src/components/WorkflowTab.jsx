import React from 'react'
import { Clock, Sunrise, Sun, Moon } from 'lucide-react'
import { morningWorkflow, middayWorkflow, closingWorkflow } from '../data/content'
import { nlmArtifacts } from '../data/nlm-artifacts'
import NlmVisual from './NlmVisual'

export default function WorkflowTab() {
    return (
        <div>
            <div className="section-header">
                <h2 className="section-header__title"><Clock size={24} color="var(--primary)" /> Daily Workflows</h2>
                <p className="section-header__subtitle">The complete front desk day, from opening to closing.</p>
            </div>

            {/* NLM Infographic */}
            <NlmVisual
                src={nlmArtifacts.infographics.dailyWorkflows.local}
                title={nlmArtifacts.infographics.dailyWorkflows.title}
                caption="Visual overview of the entire front desk day — tasks, time allocations, and automation opportunities"
            />

            <div className="workflow-timeline">
                <div className="workflow-phase">
                    <div className="workflow-phase__header workflow-phase__header--morning">
                        <Sunrise size={16} /> Morning / Opening
                    </div>
                    <div className="workflow-phase__body">
                        {morningWorkflow.map((s, i) => (
                            <div className="workflow-step" key={i}>{s}</div>
                        ))}
                    </div>
                </div>

                <div className="workflow-phase">
                    <div className="workflow-phase__header workflow-phase__header--midday">
                        <Sun size={16} /> Mid-Day Operations
                    </div>
                    <div className="workflow-phase__body">
                        {middayWorkflow.map((s, i) => (
                            <div className="workflow-step" key={i}>{s}</div>
                        ))}
                    </div>
                </div>

                <div className="workflow-phase">
                    <div className="workflow-phase__header workflow-phase__header--closing">
                        <Moon size={16} /> End-of-Day / Closing
                    </div>
                    <div className="workflow-phase__body">
                        {closingWorkflow.map((s, i) => (
                            <div className="workflow-step" key={i}>{s}</div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
