import { FileText, ExternalLink, Calendar } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formatStatus, formatPriority, STATUS_OPTIONS, PRIORITY_OPTIONS, STATUS_BADGE_VARIANT, PRIORITY_BADGE_VARIANT } from "@/data/constants"

function TaskModal({ task, employees, onStatusChange, onPriorityChange, onEmployeeChange, open, onOpenChange }) {
  if (!task) return null

  const handleStatusChange = (value) => onStatusChange(task.id, value)
  const handlePriorityChange = (value) => onPriorityChange(task.id, value)
  const handleEmployeeChange = (value) => onEmployeeChange(task.id, value)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gray-800">{task.title}</DialogTitle>
          <DialogDescription>Créée le {task.createdAt}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div>
            <Label className="text-gray-500 text-sm">Description</Label>
            <p className="mt-1 text-gray-700">{task.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-gray-500 text-sm">Statut</Label>
              <Select value={task.status} onValueChange={handleStatusChange}>
                <SelectTrigger className="mt-1 bg-gray-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.filter(s => s.value !== "all").map(s => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-gray-500 text-sm">Priorité</Label>
              <Select value={task.priority} onValueChange={handlePriorityChange}>
                <SelectTrigger className="mt-1 bg-gray-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITY_OPTIONS.filter(p => p.value !== "all").map(p => (
                    <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-gray-500 text-sm">Assigné à</Label>
              <Select value={task.employeeId.toString()} onValueChange={handleEmployeeChange}>
                <SelectTrigger className="mt-1 bg-gray-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {employees.map(emp => (
                    <SelectItem key={emp.id} value={emp.id.toString()}>{emp.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-gray-500 text-sm">Date limite</Label>
              <p className="mt-1">{task.dueDate}</p>
            </div>
          </div>

          <Separator />

          {task.maquette && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <Label className="text-blue-700">Maquette disponible</Label>
              </div>
            </div>
          )}

          {task.links.length > 0 && (
            <div>
              <Label className="text-gray-500 text-sm">Liens utiles</Label>
              <div className="mt-1 space-y-1">
                {task.links.map(link => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          )}

          {task.comments.length > 0 && (
            <div>
              <Label className="text-gray-500 text-sm">Commentaires</Label>
              <div className="mt-1 space-y-2">
                {task.comments.map(comment => (
                  <div key={comment.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{comment.author}</span>
                      <span className="text-gray-400">{comment.createdAt}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default TaskModal
