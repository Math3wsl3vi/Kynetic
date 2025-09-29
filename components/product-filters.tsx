"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { ChevronDown, ChevronUp, X } from "lucide-react"

const categories = [
  { id: "shoes", label: "Shoes", count: 45 },
  { id: "clothing", label: "Clothing", count: 32 },
  { id: "accessories", label: "Accessories", count: 18 },
]

const brands = [
  { id: "Kynetic", label: "Kynetic", count: 28 },
  { id: "pro-series", label: "Pro Series", count: 22 },
  { id: "elite", label: "Elite", count: 15 },
  { id: "performance", label: "Performance", count: 12 },
]

const sizes = [
  { id: "xs", label: "XS" },
  { id: "s", label: "S" },
  { id: "m", label: "M" },
  { id: "l", label: "L" },
  { id: "xl", label: "XL" },
  { id: "xxl", label: "XXL" },
]

const colors = [
  { id: "black", label: "Black", color: "#000000" },
  { id: "white", label: "White", color: "#FFFFFF" },
  { id: "red", label: "Red", color: "#DC2626" },
  { id: "blue", label: "Blue", color: "#2563EB" },
  { id: "green", label: "Green", color: "#16A34A" },
  { id: "gray", label: "Gray", color: "#6B7280" },
]

export function ProductFilters() {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    brand: true,
    size: false,
    color: false,
  })
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }))
  }

  const addFilter = (filter: string) => {
    setSelectedFilters((prev) => [...prev, filter])
  }

  const removeFilter = (filter: string) => {
    setSelectedFilters((prev) => prev.filter((f) => f !== filter))
  }

  const clearAllFilters = () => {
    setSelectedFilters([])
    setPriceRange([0, 500])
  }

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {selectedFilters.length > 0 && (
        <Card className="p-4 bg-card border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Active Filters</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-muted-foreground hover:text-accent"
            >
              Clear All
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedFilters.map((filter) => (
              <div
                key={filter}
                className="flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
              >
                <span>{filter}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFilter(filter)}
                  className="h-4 w-4 p-0 hover:bg-transparent"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Category Filter */}
      <Card className="p-4 bg-card border-border">
        <button onClick={() => toggleSection("category")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Category</h3>
          {expandedSections.category ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {expandedSections.category && (
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={category.id}
                  checked={selectedFilters.includes(category.label)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      addFilter(category.label)
                    } else {
                      removeFilter(category.label)
                    }
                  }}
                />
                <label htmlFor={category.id} className="text-sm text-foreground cursor-pointer flex-1">
                  {category.label}
                </label>
                <span className="text-xs text-muted-foreground">({category.count})</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Price Filter */}
      <Card className="p-4 bg-card border-border">
        <button onClick={() => toggleSection("price")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Price Range</h3>
          {expandedSections.price ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={10} className="w-full" />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        )}
      </Card>

      {/* Brand Filter */}
      <Card className="p-4 bg-card border-border">
        <button onClick={() => toggleSection("brand")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Brand</h3>
          {expandedSections.brand ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {expandedSections.brand && (
          <div className="space-y-3">
            {brands.map((brand) => (
              <div key={brand.id} className="flex items-center space-x-2">
                <Checkbox
                  id={brand.id}
                  checked={selectedFilters.includes(brand.label)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      addFilter(brand.label)
                    } else {
                      removeFilter(brand.label)
                    }
                  }}
                />
                <label htmlFor={brand.id} className="text-sm text-foreground cursor-pointer flex-1">
                  {brand.label}
                </label>
                <span className="text-xs text-muted-foreground">({brand.count})</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Size Filter */}
      <Card className="p-4 bg-card border-border">
        <button onClick={() => toggleSection("size")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Size</h3>
          {expandedSections.size ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {expandedSections.size && (
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <Button
                key={size.id}
                variant={selectedFilters.includes(size.label) ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  if (selectedFilters.includes(size.label)) {
                    removeFilter(size.label)
                  } else {
                    addFilter(size.label)
                  }
                }}
                className="h-10"
              >
                {size.label}
              </Button>
            ))}
          </div>
        )}
      </Card>

      {/* Color Filter */}
      <Card className="p-4 bg-card border-border">
        <button onClick={() => toggleSection("color")} className="flex items-center justify-between w-full mb-3">
          <h3 className="font-semibold text-foreground">Color</h3>
          {expandedSections.color ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {expandedSections.color && (
          <div className="grid grid-cols-4 gap-3">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => {
                  if (selectedFilters.includes(color.label)) {
                    removeFilter(color.label)
                  } else {
                    addFilter(color.label)
                  }
                }}
                className={`w-10 h-10 rounded-full border-2 ${
                  selectedFilters.includes(color.label) ? "border-accent" : "border-border"
                } hover:border-accent transition-colors`}
                style={{ backgroundColor: color.color }}
                title={color.label}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
