import { useState, useMemo } from "react"
import { Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useApp } from "@/context/AppContext"
import { SearchInput, FilterSelect, FilterButtonGroup } from "@/components/ui/filter-bar"
import { Pagination } from "@/components/ui/pagination"
import TaskItem from "@/components/tasks/TaskItem"
import TaskModal from "@/components/tasks/TaskModal"
import { 
  STATUS_OPTIONS, 
  PRIORITY_OPTIONS, 
  STATUS_ORDER, 
  PRIORITY_ORDER,
  filterBySearch 
} from "@/data/constants"

function TasksList() {
  const { state, dispatch, getEmployeeById } = useApp()
  const [search, setSearch] = useState("")
  const [employeeFilter, setEmployeeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [sortBy, setSortBy] = useState("status")
  const [selectedTask, setSelectedTask] = useState(null)

  const filteredTasks = useMemo(() => {
    let tasks = filterBySearch(state.tasks, search, ['title', 'description'])
    
    if (employeeFilter !== "all") {
      tasks = tasks.filter(task => task.employeeId === parseInt(employeeFilter))
    }
    if (statusFilter !== "all") {
      tasks = tasks.filter(task => task.status === statusFilter)
    }
    if (priorityFilter !== "all") {
      tasks = tasks.filter(task => task.priority === priorityFilter)
    }

    tasks.sort((a, b) => {
      if (sortBy === "status") return STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
      if (sortBy === "priority") return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      return 0
    })

    return tasks
  }, [state.tasks, search, employeeFilter, statusFilter, priorityFilter, sortBy])

  const handleStatusChange = (taskId, newStatus) => {
    dispatch({ type: 'UPDATE_TASK_STATUS', payload: { id: taskId, status: newStatus } })
    setSelectedTask(prev => prev?.id === taskId ? { ...prev, status: newStatus } : prev)
  }

  const handlePriorityChange = (taskId, newPriority) => {
    dispatch({ type: 'UPDATE_TASK_PRIORITY', payload: { id: taskId, priority: newPriority } })
    setSelectedTask(prev => prev?.id === taskId ? { ...prev, priority: newPriority } : prev)
  }

  const handleEmployeeChange = (taskId, newEmployeeId) => {
    dispatch({ type: 'UPDATE_TASK_EMPLOYEE', payload: { id: taskId, employeeId: parseInt(newEmployeeId) } })
    setSelectedTask(prev => prev?.id === taskId ? { ...prev, employeeId: parseInt(newEmployeeId) } : prev)
  }

  const resetFilters = () => {
    setSearch("")
    setEmployeeFilter("all")
    setStatusFilter("all")
    setPriorityFilter("all")
    setSortBy("status")
  }

  return (
    <Card className="border-gray-100 shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-gray-800">
          <Filter className="h-5 w-5" />
          Liste des tâches
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <SearchInput value={search} onChange={setSearch} />
          </div>
          <FilterSelect
            value={employeeFilter}
            onChange={setEmployeeFilter}
            options={[{ value: "all", label: "Tous" }, ...state.employees.map(e => ({ value: e.id.toString(), label: e.name }))]}
            placeholder="Employé"
            className="w-full lg:w-[200px] bg-gray-50 border-gray-200"
          />
          <FilterSelect
            value={sortBy}
            onChange={setSortBy}
            options={[
              { value: "status", label: "Par état" },
              { value: "priority", label: "Par priorité" },
            ]}
            placeholder="Trier par"
            className="w-full lg:w-[180px] bg-gray-50 border-gray-200"
          />
          <Button variant="outline" onClick={resetFilters} className="border-gray-200">
            Reset
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterButtonGroup
            options={STATUS_OPTIONS}
            selected={statusFilter}
            onChange={setStatusFilter}
          />
          <FilterButtonGroup
            options={PRIORITY_OPTIONS}
            selected={priorityFilter}
            onChange={setPriorityFilter}
          />
        </div>

        <div className="space-y-2">
          {filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              employee={getEmployeeById(task.employeeId)}
              onClick={() => setSelectedTask(task)}
            />
          ))}
          {filteredTasks.length === 0 && (
            <p className="text-center text-gray-500 py-8">Aucune tâche trouvée</p>
          )}
        </div>

        <TaskModal
          task={selectedTask}
          employees={state.employees}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onEmployeeChange={handleEmployeeChange}
          open={!!selectedTask}
          onOpenChange={(open) => !open && setSelectedTask(null)}
        />
      </CardContent>
    </Card>
  )
}

export default TasksList
