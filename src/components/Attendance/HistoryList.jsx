import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const HistoryList = ({ refreshTrigger }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [limit] = useState(20);
  const [offset, setOffset] = useState(0);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/attendance/history/?limit=${limit}&offset=${offset}`);
      setRecords(response.data.records);
      setTotal(response.data.total);
    } catch (error) {
      toast.error('Error al cargar historial');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [offset, refreshTrigger]);

  const loadMore = () => {
    if (offset + limit < total) {
      setOffset(offset + limit);
    }
  };

  const loadPrevious = () => {
    if (offset - limit >= 0) {
      setOffset(offset - limit);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 border-b">
        <h2 className="text-lg font-bold">Historial de Asistencias</h2>
        <p className="text-sm text-gray-600">Total: {total} registros</p>
      </div>

      {loading ? (
        <div className="p-8 text-center">Cargando...</div>
      ) : records.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          No hay registros aún
        </div>
      ) : (
        <>
          <div className="divide-y">
            {records.map((record) => (
              <div key={record.id} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      record.event_type === 'entry' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {record.event_type_display}
                    </span>
                    {record.location_code && (
                      <span className="ml-2 text-xs text-gray-500">
                        📍 {record.location_code}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatDate(record.timestamp)}
                  </span>
                </div>
                {record.session_duration_hours && (
                  <div className="mt-2 text-sm text-gray-600">
                    ⏱️ Duración: {record.session_duration_hours} horas
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Paginación */}
          <div className="p-4 border-t flex justify-between">
            <button
              onClick={loadPrevious}
              disabled={offset === 0}
              className="px-4 py-2 text-sm bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-gray-200"
            >
              Anterior
            </button>
            <span className="text-sm text-gray-600">
              Mostrando {offset + 1} - {Math.min(offset + limit, total)} de {total}
            </span>
            <button
              onClick={loadMore}
              disabled={offset + limit >= total}
              className="px-4 py-2 text-sm bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-gray-200"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryList;