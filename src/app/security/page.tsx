'use client';

import React from 'react';
import Link from 'next/link';

const SecurityPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Seguridad</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              La seguridad de tu información es nuestra prioridad. Implementamos medidas robustas para proteger tus datos y tu experiencia en TalentLink.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Encriptación de Datos</h2>
            <p className="text-gray-600 mb-4">
              Utilizamos encriptación SSL/TLS para proteger la transmisión de datos entre tu dispositivo y nuestros servidores.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Autenticación Segura</h2>
            <p className="text-gray-600 mb-4">
              Implementamos autenticación de dos factores y políticas de contraseñas seguras para proteger tus cuentas.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Protección de Datos</h2>
            <p className="text-gray-600 mb-4">
              Almacenamos tus datos en servidores seguros con controles de acceso restringidos y monitoreo continuo.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Monitoreo y Detección</h2>
            <p className="text-gray-600 mb-4">
              Utilizamos sistemas de monitoreo avanzados para detectar y responder a posibles amenazas de seguridad.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Actualizaciones de Seguridad</h2>
            <p className="text-gray-600 mb-4">
              Mantenemos nuestros sistemas actualizados con los últimos parches de seguridad y mejores prácticas.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Reporte de Vulnerabilidades</h2>
            <p className="text-gray-600 mb-4">
              Si encuentras una vulnerabilidad de seguridad, por favor repórtala de inmediato a nuestro equipo.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Contacto</h2>
            <p className="text-gray-600 mb-4">
              Para preguntas sobre seguridad, contáctanos en <Link href="/contact" className="text-purple-600 hover:text-purple-800">nuestra página de contacto</Link>.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link href="/" className="text-purple-600 hover:text-purple-800 font-medium">
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;