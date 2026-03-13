import { Calendar, MapPin, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCategory } from "@/data/constants"

function EventCard({ event, isLiked, onClick, onLike }) {
  const handleLike = (e) => {
    e.stopPropagation()
    onLike(event.id)
  }

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-video relative bg-gray-100">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <Button
          variant={isLiked ? "default" : "secondary"}
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 rounded-full"
          onClick={handleLike}
        >
          <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
        </Button>
        <Badge className={`absolute top-2 left-2 ${event.price === 0 ? 'bg-green-500' : 'bg-blue-500'}`}>
          {event.price === 0 ? 'Gratuit' : `${event.price}€`}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 line-clamp-1">{event.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mt-1">{event.description}</p>
        <div className="flex items-center gap-3 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {event.date}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {event.city}
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <Badge variant="outline" className="text-xs">{formatCategory(event.category)}</Badge>
          <span className="flex items-center gap-1 text-sm text-gray-500">
            <Heart className="h-3 w-3" />
            {event.likes}
          </span>
        </div>
      </div>
    </div>
  )
}

export default EventCard
