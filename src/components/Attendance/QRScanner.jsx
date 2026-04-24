import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import api from '../../services/api';
import toast from 'react-hot-toast';

const QRScanner = ({ onScanSuccess }) => {
  const [scanning, setScanning] = useState(true);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      },
      false
    );

    const onSuccess = async (decodedText) => {
      if (!scanning) return;
      setScanning(false);
      
      try {
        const response = await api.post('/attendance/scan/', {
          location_code: decodedText,
          user_agent: navigator.userAgent
        });
        
        const { message, event, time_spent_hours } = response.data;
        
        if (event === 'exit' && time_spent_hours) {
          toast.success(`${message}\nTiempo: ${time_spent_hours} horas`);
        } else {
          toast.success(message);
        }
        
        if (onScanSuccess) {
          onScanSuccess(response.data);
        }
        
        // Reactivar escáner después de 2 segundos
        setTimeout(() => setScanning(true), 2000);
        
      } catch (error) {
        const message = error.response?.data?.error || 'Error al registrar';
        toast.error(message);
        setScanning(true);
      }
    };

    const onError = (error) => {
      console.warn(error);
    };

    scanner.render(onSuccess, onError);
    scannerRef.current = scanner;

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, [scanning, onScanSuccess]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div id="qr-reader" className="w-full"></div>
      {!scanning && (
        <div className="text-center mt-4 text-gray-600">
          Procesando...
        </div>
      )}
    </div>
  );
};

export default QRScanner;