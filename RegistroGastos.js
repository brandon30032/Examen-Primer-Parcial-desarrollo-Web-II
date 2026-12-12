'use client';

import { useState, useEffect } from 'react';
import { useGastos } from '../context/GastosContext';

export default function RegistroGastos() {
  const {
    presupuesto,
    gastos,
    categorias,
    agregarCategoria,
    guardarGasto,
    eliminarGasto,
    gastoEditando,
    seleccionarGastoParaEditar,
    cancelarEdicion,
    alerta80,
    alertaSuperado,
  } = useGastos();

  const [monto, setMonto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('');
  const [fecha, setFecha] = useState('');
  const [nuevaCategoria, setNuevaCategoria] = useState('');

  useEffect(() => {
    if (gastoEditando) {
      setMonto(String(gastoEditando.monto || ''));
      setDescripcion(gastoEditando.descripcion || '');
      setCategoria(gastoEditando.categoria || '');
      setFecha(gastoEditando.fecha || '');
    } else {
      setMonto('');
      setDescripcion('');
      setCategoria('');
      setFecha('');
    }
  }, [gastoEditando]);

  const manejarGuardarGasto = async (e) => {
    e.preventDefault();
    if (!monto || !categoria || !fecha) return;

    // Si el usuario escribió una categoría nueva directamente, registrarla
    agregarCategoria(categoria);

    await guardarGasto({
      monto,
      descripcion,
      categoria,
      fecha,
    });

    setMonto('');
    setDescripcion('');
    setCategoria('');
    setFecha('');
  };

  const manejarAgregarCategoria = (e) => {
    e.preventDefault();
    if (nuevaCategoria.trim()) {
      agregarCategoria(nuevaCategoria);
      setCategoria(nuevaCategoria.trim());
      setNuevaCategoria('');
    }
  };

  return (
    <div className="seccion-box">
      <h2 className="titulo-presupuesto">
        Presupuesto Establecido Lps.{' '}
        {presupuesto.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </h2>

      {alerta80 && (
        <div className="alerta-amarilla" style={{ marginBottom: '15px' }}>
          Ha alcanzado el 80% del presupuesto
        </div>
      )}

      {alertaSuperado && (
        <div className="alerta-roja" style={{ marginBottom: '15px' }}>
          Has superado el límite del presupuesto, debes ajustar gastos
        </div>
      )}

      {/* Personalización de categorías */}
      <form onSubmit={manejarAgregarCategoria} className="categoria-custom-form">
        <input
          type="text"
          placeholder="Nueva categoría personalizada (ej. Ropa)"
          value={nuevaCategoria}
          onChange={(e) => setNuevaCategoria(e.target.value)}
          className="input-gris"
        />
        <button type="submit" className="btn-secundario">
          Agregar Categoría
        </button>
      </form>

      {/* Formulario principal de gastos */}
      <form onSubmit={manejarGuardarGasto} className="gastos-grid-form">
        <input
          type="number"
          step="0.01"
          placeholder="Monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          className="input-gris"
          required
        />

        <input
          type="text"
          placeholder="Descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="input-gris"
          required
        />

        <input
          list="lista-categorias"
          type="text"
          placeholder="Categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="input-gris"
          required
        />
        <datalist id="lista-categorias">
          {categorias.map((cat, index) => (
            <option key={index} value={cat} />
          ))}
        </datalist>

        <input
          type="date"
          placeholder="Fecha"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="input-gris"
          required
        />

        <div className="acciones-form">
          <button type="submit" className="btn-azul">
            {gastoEditando ? 'Actualizar Gasto' : 'Guardar Gasto'}
          </button>
          {gastoEditando && (
            <button type="button" onClick={cancelarEdicion} className="btn-secundario">
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Tabla de gastos */}
      <div className="tabla-contenedor">
        <table className="tabla-gastos">
          <thead>
            <tr>
              <th>Monto</th>
              <th>Descripcion</th>
              <th>Categoria</th>
              <th>Fecha</th>
              <th>Editar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {gastos.length === 0 ? (
              <tr>
                <td colSpan="6" className="celda-vacia">
                  No hay gastos registrados
                </td>
              </tr>
            ) : (
              gastos.map((item, idx) => (
                <tr key={item.id || item._id || idx}>
                  <td>{item.monto}</td>
                  <td>{item.descripcion || '-'}</td>
                  <td>{item.categoria}</td>
                  <td>{item.fecha}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-editar"
                      onClick={() => seleccionarGastoParaEditar(item, idx)}
                    >
                      Editar
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-borrar"
                      onClick={() => eliminarGasto(item, idx)}
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
