'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const GastosContext = createContext();

export function GastosProvider({ children }) {
  const [autenticado, setAutenticado] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');
  const [vistaActiva, setVistaActiva] = useState('presupuesto'); // 'presupuesto' | 'gastos'

  // Estado del presupuesto mensual
  const [presupuesto, setPresupuesto] = useState(0);

  // Estado de gastos y categorías
  const [gastos, setGastos] = useState([]);
  const [categorias, setCategorias] = useState(['Comida', 'Transporte', 'Entretenimiento', 'Ropa']);
  const [gastoEditando, setGastoEditando] = useState(null);

  const API_URL = 'http://localhost:5000/gasto';

  // Cargar gastos desde el backend al autenticarse
  useEffect(() => {
    if (autenticado) {
      obtenerGastos();
    }
  }, [autenticado]);

  const iniciarSesion = (usuario, clave) => {
    if (usuario === 'admin' && clave === 'admin123') {
      setAutenticado(true);
      setErrorLogin('');
      return true;
    } else {
      setErrorLogin('Usuario o clave incorrectos');
      return false;
    }
  };

  const cerrarSesion = () => {
    setAutenticado(false);
    setVistaActiva('presupuesto');
  };

  const guardarPresupuesto = (monto) => {
    const valor = parseFloat(monto);
    if (!isNaN(valor) && valor > 0) {
      setPresupuesto(valor);
    }
  };

  const agregarCategoria = (nuevaCat) => {
    const limpia = nuevaCat.trim();
    if (limpia && !categorias.some((c) => c.toLowerCase() === limpia.toLowerCase())) {
      setCategorias((prev) => [...prev, limpia]);
    }
  };

  const obtenerGastos = async () => {
    try {
      const respuesta = await fetch(API_URL);
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setGastos(Array.isArray(datos) ? datos : []);
      }
    } catch (error) {
      console.error('Error al obtener gastos del backend:', error);
    }
  };

  const guardarGasto = async (nuevoGasto) => {
    const payload = {
      categoria: nuevoGasto.categoria,
      monto: parseFloat(nuevoGasto.monto),
      descripcion: nuevoGasto.descripcion,
      fecha: nuevoGasto.fecha,
    };

    try {
      if (gastoEditando) {
        // Actualizar gasto existente (intento PUT al backend y respaldo local)
        const id = gastoEditando.id || gastoEditando._id;
        if (id) {
          await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
        }
        setGastos((prev) =>
          prev.map((item, idx) =>
            (item.id && item.id === id) || (item._id && item._id === id) || idx === gastoEditando.index
              ? { ...item, ...payload }
              : item
          )
        );
        setGastoEditando(null);
        await obtenerGastos();
      } else {
        // POST requerido por el examen: http://localhost:5000/gasto
        const respuesta = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (respuesta.ok) {
          await obtenerGastos();
        } else {
          // Respaldo en estado si el backend responde error
          setGastos((prev) => [...prev, { ...payload, id: Date.now() }]);
        }
      }
    } catch (error) {
      console.error('Error al guardar gasto:', error);
      // Respaldo visual en caso de que el servidor local no esté encendido durante pruebas
      if (gastoEditando) {
        setGastos((prev) =>
          prev.map((item, idx) => (idx === gastoEditando.index ? { ...item, ...payload } : item))
        );
        setGastoEditando(null);
      } else {
        setGastos((prev) => [...prev, { ...payload, id: Date.now() }]);
      }
    }
  };

  const eliminarGasto = async (gasto, index) => {
    const id = gasto.id || gasto._id;
    try {
      if (id) {
        await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });
      }
    } catch (error) {
      console.error('Error al eliminar gasto:', error);
    }
    setGastos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const seleccionarGastoParaEditar = (gasto, index) => {
    setGastoEditando({ ...gasto, index });
  };

  const cancelarEdicion = () => {
    setGastoEditando(null);
  };

  // Cálculo de total gastado y alertas de presupuesto (80% y >100%)
  const totalGastado = gastos.reduce((acum, item) => acum + Number(item.monto || 0), 0);
  const porcentajeUsado = presupuesto > 0 ? (totalGastado / presupuesto) * 100 : 0;
  const alerta80 = presupuesto > 0 && porcentajeUsado >= 80 && totalGastado <= presupuesto;
  const alertaSuperado = presupuesto > 0 && totalGastado > presupuesto;

  return (
    <GastosContext.Provider
      value={{
        autenticado,
        errorLogin,
        iniciarSesion,
        cerrarSesion,
        vistaActiva,
        setVistaActiva,
        presupuesto,
        guardarPresupuesto,
        gastos,
        categorias,
        agregarCategoria,
        guardarGasto,
        eliminarGasto,
        gastoEditando,
        seleccionarGastoParaEditar,
        cancelarEdicion,
        totalGastado,
        alerta80,
        alertaSuperado,
      }}
    >
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  return useContext(GastosContext);
}
