export const STATUS_OPTIONS = [
  { value: "all", label: "Tous" },
  { value: "a_faire", label: "À faire" },
  { value: "en_cours", label: "En cours" },
  { value: "a_valider", label: "À valider" },
  { value: "termine", label: "Terminé" },
]

export const PRIORITY_OPTIONS = [
  { value: "all", label: "Toutes" },
  { value: "haute", label: "Haute" },
  { value: "moyenne", label: "Moyenne" },
  { value: "basse", label: "Basse" },
]

export const CATEGORY_OPTIONS = [
  { value: "all", label: "Toutes" },
  { value: "technologie", label: "Tech" },
  { value: "formation", label: "Formation" },
  { value: "business", label: "Business" },
  { value: "culture", label: "Culture" },
  { value: "sport", label: "Sport" },
]

export const AUDIENCE_OPTIONS = [
  { value: "all", label: "Tous" },
  { value: "tous", label: "Tous publics" },
  { value: "professionnels", label: "Pros" },
]

export const PRICE_OPTIONS = [
  { value: "all", label: "Tous" },
  { value: "free", label: "Gratuit" },
  { value: "paid", label: "Payant" },
]

export const STATUS_ORDER = { a_faire: 0, en_cours: 1, a_valider: 2, termine: 3 }
export const PRIORITY_ORDER = { haute: 0, moyenne: 1, basse: 2 }

export const STATUS_BADGE_VARIANT = {
  a_faire: "secondary",
  en_cours: "info",
  a_valider: "warning",
  termine: "success",
}

export const PRIORITY_BADGE_VARIANT = {
  haute: "destructive",
  moyenne: "warning",
  basse: "secondary",
}

export const getLabelByValue = (options, value) => options.find(o => o.value === value)?.label || value
export const formatStatus = (status) => getLabelByValue(STATUS_OPTIONS, status)
export const formatPriority = (priority) => getLabelByValue(PRIORITY_OPTIONS, priority)
export const formatCategory = (category) => getLabelByValue(CATEGORY_OPTIONS, category)

export const filterBySearch = (items, search, fields) => {
  if (!search) return items
  const lowerSearch = search.toLowerCase()
  return items.filter(item => fields.some(field => 
    String(item[field]).toLowerCase().includes(lowerSearch)
  ))
}

export const paginate = (items, page, itemsPerPage) => {
  const start = (page - 1) * itemsPerPage
  return {
    items: items.slice(start, start + itemsPerPage),
    totalPages: Math.ceil(items.length / itemsPerPage),
  }
}
