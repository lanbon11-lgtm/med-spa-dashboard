import React, { useState } from 'react'
import {
  LayoutDashboard, ClipboardList, Sparkles, Users, GraduationCap,
  Cpu, Clock, TrendingUp, Zap, Settings, ChevronRight, ExternalLink, Menu, X
} from 'lucide-react'
import { NOTEBOOK_URL } from './data/content'
import SummaryTab from './components/SummaryTab'
import TasksTab from './components/TasksTab'
import AICommandCenter from './components/AICommandCenter'
import HiringTab from './components/HiringTab'
import TrainingTab from './components/TrainingTab'
import SoftwareTab from './components/SoftwareTab'
import WorkflowTab from './components/WorkflowTab'
import RevenueTab from './components/RevenueTab'
import AutomationTab from './components/AutomationTab'
import BlueprintTab from './components/BlueprintTab'
import NlmChatbot from './components/NlmChatbot'
import './index.css'

const sections = [
  { id: 'summary', title: 'Summary', icon: LayoutDashboard },
  { id: 'tasks', title: '38 Core Responsibilities', icon: ClipboardList },
  { id: 'ai-tools', title: 'AI Command Center', icon: Sparkles },
  { id: 'hiring', title: 'Hiring & Skills', icon: Users },
  { id: 'training', title: 'Training Roadmap', icon: GraduationCap },
  { id: 'software', title: 'Software Ecosystem', icon: Cpu },
  { id: 'workflow', title: 'Daily Workflows', icon: Clock },
  { id: 'revenue', title: 'Revenue Catalyst', icon: TrendingUp },
  { id: 'automation', title: 'Automation Potential', icon: Zap },
  { id: 'blueprint', title: 'The 3-Tier Build', icon: Settings },
]

const tabComponents = {
  summary: SummaryTab,
  tasks: TasksTab,
  'ai-tools': AICommandCenter,
  hiring: HiringTab,
  training: TrainingTab,
  software: SoftwareTab,
  workflow: WorkflowTab,
  revenue: RevenueTab,
  automation: AutomationTab,
  blueprint: BlueprintTab,
}

export default function App() {
  const [active, setActive] = useState('summary')
  const [mobileOpen, setMobileOpen] = useState(false)

  const ActiveTab = tabComponents[active]

  const handleNav = (id) => {
    setActive(id)
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Nav */}
      <div className="mobile-nav">
        <div className="mobile-nav__bar">
          <span className="mobile-nav__brand">Med Spa Ops</span>
          <button className="mobile-nav__toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <div className="mobile-nav__dropdown">
            {sections.map((sec) => (
              <button
                key={sec.id}
                className={`nav-btn ${active === sec.id ? 'nav-btn--active' : ''}`}
                onClick={() => handleNav(sec.id)}
              >
                <sec.icon className="nav-btn__icon" size={18} />
                <span>{sec.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar__header">
            <h1 className="sidebar__title">
              <TrendingUp size={22} />
              Med Spa Ops
            </h1>
            <p className="sidebar__subtitle">Operations Blueprint v2.0</p>
          </div>

          <nav className="sidebar__nav">
            {sections.map((sec) => (
              <button
                key={sec.id}
                className={`nav-btn ${active === sec.id ? 'nav-btn--active' : ''}`}
                onClick={() => handleNav(sec.id)}
              >
                <sec.icon className="nav-btn__icon" size={18} />
                <span>{sec.title}</span>
                {active === sec.id && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
              </button>
            ))}
          </nav>

          <div className="sidebar__footer">
            <div className="sidebar__footer-text">Powered by NotebookLM</div>
            <a
              href={NOTEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar__nlm-link"
            >
              <ExternalLink size={12} />
              Open Research Notebook
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main">
          <div className="main__content fade-in" key={active}>
            <ActiveTab onNavigate={handleNav} />
          </div>
        </main>
      </div>
      <NlmChatbot />
    </>
  )
}
