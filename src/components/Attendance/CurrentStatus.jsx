import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const CurrentStatus = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const response = await api.get('/attendance/current-session/');
      setStatus(response.data);
    } catch (error) {
      toast.error('Error al obtener estado');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    // Actualizar cada 30 segundos
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="animate-pulse">Cargando estado...</div>
      </div>
    );
  }

  if (!status || status.status === 'no_records') {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-600">Aún no hay registros</p>
        <p className="text-sm text-gray-500 mt-2">Escanea un QR para comenzar</p>
      </div>
    );
  }

  const isInside = status.is_inside;

  return (
    <div className={`bg-white rounded-lg shadow p-6 text-center border-t-4 ${isInside ? 'border-green-500' : 'border-gray-300'}`}>
      <div className="mb-4">
        <div className={`text-5xl mb-2 ${isInside ? 'text-green-600' : 'text-gray-600'}`}>
          {isInside ? '✅' : '⭕'}
        </div>
        <h2 className={`text-xl font-bold ${isInside ? 'text-green-700' : 'text-gray-700'}`}>
          {isInside ? 'DENTRO DEL LUGAR' : 'FUERA DEL LUGAR'}
        </h2>
      </div>

      {isInside && status.time_inside_hours && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">Tiempo dentro</p>
          <p className="text-2xl font-bold text-gray-800">
            {status.time_inside_hours} horas
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Desde: {new Date(status.entry_timestamp).toLocaleTimeString()}
          </p>
        </div>
      )}

      {status.last_event && (
        <div className="mt-4 text-sm text-gray-500">
          <p>Último evento: {status.last_event.type_display}</p>
          <p>{new Date(status.last_event.timestamp).toLocaleString()}</p>
          {status.last_event.location && (
            <p>Ubicación: {status.last_event.location}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CurrentStatus;