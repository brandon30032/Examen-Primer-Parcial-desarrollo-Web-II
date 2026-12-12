'use client';

import { useGastos } from '../context/GastosContext';

export default function Navbar() {
  const { vistaActiva, setVistaActiva, cerrarSesion } = useGastos();

  return (
    <nav className="navbar">
      <div className="navbar-titulo">Administrador de Gastos Personales</div>
      <div className="navbar-botones">
        <button
          type="button"
          className={vistaActiva === 'presupuesto' ? 'nav-btn activo' : 'nav-btn'}
          onClick={() => setVistaActiva('presupuesto')}
        >
          Presupuesto Mensual
        </button>
        <button
          type="button"
          className={vistaActiva === 'gastos' ? 'nav-btn activo' : 'nav-btn'}
          onClick={() => setVistaActiva('gastos')}
        >
          Registro de Gastos
        </button>
        <button type="button" className="nav-btn salir" onClick={cerrarSesion}>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}
