'use client';

import { useGastos } from '../context/GastosContext';
import LoginForm from './LoginForm';
import Navbar from './Navbar';
import PresupuestoMensual from './PresupuestoMensual';
import RegistroGastos from './RegistroGastos';

export default function DashboardApp() {
  const { autenticado, vistaActiva } = useGastos();

  if (!autenticado) {
    return <LoginForm />;
  }

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="contenido-principal">
        {vistaActiva === 'presupuesto' ? <PresupuestoMensual /> : <RegistroGastos />}
      </main>
    </div>
  );
}
