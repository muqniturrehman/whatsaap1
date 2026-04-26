import React from 'react'
import { useAuthStore, useUIStore } from './store'
import LoginPage from './components/LoginPage'
import Sidebar from './components/layout/Sidebar'
import InboxPage from './components/conversations/InboxPage'
import ContactsPage from './components/contacts/ContactsPage'
import KnowledgePage from './components/knowledge/KnowledgePage'
import ReportsPage from './components/reports/ReportsPage'
import AgentsPage from './components/agents/AgentsPage'

const VIEWS = {
  inbox:     InboxPage,
  contacts:  ContactsPage,
  knowledge: KnowledgePage,
  reports:   ReportsPage,
  agents:    AgentsPage,
}

export default function App() {
  const { session } = useAuthStore()
  const { activeView } = useUIStore()

  if (!session) return <LoginPage />

  const View = VIEWS[activeView] || InboxPage

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <View />
    </div>
  )
}
