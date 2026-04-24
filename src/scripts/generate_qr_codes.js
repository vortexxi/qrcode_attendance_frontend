// src/scripts/generate_qr_codes.js (versión ES Module)
import qrcode from 'qrcode';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Códigos de ubicación para cada punto de control
const locations = [
  { code: 'main_access', name: 'Main access' },
//   { code: 'entrada_secundaria', name: 'Entrada Secundaria' },
//   { code: 'salida_principal', name: 'Salida Principal' },
//   { code: 'salida_emergencia', name: 'Salida de Emergencia' },
//   { code: 'oficina_301', name: 'Oficina 301' },
//   { code: 'taller_mecanico', name: 'Taller Mecánico' },
//   { code: 'almacen_norte', name: 'Almacén Norte' },
//   { code: 'comedor', name: 'Comedor' },
];

// Directorio de salida (public/qr_codes)
const outputDir = path.join(__dirname, '../../public/qr_codes');

// Crear directorio si no existe
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function generateQRCodes() {
  console.log('Generando códigos QR para la pared...\n');
  
  for (const location of locations) {
    try {
      // El código QR contendrá SOLO el código de ubicación
      const qrData = location.code;
      const fileName = `${location.code}.png`;
      const filePath = path.join(outputDir, fileName);
      
      await qrcode.toFile(filePath, qrData, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      console.log(`Generado: ${fileName} - ${location.name}`);
    } catch (error) {
      console.error(`Error generando QR para ${location.code}:`, error);
    }
  }
  
  console.log(`\n📁 QR generados en: ${outputDir}`);
  console.log('📋 Códigos disponibles para pegar en la pared:\n');
  locations.forEach(loc => {
    console.log(`   ${loc.code} → ${loc.name}`);
  });
}

generateQRCodes();