import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import QRScanner from '../Attendance/QRScanner';
import CurrentStatus from '../Attendance/CurrentStatus';
import HistoryList from '../Attendance/HistoryList';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('scanner');
  const [refreshHistory, setRefreshHistory] = useState(0);
  const [showQrId, setShowQrId] = useState(false);

  const handleScanSuccess = () => {
    setRefreshHistory(prev => prev + 1);
    toast.success('Registro actualizado');
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copiado al portapapeles`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-800">Control de Acceso</h1>
              <div className="text-sm text-gray-600 mt-1">
                <p>{user?.full_name || 'Usuario'}</p>
                <div className="flex flex-wrap gap-2 mt-1 text-xs">
                  {/* ID */}
                  {user?.id && (
                    <span 
                      className="bg-gray-100 px-2 py-0.5 rounded cursor-pointer hover:bg-gray-200"
                      onClick={() => copyToClipboard(user.id, 'ID')}
                      title="Haz clic para copiar"
                    >
                      🆔 ID: {user.id}
                    </span>
                  )}
                  
                  {/* QR ID */}
                  {user?.qr_id && (
                    <span 
                      className="bg-gray-100 px-2 py-0.5 rounded cursor-pointer hover:bg-gray-200"
                      onClick={() => copyToClipboard(user.qr_id, 'Código QR')}
                      title="Haz clic para copiar"
                    >
                      📱 QR: {showQrId ? user.qr_id : `${user.qr_id.substring(0, 8)}...`}
                      <button 
                        onClick={(e) => { e.stopPropagation(); setShowQrId(!showQrId); }}
                        className="ml-1 text-blue-500 hover:text-blue-700"
                      >
                        {showQrId ? 'ocultar' : 'mostrar'}
                      </button>
                    </span>
                  )}
                  
                  {/* Email */}
                  {user?.email && (
                    <span 
                      className="bg-gray-100 px-2 py-0.5 rounded cursor-pointer hover:bg-gray-200"
                      onClick={() => copyToClipboard(user.email, 'Email')}
                      title="Haz clic para copiar"
                    >
                      ✉️ {user.email}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              Salir
            </button>
          </div>
        </div>
      </nav>

      {/* Info de acceso */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            💡 <strong>Para iniciar sesión puedes usar:</strong>
          </p>
          <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
            <div className="bg-white rounded p-2 text-center">
              <span className="font-mono font-bold">ID</span>
              <p className="text-gray-600 mt-1">Número personal</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <span className="font-mono font-bold">Email</span>
              <p className="text-gray-600 mt-1">Correo electrónico</p>
            </div>
            <div className="bg-white rounded p-2 text-center">
              <span className="font-mono font-bold">Código QR</span>
              <p className="text-gray-600 mt-1">UUID personal</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs y contenido */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex border-b mb-6">
          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'scanner'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📷 Escanear QR
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'status'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📍 Mi Estado
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'history'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📜 Historial
          </button>
        </div>

        <div>
          {activeTab === 'scanner' && (
            <div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-yellow-800 text-sm">
                  📍 Escanea el código QR fijo en la entrada o salida del lugar
                </p>
              </div>
              <QRScanner onScanSuccess={handleScanSuccess} />
            </div>
          )}

          {activeTab === 'status' && <CurrentStatus />}

          {activeTab === 'history' && <HistoryList refreshTrigger={refreshHistory} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;