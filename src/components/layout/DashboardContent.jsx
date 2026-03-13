import { Users, ListTodo, Clock, CheckCircle2 } from "lucide-react"
import { useApp } from "@/context/AppContext"
import StatCard from "@/components/ui/stat-card"
import DashboardWidgets from "@/components/DashboardWidgets"
import TasksList from "@/components/TasksList"
import EventsList from "@/components/EventsList"

const STATS_CONFIG = [
  {
    key: 'employees',
    label: "Total Employés",
    icon: Users,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    key: 'inProgress',
    label: "Tâches en cours",
    icon: ListTodo,
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600"
  },
  {
    key: 'pending',
    label: "En attente",
    icon: Clock,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600"
  },
  {
    key: 'completed',
    label: "Terminées",
    icon: CheckCircle2,
    bgColor: "bg-green-50",
    iconColor: "text-green-600"
  }
]

function DashboardStats() {
  const { state, getTaskStats } = useApp()
  const stats = getTaskStats()
  const completed = state.tasks.filter(t => t.status === 'termine').length
  const inProgress = state.tasks.filter(t => t.status === 'en_cours').length
  const pending = state.tasks.filter(t => t.status === 'a_valider').length

  const values = {
    employees: state.employees.length,
    inProgress,
    pending,
    completed
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {STATS_CONFIG.map((stat) => (
        <StatCard
          key={stat.key}
          label={stat.label}
          value={values[stat.key]}
          icon={stat.icon}
          bgColor={stat.bgColor}
          iconColor={stat.iconColor}
        />
      ))}
    </div>
  )
}

function DashboardContent() {
  return (
    <div className="p-6 space-y-6">
      <DashboardStats />
      <DashboardWidgets />
    </div>
  )
}

function ContentRouter({ activeTab }) {
  switch (activeTab) {
    case 'dashboard':
      return <DashboardContent />
    case 'tasks':
      return <div className="p-6"><TasksList /></div>
    case 'events':
      return <div className="p-6"><EventsList /></div>
    default:
      return <DashboardContent />
  }
}

export { DashboardContent, ContentRouter }
