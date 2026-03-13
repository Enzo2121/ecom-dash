import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SearchInput({ value, onChange, placeholder = "Rechercher..." }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 bg-gray-50 border-gray-200"
      />
    </div>
  )
}

export function FilterSelect({ value, onChange, options, placeholder, className }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function FilterButtonGroup({ options, selected, onChange }) {
  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={selected === option.value ? "default" : "ghost"}
          size="sm"
          onClick={() => onChange(option.value)}
          className="text-xs"
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}

export function ResetButton({ onClick }) {
  return (
    <Button variant="outline" onClick={onClick} className="border-gray-200">
      <X className="h-4 w-4" />
    </Button>
  )
}

export function DateInput({ value, onChange }) {
  return (
    <Input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-[140px] bg-gray-50 border-gray-200"
    />
  )
}
