'use client';

import React from 'react';
import Link from 'next/link';

const CookiesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Política de Cookies</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Esta política explica cómo utilizamos cookies y tecnologías similares en TalentLink para mejorar tu experiencia.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. ¿Qué son las Cookies?</h2>
            <p className="text-gray-600 mb-4">
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas nuestro sitio web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Tipos de Cookies que Utilizamos</h2>
            <ul className="text-gray-600 mb-4 list-disc list-inside">
              <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico del sitio.</li>
              <li><strong>Cookies de rendimiento:</strong> Nos ayudan a entender cómo usas el sitio para mejorar el rendimiento.</li>
              <li><strong>Cookies de funcionalidad:</strong> Recuerdan tus preferencias y configuraciones.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Control de Cookies</h2>
            <p className="text-gray-600 mb-4">
              Puedes controlar y eliminar cookies a través de la configuración de tu navegador. Sin embargo, desactivar ciertas cookies puede afectar la funcionalidad del sitio.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Cookies de Terceros</h2>
            <p className="text-gray-600 mb-4">
              Podemos utilizar servicios de terceros que establecen sus propias cookies, como Google Analytics para análisis de uso.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Cambios en la Política</h2>
            <p className="text-gray-600 mb-4">
              Actualizaremos esta política cuando sea necesario. Te recomendamos revisarla periódicamente.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Contacto</h2>
            <p className="text-gray-600 mb-4">
              Para preguntas sobre cookies, contáctanos en <Link href="/contact" className="text-purple-600 hover:text-purple-800">nuestra página de contacto</Link>.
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

export default CookiesPage;