import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const ProfileCard = () => {
  const { user } = useAuth();
  const [showFullQrId, setShowFullQrId] = useState(false);

  if (!user) return null;

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copiado`);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-bold mb-4">Mis datos de acceso</h2>
      
      <div className="space-y-3">
        {/* ID numérico */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
          <div>
            <p className="text-sm text-gray-500">ID numérico</p>
            <p className="font-mono font-medium">{user.id}</p>
          </div>
          <button
            onClick={() => copyToClipboard(user.id, 'ID')}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            Copiar
          </button>
        </div>

        {/* Email (si existe) */}
        {user.email && (
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-mono font-medium">{user.email}</p>
            </div>
            <button
              onClick={() => copyToClipboard(user.email, 'Email')}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Copiar
            </button>
          </div>
        )}

        {/* QR ID (UUID) */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
          <div>
            <p className="text-sm text-gray-500">Código QR personal</p>
            <p className="font-mono text-sm">
              {showFullQrId ? user.qr_id : `${user.qr_id.substring(0, 20)}...`}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFullQrId(!showFullQrId)}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              {showFullQrId ? 'Ocultar' : 'Mostrar'}
            </button>
            <button
              onClick={() => copyToClipboard(user.qr_id, 'Código QR')}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Copiar
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded text-sm">
        <p className="text-blue-800">
          🔑 <strong>Cualquiera de estos tres datos te sirve para iniciar sesión</strong>
        </p>
        <p className="text-blue-600 text-xs mt-1">
          Usa el que más te convenga: número ID, email o código QR
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;