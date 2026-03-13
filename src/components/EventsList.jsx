import { useState, useMemo } from "react"
import { Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useApp } from "@/context/AppContext"
import { SearchInput, FilterSelect, DateInput, ResetButton } from "@/components/ui/filter-bar"
import { Pagination } from "@/components/ui/pagination"
import EventCard from "@/components/events/EventCard"
import EventModal from "@/components/events/EventModal"
import { CATEGORY_OPTIONS, AUDIENCE_OPTIONS, PRICE_OPTIONS, filterBySearch, paginate } from "@/data/constants"

const ITEMS_PER_PAGE = 9

function EventsList() {
  const { state, dispatch } = useApp()
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [audienceFilter, setAudienceFilter] = useState("all")
  const [priceFilter, setPriceFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("")
  const [postalCodeFilter, setPostalCodeFilter] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const filteredEvents = useMemo(() => {
    let events = filterBySearch(state.events, search, ['title', 'description'])
    
    if (categoryFilter !== "all") events = events.filter(e => e.category === categoryFilter)
    if (audienceFilter !== "all") events = events.filter(e => e.audience === audienceFilter)
    if (priceFilter === "free") events = events.filter(e => e.price === 0)
    else if (priceFilter === "paid") events = events.filter(e => e.price > 0)
    if (dateFilter) events = events.filter(e => e.date >= dateFilter)
    if (postalCodeFilter) events = events.filter(e => e.postalCode.includes(postalCodeFilter))

    return events
  }, [state.events, search, categoryFilter, audienceFilter, priceFilter, dateFilter, postalCodeFilter])

  const { items: paginatedEvents, totalPages } = useMemo(() => 
    paginate(filteredEvents, currentPage, ITEMS_PER_PAGE), 
    [filteredEvents, currentPage]
  )

  const handleLike = (eventId) => {
    dispatch({ type: 'TOGGLE_EVENT_LIKE', payload: eventId })
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const resetFilters = () => {
    setSearch("")
    setCategoryFilter("all")
    setAudienceFilter("all")
    setPriceFilter("all")
    setDateFilter("")
    setPostalCodeFilter("")
    setCurrentPage(1)
  }

  const handleFilterChange = (setter) => (value) => {
    setter(value)
    setCurrentPage(1)
  }

  return (
    <Card className="border-gray-100 shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-gray-800">
          <Calendar className="h-5 w-5" />
          Événements
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <SearchInput 
              value={search} 
              onChange={(v) => { setSearch(v); setCurrentPage(1) }} 
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <FilterSelect
              value={categoryFilter}
              onChange={handleFilterChange(setCategoryFilter)}
              options={CATEGORY_OPTIONS}
              placeholder="Catégorie"
              className="w-[130px] bg-gray-50 border-gray-200"
            />
            <FilterSelect
              value={audienceFilter}
              onChange={handleFilterChange(setAudienceFilter)}
              options={AUDIENCE_OPTIONS}
              placeholder="Audience"
              className="w-[120px] bg-gray-50 border-gray-200"
            />
            <FilterSelect
              value={priceFilter}
              onChange={handleFilterChange(setPriceFilter)}
              options={PRICE_OPTIONS}
              placeholder="Prix"
              className="w-[110px] bg-gray-50 border-gray-200"
            />
            <DateInput value={dateFilter} onChange={handleFilterChange(setDateFilter)} />
            <Input
              placeholder="CP..."
              value={postalCodeFilter}
              onChange={(e) => { setPostalCodeFilter(e.target.value); setCurrentPage(1) }}
              className="w-[100px] bg-gray-50 border-gray-200"
            />
            <ResetButton onClick={resetFilters} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              isLiked={state.likedEvents.includes(event.id)}
              onClick={() => setSelectedEvent(event)}
              onLike={handleLike}
            />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="text-center text-gray-500 py-8">Aucun événement trouvé</p>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        <EventModal
          event={selectedEvent}
          isLiked={selectedEvent ? state.likedEvents.includes(selectedEvent.id) : false}
          onLike={handleLike}
          open={!!selectedEvent}
          onOpenChange={(open) => !open && setSelectedEvent(null)}
        />
      </CardContent>
    </Card>
  )
}

export default EventsList
