import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white border-top py-3 mt-auto">
      <div className="container d-flex justify-content-between small text-muted">
        <div>© {new Date().getFullYear()} ExamenFinal</div>
        <div>Diseñado con ❤️ — Interfaz profesional</div>
      </div>
    </footer>
  )
}
