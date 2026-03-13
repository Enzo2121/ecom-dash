import { LayoutDashboard, ListTodo, Calendar, Settings, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const MENU_ITEMS = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'tasks', icon: ListTodo, label: 'Tâches' },
  { id: 'events', icon: Calendar, label: 'Événements' },
]

function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed, stats }) {
  const getBadge = (id) => {
    switch(id) {
      case 'tasks': return stats.totalTasks
      case 'events': return stats.totalEvents
      default: return null
    }
  }

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} bg-white border-r transition-all duration-300 flex flex-col`}>
      <div className="p-4 border-b flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">AdminPro</span>
          </div>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 p-2">
        {MENU_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left font-medium">{item.label}</span>
                {getBadge(item.id) && (
                  <Badge variant="secondary" className="text-xs">{getBadge(item.id)}</Badge>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      <div className="p-2 border-t">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">
          <Settings className="w-5 h-5" />
          {!collapsed && <span className="font-medium">Paramètres</span>}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
