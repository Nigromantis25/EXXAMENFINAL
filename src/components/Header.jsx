import React from 'react'
import { Link } from 'react-router-dom';

export default function Header(){
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="/assets/logo.svg" alt="Universidad Privada Domingo Savio" style={{height:36, marginRight:10}} />
            <span className="fw-bold">Universidad Privada Domingo Savio</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
              <li className="nav-item"><a className="nav-link active" href="#" target="_blank" rel="noopener noreferrer">Inicio</a></li>
              <li className="nav-item"><a className="nav-link" href="/estudiantes" target="_blank" rel="noopener noreferrer">Estudiantes</a></li>
              <li className="nav-item"><a className="nav-link" href="/materias" target="_blank" rel="noopener noreferrer">Materias</a></li>
              <li className="nav-item"><Link className="nav-link" to="/registrar">Registrar Nota</Link></li>
              <li className="nav-item"><a className="nav-link" href="#contacto" target="_blank" rel="noopener noreferrer">Contacto</a></li>
            </ul>
          </div>
      const handleClick = () => {
        alert('Botón del header presionado');
      };
      <button onClick={handleClick}>Header Button</button>
      </nav>
    </header>
  )
}
