import React from 'react';
import { useToggle } from './hooks/useToggle';

const StatusToggle: React.FC = () => {
  // Usamos el custom hook
  const [isOnline, toggleStatus] = useToggle(false);

  return (
    <div className="flex flex-col items-center justify-center p-6 mt-4">
      <h3 className="text-lg font-semibold text-white mb-4">Ejercicio 4: Custom Hook</h3>
      
      <button
        onClick={toggleStatus}
        className={`px-6 py-2 rounded-md font-bold text-white transition-colors duration-300 ${
          isOnline ? 'bg-green-500' : 'bg-red-500'
        }`}
      >
        {isOnline ? 'En Línea' : 'Desconectado'}
      </button>

      <p className="mt-2 text-gray-400 text-sm">
        {isOnline ? 'El usuario está activo' : 'El usuario no está disponible'}
      </p>
    </div>
  );
};

export default StatusToggle;