'use client';

import React from 'react';
import Link from 'next/link';

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Política de Privacidad</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              En TalentLink, valoramos tu privacidad y nos comprometemos a proteger tu información personal. Esta política explica cómo recopilamos, usamos y protegemos tus datos.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Información que Recopilamos</h2>
            <p className="text-gray-600 mb-4">
              Recopilamos información que nos proporcionas directamente, como nombre, email, y datos de perfil profesional.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Uso de la Información</h2>
            <p className="text-gray-600 mb-4">
              Utilizamos tu información para proporcionar nuestros servicios, mejorar la plataforma y comunicarnos contigo.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Compartir Información</h2>
            <p className="text-gray-600 mb-4">
              No vendemos tu información personal. Solo la compartimos cuando es necesario para proporcionar el servicio o cuando lo requiere la ley.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Seguridad de los Datos</h2>
            <p className="text-gray-600 mb-4">
              Implementamos medidas de seguridad para proteger tu información contra acceso no autorizado.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Tus Derechos</h2>
            <p className="text-gray-600 mb-4">
              Tienes derecho a acceder, corregir o eliminar tu información personal. Contáctanos para ejercer estos derechos.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Cambios en la Política</h2>
            <p className="text-gray-600 mb-4">
              Podemos actualizar esta política. Te notificaremos de cambios significativos.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Contacto</h2>
            <p className="text-gray-600 mb-4">
              Para preguntas sobre privacidad, contáctanos en <Link href="/contact" className="text-purple-600 hover:text-purple-800">nuestra página de contacto</Link>.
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

export default PrivacyPage;