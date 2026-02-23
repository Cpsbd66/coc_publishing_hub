import React from "react"
import { Button } from "reactstrap"

export default function CategoryFilterBar({ categories = [], active = null, onSelect = () => {} }) {
  return (
    <div className="mb-3">
      {categories.map(c => (
        <Button
          key={c}
          color={active === c ? "primary" : "light"}
          size="sm"
          className="me-2 mb-2"
          onClick={() => onSelect(c)}
        >
          {c}
        </Button>
      ))}
    </div>
  )
}