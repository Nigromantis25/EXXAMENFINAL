import React, { useEffect, useState } from 'react';

export default function RegistrarNota() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [form, setForm] = useState({ estudiante_id: '', materia_id: '', nota: '' });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
    const handleClick = () => {
      alert('Registrar Nota presionado');
    };

  useEffect(() => {
    // Intentar cargar desde Supabase si está disponible, si no fallback a API local
    import('../lib/supabaseClient').then(({ hasSupabase, supabase }) => {
      if (hasSupabase && supabase) {
        supabase.from('estudiantes').select('*').then(({ data, error }) => { if (!error) setEstudiantes(data || []); else console.error(error); });
        supabase.from('materias').select('*').then(({ data, error }) => { if (!error) setMaterias(data || []); else console.error(error); });
      } else {
        fetch('http://localhost:3001/estudiantes').then(res => res.json()).then(setEstudiantes).catch(() => setError('No se pudo cargar estudiantes'));
        fetch('http://localhost:3001/materias').then(res => res.json()).then(setMaterias).catch(() => setError('No se pudo cargar materias'));
      }
    }).catch(() => {
      fetch('http://localhost:3001/estudiantes').then(res => res.json()).then(setEstudiantes);
      fetch('http://localhost:3001/materias').then(res => res.json()).then(setMaterias);
    });
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null); setSuccess(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError(null); setSuccess(null);
    if (form.nota === '' || form.nota === null || form.nota === undefined) {
      setError('La nota no puede estar vacía.');
      return;
    }
    const notaNum = parseFloat(form.nota);
    if (!form.estudiante_id || !form.materia_id) {
      setError('Seleccione un estudiante y una materia.');
      return;
    }
    if (!isFinite(notaNum) || notaNum < 0 || notaNum > 100) {
      setError('La nota debe ser un número entre 0 y 100.');
      return;
    }

    // Enviar a Supabase si está disponible
    import('../lib/supabaseClient').then(async ({ hasSupabase, supabase }) => {
      if (hasSupabase && supabase) {
        const { data, error } = await supabase.from('notas').insert([{ estudiante_id: form.estudiante_id, materia_id: form.materia_id, nota: notaNum }]);
        if (error) setError(error.message || 'Error al registrar la nota (Supabase).');
        else {
          setSuccess('Nota registrada correctamente.');
          setForm({ estudiante_id: '', materia_id: '', nota: '' });
        }
      } else {
        fetch('http://localhost:3001/notas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, nota: notaNum })
        })
          .then(res => res.json())
          .then(data => {
            if (data.error) setError(data.error);
            else {
              setSuccess('Nota registrada correctamente.');
              setForm({ estudiante_id: '', materia_id: '', nota: '' });
            }
          })
          .catch(() => setError('Error al registrar la nota.'));
      }
    }).catch(() => {
      // Fallback al endpoint local
      fetch('http://localhost:3001/notas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, nota: notaNum })
      })
        .then(res => res.json())
        .then(data => {
          if (data.error) setError(data.error);
          else {
            setSuccess('Nota registrada correctamente.');
            setForm({ estudiante_id: '', materia_id: '', nota: '' });
          }
        })
        .catch(() => setError('Error al registrar la nota.'));
    });
  }

  return (
    <div>
      <h2 className="mb-4">Registrar Nota</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit} className="card p-4">
        <div className="mb-3">
          <label className="form-label">Estudiante</label>
          <select name="estudiante_id" className="form-select" value={form.estudiante_id} onChange={handleChange} required>
            <option value="">Seleccione...</option>
            {estudiantes.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Materia</label>
          <select name="materia_id" className="form-select" value={form.materia_id} onChange={handleChange} required>
            <option value="">Seleccione...</option>
            {materias.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Nota</label>
          <input type="number" name="nota" className="form-control" value={form.nota} onChange={handleChange} min="0" max="100" required />
        </div>
          <button className="btn btn-primary" type="submit" onClick={handleClick}>Registrar Nota</button>
      </form>
    </div>
  );
}
