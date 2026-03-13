import { useState } from 'react'
import { AppProvider, useApp } from '@/context/AppContext'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import { ContentRouter } from '@/components/layout/DashboardContent'

function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)
  const { getTaskStats } = useApp()
  
  const stats = {
    totalTasks: getTaskStats().total,
    totalEvents: 12,
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
        stats={stats}
      />
      
      <div className="flex-1 flex flex-col">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-auto">
          <ContentRouter activeTab={activeTab} />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}

export default App
