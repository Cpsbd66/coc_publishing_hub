import React from "react"

export default function Footer() {
  return (
    <footer className="mt-5 py-4 bg-light">
      <div className="container container-centered d-flex justify-content-between align-items-center">
        <div>© {new Date().getFullYear()} MagHub</div>
        <div className="text-muted small">Built with React · Reactstrap · Firebase</div>
      </div>
    </footer>
  )
}