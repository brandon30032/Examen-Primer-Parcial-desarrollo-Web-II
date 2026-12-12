'use client';

import { useState } from 'react';
import { useGastos } from '../context/GastosContext';

export default function PresupuestoMensual() {
  const { presupuesto, guardarPresupuesto, alerta80, alertaSuperado, totalGastado } = useGastos();
  const [montoInput, setMontoInput] = useState(presupuesto > 0 ? String(presupuesto) : '');

  const manejarGuardar = (e) => {
    e.preventDefault();
    guardarPresupuesto(montoInput);
  };

  return (
    <div className="seccion-box">
      <h2 className="subtitulo">Establecer Presupuesto Mensual</h2>

      <form onSubmit={manejarGuardar} className="presupuesto-form">
        <input
          type="number"
          step="0.01"
          placeholder="Monto de presupuesto Mensual"
          value={montoInput}
          onChange={(e) => setMontoInput(e.target.value)}
          className="input-gris input-ancho"
          required
        />

        <button type="submit" className="btn-azul">
          Guardar Presupuesto
        </button>
      </form>

      {presupuesto > 0 && (
        <p className="info-presupuesto">
          Presupuesto actual: <strong>Lps. {presupuesto.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong> | Total gastado: <strong>Lps. {totalGastado.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
        </p>
      )}

      {alerta80 && (
        <div className="alerta-amarilla">
          Ha alcanzado el 80% del presupuesto
        </div>
      )}

      {alertaSuperado && (
        <div className="alerta-roja">
          Has superado el límite del presupuesto, debes ajustar gastos
        </div>
      )}
    </div>
  );
}
