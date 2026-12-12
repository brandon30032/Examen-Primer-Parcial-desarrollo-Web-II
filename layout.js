import './globals.css';
import { GastosProvider } from '../context/GastosContext';

export const metadata = {
  title: 'Administrador de Gastos Personales',
  description: 'Examen Primer Parcial Desarrollo Web II',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <GastosProvider>{children}</GastosProvider>
      </body>
    </html>
  );
}
