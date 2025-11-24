import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function NotasEstudiante() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
    const handleClick = (msg) => {
      alert(msg);
    };

  useEffect(() => {
    // Intentar cargar desde Supabase si está disponible
    import('../lib/supabaseClient').then(async ({ hasSupabase, supabase }) => {
      if (hasSupabase && supabase) {
        try {
          // Obtener estudiante
          const { data: estudianteData, error: estErr } = await supabase.from('estudiantes').select('*').eq('id', id).single();
          if (estErr) return setError('No se pudo cargar el estudiante (Supabase).');
          // Obtener notas con la materia
          const { data: notasData, error: notasErr } = await supabase.from('notas').select('id,nota,materia_id').eq('estudiante_id', id);
          if (notasErr) return setError('No se pudo cargar las notas (Supabase).');
          // Mapear materias: necesitamos obtener nombres de materias
          const materiaIds = Array.from(new Set((notasData || []).map(n => n.materia_id).filter(Boolean)));
          let materiasMap = {};
          if (materiaIds.length) {
            const { data: materiasData } = await supabase.from('materias').select('*').in('id', materiaIds);
            materiasMap = (materiasData || []).reduce((acc, m) => { acc[m.id] = m; return acc; }, {});
          }
          const notasWithMateria = (notasData || []).map(n => ({ ...n, materia: materiasMap[n.materia_id] || null }));
          const promedio = notasWithMateria.length ? (notasWithMateria.reduce((s, n) => s + parseFloat(n.nota), 0) / notasWithMateria.length).toFixed(2) : null;
          setData({ estudiante: estudianteData, notas: notasWithMateria, promedio });
        } catch (err) {
          setError('No se pudo cargar las notas (Supabase).');
        }
      } else {
        fetch(`http://localhost:3001/notas/estudiante/${id}`)
          .then(res => res.json())
          .then(setData)
          .catch(() => setError('No se pudo cargar las notas.'));
      }
    }).catch(() => {
      fetch(`http://localhost:3001/notas/estudiante/${id}`)
        .then(res => res.json())
        .then(setData)
        .catch(() => setError('No se pudo cargar las notas.'));
    });
  }, [id]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!data) return <div>Cargando...</div>;
  const { estudiante, notas, promedio } = data;

  return (
    <div>
      <h2>Notas de {estudiante.nombre}</h2>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Materia</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody>
          {notas.map(n => (
            <tr key={n.id}>
              <td>{n.materia?.nombre}</td>
              <td>{n.nota}</td>
                <td>
                  <button onClick={() => handleClick('Ver Nota presionado')}>Ver Nota</button>
                  <button onClick={() => handleClick('Editar Nota presionado')}>Editar Nota</button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3">
        <strong>Promedio: </strong>
        <span className="badge bg-success fs-5">{promedio ?? 'N/A'}</span>
      </div>
    </div>
  );
}
