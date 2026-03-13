import { Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatStatus, formatPriority, STATUS_BADGE_VARIANT, PRIORITY_BADGE_VARIANT } from "@/data/constants"

function TaskItem({ task, employee, onClick }) {
  return (
    <div
      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100"
      onClick={onClick}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex-1">
          <h3 className="font-medium text-gray-800">{task.title}</h3>
          <p className="text-sm text-gray-500 line-clamp-1">{task.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant={STATUS_BADGE_VARIANT[task.status]} className="text-xs">
            {formatStatus(task.status)}
          </Badge>
          <Badge variant={PRIORITY_BADGE_VARIANT[task.priority]} className="text-xs">
            {formatPriority(task.priority)}
          </Badge>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs text-blue-600 font-medium">
            {employee?.avatar}
          </div>
          {employee?.name}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {task.dueDate}
        </span>
      </div>
    </div>
  )
}

export default TaskItem
