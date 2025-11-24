import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import RegistrarNota from './pages/RegistrarNota';
import NotasEstudiante from './pages/NotasEstudiante';
import Materias from './pages/Materias';

export default function App() {
  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Universidad - Notas</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/registrar">Registrar Nota</Link></li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registrar" element={<RegistrarNota />} />
          <Route path="/estudiante/:id" element={<NotasEstudiante />} />
          <Route path="/materias" element={<Materias />} />
        </Routes>
      </div>
    </div>
  );
}
