import { Users, ListTodo, Clock, CheckCircle2, Eye, EyeOff } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import StatCard from "@/components/ui/stat-card"
import { useApp } from "@/context/AppContext"

const STATS_CONFIG = [
  {
    key: 'employees',
    label: "Total Employés",
    icon: Users,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    key: 'total',
    label: "Total Tâches",
    icon: ListTodo,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600"
  },
  {
    key: 'toValidate',
    label: "En attente validation",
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

function DashboardWidgets() {
  const { state, dispatch, getTaskStats } = useApp()
  const stats = getTaskStats()

  const getValue = (key) => {
    switch(key) {
      case 'employees': return state.employees.length
      case 'total': return stats.total
      case 'toValidate': return stats.toValidate
      case 'completed': return stats.completed
      default: return 0
    }
  }

  return (
    <Card className="border-gray-100 shadow-sm">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Statistiques rapides</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch({ type: 'TOGGLE_WIDGETS' })}
            className="text-gray-500"
          >
            {state.showWidgets ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
            {state.showWidgets ? 'Masquer' : 'Afficher'}
          </Button>
        </div>

        {state.showWidgets && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS_CONFIG.map((stat) => (
              <StatCard
                key={stat.key}
                label={stat.label}
                value={getValue(stat.key)}
                icon={stat.icon}
                bgColor={stat.bgColor}
                iconColor={stat.iconColor}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default DashboardWidgets
