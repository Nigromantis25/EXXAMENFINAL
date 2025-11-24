import React from 'react';

export default function Materias() {
  return (
    <div className="container mt-5">
      <h2>Materias</h2>
      <p>Aquí se mostrarán las materias disponibles.</p>
      <button onClick={() => alert('Botón de Materias presionado')}>Probar botón</button>
    </div>
  );
}
