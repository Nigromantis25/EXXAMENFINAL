import React from 'react'

function ProductCard({img, title, desc, price}){
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm product-card">
        <img src={img} className="card-img-top p-3 bg-dark" alt={title} style={{height:180, objectFit:'contain'}} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text text-muted small">{desc}</p>
          <div className="mt-auto d-flex justify-content-end">
            <button className="btn btn-outline-secondary btn-sm">Detalles</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard(){
  const products = [
    {id:1, img:'/assets/product1.svg', title:'Laboratorio de Software', desc:'Recursos y equipos para prácticas de programación', price:''},
    {id:2, img:'/assets/product2.svg', title:'Laboratorio de Redes', desc:'Equipamiento para prácticas de redes y comunicaciones', price:''},
    {id:3, img:'/assets/product3.svg', title:'Sala de Estudio', desc:'Espacio con computadoras y bibliografía especializada', price:''}
  ]
    const handleClick = (msg) => {
      alert(msg);
    };

  return (
    <div>
      <section className="hero position-relative mb-5">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-6 fw-bold text-white">Universidad Privada Domingo Savio</h1>
            <p className="lead text-muted">Gestión académica: registra notas, consulta promedios y administra materias y estudiantes.</p>
            <div className="mt-3">
              <a className="btn btn-light btn-lg me-2" href="/estudiantes" target="_blank" rel="noopener noreferrer">Ver Estudiantes</a>
              <a className="btn btn-outline-light btn-lg" href="/registrar" target="_blank" rel="noopener noreferrer">Registrar Nota</a>
            </div>
          </div>
          <div className="col-lg-5 d-none d-lg-block">
            <img src="/assets/hero.svg" alt="Darckmoon hero" className="img-fluid rounded" />
          </div>
        </div>
      </section>

      <section id="productos">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4 mb-0">Recursos destacados</h2>
          <small className="text-muted">Instalaciones y servicios disponibles</small>
        </div>
        <div className="row">
            {products.map(p => (
              <ProductCard key={p.id} img={p.img} title={p.title} desc={p.desc} price={p.price} />
            ))}
        </div>
      </section>

      <section id="servicios" className="mt-5">
        <div className="card p-4">
          <h5>Servicios</h5>
          <div className="row">
            <div className="col-md-4">
              <h6>Ensamblaje personalizado</h6>
              <p className="text-muted small">Construimos tu PC a medida con componentes de primer nivel.</p>
            </div>
            <div className="col-md-4">
              <h6>Soporte y garantía</h6>
              <p className="text-muted small">Soporte técnico 24/7 y garantías extendidas opcionales.</p>
            </div>
            <div className="col-md-4">
              <h6>Financiamiento</h6>
              <p className="text-muted small">Planes de pago flexibles para equipos de alto rendimiento.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
