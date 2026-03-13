import { Calendar, MapPin, Ticket, Users, Heart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCategory } from "@/data/constants"

function EventModal({ event, isLiked, onLike, open, onOpenChange }) {
  if (!event) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-gray-100">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
        <DialogHeader>
          <DialogTitle className="text-xl text-gray-800">{event.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <p className="text-gray-600">{event.description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{event.date} à {event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{event.postalCode}, {event.city}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Ticket className="h-4 w-4" />
              <span>{event.price === 0 ? "Gratuit" : `${event.price}€`}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4" />
              <span>{event.audience === "tous" ? "Tous publics" : "Professionnels"}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t">
            <Button
              variant={isLiked ? "default" : "outline"}
              onClick={() => onLike(event.id)}
            >
              <Heart className={`h-4 w-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
              {isLiked ? "Aimé" : "J'aime"} ({event.likes})
            </Button>
            <Badge variant="outline">{formatCategory(event.category)}</Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default EventModal
