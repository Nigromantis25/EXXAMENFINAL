import React, { useEffect, useState } from 'react';

export default function Home() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si Supabase está configurado, usarlo; si no, usar API local
    try {
      const mod = import('../lib/supabaseClient');
      mod.then(({ hasSupabase, supabase }) => {
        if (hasSupabase && supabase) {
          supabase.from('estudiantes').select('*')
            .then(({ data, error }) => {
              if (error) setError('No se pudo cargar la lista de estudiantes (Supabase).');
              else setEstudiantes(data || []);
            })
            .catch(() => setError('No se pudo cargar la lista de estudiantes (Supabase).'));
        } else {
          fetch('http://localhost:3001/estudiantes')
            .then(res => res.json())
            .then(setEstudiantes)
            .catch(() => setError('No se pudo cargar la lista de estudiantes.'));
        }
      }).catch(() => {
        fetch('http://localhost:3001/estudiantes')
          .then(res => res.json())
          .then(setEstudiantes)
          .catch(() => setError('No se pudo cargar la lista de estudiantes.'));
      });
    } catch {
      fetch('http://localhost:3001/estudiantes')
        .then(res => res.json())
        .then(setEstudiantes)
        .catch(() => setError('No se pudo cargar la lista de estudiantes.'));
    }
  }, []);

  return (
    <div>
      <h2 className="mb-4">Lista de Estudiantes</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>CI</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map(e => (
            <tr key={e.id}>
              <td>{e.nombre}</td>
              <td>{e.ci}</td>
              <td>{e.email}</td>
              <td>
                <a className="btn btn-info btn-sm me-2" href={`/estudiante/${e.id}`} target="_blank" rel="noopener noreferrer">Ver Notas</a>
                <a className="btn btn-success btn-sm" href="/registrar" target="_blank" rel="noopener noreferrer">Registrar Nota</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
