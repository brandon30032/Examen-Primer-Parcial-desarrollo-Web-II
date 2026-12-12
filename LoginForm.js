'use client';

import { useState } from 'react';
import { useGastos } from '../context/GastosContext';

export default function LoginForm() {
  const { iniciarSesion, errorLogin } = useGastos();
  const [usuario, setUsuario] = useState('admin');
  const [clave, setClave] = useState('admin123');

  const manejarSubmit = (e) => {
    e.preventDefault();
    iniciarSesion(usuario, clave);
  };

  return (
    <div className="login-container">
      <h2 className="titulo-principal">Mis Gastos Inicio de Sesión</h2>
      <form onSubmit={manejarSubmit} className="login-form">
        <div className="campo-grupo">
          <label htmlFor="usuario">Usuario</label>
          <input
            id="usuario"
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="clave">Clave</label>
          <input
            id="clave"
            type="password"
            placeholder="Clave"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
          />
        </div>

        {errorLogin && <p className="error-texto">{errorLogin}</p>}

        <button type="submit" className="btn-azul">
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}
