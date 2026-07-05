import { useState } from "react";
import "./App.css";

type Page = "inicio" | "productos" | "categorias" | "clientes" | "ventas" | "reportes";

function App() {
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState<Page>("inicio");
  const [email, setEmail] = useState("admin@herramientas.com");
  const [password, setPassword] = useState("admin123");
  const [search, setSearch] = useState("");

  const productos = [
    { id: 1, nombre: "Taladro eléctrico", categoria: "Eléctricas", stock: 15, precio: 85 },
    { id: 2, nombre: "Martillo profesional", categoria: "Manuales", stock: 40, precio: 12.5 },
    { id: 3, nombre: "Destornillador estrella", categoria: "Manuales", stock: 60, precio: 4.75 },
    { id: 4, nombre: "Sierra circular", categoria: "Eléctricas", stock: 8, precio: 120 },
    { id: 5, nombre: "Guantes industriales", categoria: "Seguridad", stock: 22, precio: 9.5 },
  ];

  const categorias = [
    { id: 1, nombre: "Herramientas eléctricas", total: 2, descripcion: "Equipos de trabajo conectados a energía." },
    { id: 2, nombre: "Herramientas manuales", total: 2, descripcion: "Instrumentos básicos para mantenimiento." },
    { id: 3, nombre: "Seguridad industrial", total: 1, descripcion: "Implementos de protección personal." },
  ];

  const clientes = [
    { id: 1, nombre: "Carlos Méndez", correo: "carlos@gmail.com", telefono: "0987654321" },
    { id: 2, nombre: "María Torres", correo: "maria@gmail.com", telefono: "0991112233" },
    { id: 3, nombre: "Pedro Sánchez", correo: "pedro@gmail.com", telefono: "0972223344" },
  ];

  const ventas = [
    { id: 1, cliente: "Carlos Méndez", producto: "Taladro eléctrico", total: 85, fecha: "2026-07-04" },
    { id: 2, cliente: "María Torres", producto: "Martillo profesional", total: 12.5, fecha: "2026-07-04" },
    { id: 3, cliente: "Pedro Sánchez", producto: "Destornillador estrella", total: 4.75, fecha: "2026-07-04" },
  ];

  const totalVentas = ventas.reduce((acc, item) => acc + item.total, 0);
  const stockBajo = productos.filter((p) => p.stock <= 15);

  const login = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === "admin@herramientas.com" && password === "admin123") {
      setLogged(true);
    } else {
      alert("Credenciales incorrectas");
    }
  };

  const logout = () => {
    setLogged(false);
    setPage("inicio");
    setSearch("");
  };

  const filteredProductos = productos.filter((p) =>
    `${p.nombre} ${p.categoria}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredClientes = clientes.filter((c) =>
    `${c.nombre} ${c.correo} ${c.telefono}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredVentas = ventas.filter((v) =>
    `${v.cliente} ${v.producto} ${v.fecha}`.toLowerCase().includes(search.toLowerCase())
  );

  if (!logged) {
    return (
      <div className="auth-screen">
        <div className="auth-left">
          <span className="system-tag">Sistema Web</span>
          <h1>Inventra Tools</h1>
          <p>
            Plataforma para controlar herramientas, clientes, categorías y ventas
            desde un panel moderno y seguro.
          </p>

          <div className="auth-features">
            <div>
              <strong>Inventario</strong>
              <span>Control de productos y stock</span>
            </div>
            <div>
              <strong>Ventas</strong>
              <span>Registro de movimientos</span>
            </div>
            <div>
              <strong>Reportes</strong>
              <span>Resumen operativo</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="logo-circle">IT</div>
          <h2>Iniciar sesión</h2>
          <p>Accede al panel administrativo</p>

          <form onSubmit={login}>
            <label>Correo electrónico</label>
            <input
              type="email"
              value={email}
              placeholder="admin@herramientas.com"
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              placeholder="admin123"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Entrar al sistema</button>
          </form>

          <div className="access-box">
            <b>Credenciales de prueba</b>
            <span>Usuario: admin@herramientas.com</span>
            <span>Contraseña: admin123</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="system-layout">
      <header className="main-header">
        <div className="brand">
          <div className="brand-icon">IT</div>
          <div>
            <h2>Inventra Tools</h2>
            <span>Control de herramientas</span>
          </div>
        </div>

        <nav className="main-menu">
          <button className={page === "inicio" ? "selected" : ""} onClick={() => setPage("inicio")}>
            Inicio
          </button>
          <button className={page === "productos" ? "selected" : ""} onClick={() => setPage("productos")}>
            Productos
          </button>
          <button className={page === "categorias" ? "selected" : ""} onClick={() => setPage("categorias")}>
            Categorías
          </button>
          <button className={page === "clientes" ? "selected" : ""} onClick={() => setPage("clientes")}>
            Clientes
          </button>
          <button className={page === "ventas" ? "selected" : ""} onClick={() => setPage("ventas")}>
            Ventas
          </button>
          <button className={page === "reportes" ? "selected" : ""} onClick={() => setPage("reportes")}>
            Reportes
          </button>
        </nav>

        <button className="exit-btn" onClick={logout}>Salir</button>
      </header>

      <main className="main-container">
        <section className="hero-panel">
          <div>
            <span className="breadcrumb">Panel administrativo</span>
            <h1>
              Gestión inteligente de <br />
              inventario de herramientas
            </h1>
            <p>
              Administra productos, categorías, clientes y ventas desde una interfaz
              rápida, clara y profesional.
            </p>
          </div>

          <div className="hero-card">
            <span>Ventas acumuladas</span>
            <strong>${totalVentas.toFixed(2)}</strong>
            <small>{ventas.length} movimientos registrados</small>
          </div>
        </section>

        <section className="quick-stats">
          <div className="quick-card">
            <span>Productos</span>
            <strong>{productos.length}</strong>
            <small>Herramientas registradas</small>
          </div>

          <div className="quick-card">
            <span>Categorías</span>
            <strong>{categorias.length}</strong>
            <small>Tipos disponibles</small>
          </div>

          <div className="quick-card warning">
            <span>Stock bajo</span>
            <strong>{stockBajo.length}</strong>
            <small>Requieren revisión</small>
          </div>

          <div className="quick-card success">
            <span>Clientes</span>
            <strong>{clientes.length}</strong>
            <small>Compradores registrados</small>
          </div>
        </section>

        {page !== "inicio" && (
          <section className="tools-bar">
            <input
              type="text"
              placeholder="Buscar información..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {(page === "productos" || page === "clientes" || page === "ventas" || page === "categorias") && (
              <button className="add-btn">
                + Nuevo
              </button>
            )}
          </section>
        )}

        {page === "inicio" && (
          <section className="dashboard-grid">
            <div className="panel wide">
              <div className="panel-title">
                <h3>Últimas ventas</h3>
                <button onClick={() => setPage("ventas")}>Ver ventas</button>
              </div>

              <div className="timeline">
                {ventas.map((v) => (
                  <div className="timeline-item" key={v.id}>
                    <div className="dot"></div>
                    <div>
                      <strong>{v.cliente}</strong>
                      <p>{v.producto} — ${v.total.toFixed(2)}</p>
                    </div>
                    <span>{v.fecha}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-title">
                <h3>Stock crítico</h3>
                <button onClick={() => setPage("productos")}>Revisar</button>
              </div>

              <div className="stock-cards">
                {stockBajo.map((p) => (
                  <div className="stock-mini" key={p.id}>
                    <span>{p.nombre}</span>
                    <strong>{p.stock}</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {page === "productos" && (
          <section className="panel">
            <div className="section-title">
              <h2>Productos</h2>
              <p>Listado general de herramientas disponibles.</p>
            </div>

            <div className="product-grid">
              {filteredProductos.map((p) => (
                <article className="product-card" key={p.id}>
                  <div className="product-icon">🛠️</div>
                  <h3>{p.nombre}</h3>
                  <p>{p.categoria}</p>
                  <div className="product-footer">
                    <span>Stock: {p.stock}</span>
                    <strong>${p.precio.toFixed(2)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "categorias" && (
          <section className="panel">
            <div className="section-title">
              <h2>Categorías</h2>
              <p>Clasificación de herramientas por tipo de uso.</p>
            </div>

            <div className="category-list">
              {categorias.map((c) => (
                <div className="category-card" key={c.id}>
                  <div>
                    <h3>{c.nombre}</h3>
                    <p>{c.descripcion}</p>
                  </div>
                  <strong>{c.total} productos</strong>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "clientes" && (
          <section className="panel">
            <div className="section-title">
              <h2>Clientes</h2>
              <p>Información de compradores registrados.</p>
            </div>

            <div className="client-grid">
              {filteredClientes.map((c) => (
                <article className="client-card" key={c.id}>
                  <div className="client-avatar">{c.nombre.charAt(0)}</div>
                  <h3>{c.nombre}</h3>
                  <p>{c.correo}</p>
                  <span>{c.telefono}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "ventas" && (
          <section className="panel">
            <div className="section-title">
              <h2>Ventas</h2>
              <p>Movimientos comerciales registrados.</p>
            </div>

            <div className="sales-list">
              {filteredVentas.map((v) => (
                <div className="sale-row" key={v.id}>
                  <div>
                    <strong>{v.cliente}</strong>
                    <p>{v.producto}</p>
                  </div>
                  <span>{v.fecha}</span>
                  <b>${v.total.toFixed(2)}</b>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "reportes" && (
          <section className="panel">
            <div className="section-title">
              <h2>Reportes</h2>
              <p>Resumen visual del rendimiento del sistema.</p>
            </div>

            <div className="report-layout">
              <div className="report-box">
                <span>Total vendido</span>
                <strong>${totalVentas.toFixed(2)}</strong>
              </div>
              <div className="report-box">
                <span>Ventas registradas</span>
                <strong>{ventas.length}</strong>
              </div>
              <div className="report-box">
                <span>Producto destacado</span>
                <strong>Taladro eléctrico</strong>
              </div>
            </div>

            <div className="fake-chart">
              <div style={{ height: "70%" }}></div>
              <div style={{ height: "45%" }}></div>
              <div style={{ height: "90%" }}></div>
              <div style={{ height: "55%" }}></div>
              <div style={{ height: "75%" }}></div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;