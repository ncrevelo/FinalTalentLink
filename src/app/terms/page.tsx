'use client';

import React from 'react';
import Link from 'next/link';

const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Términos de Servicio</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Bienvenido a TalentLink. Al acceder y utilizar nuestros servicios, aceptas cumplir con los siguientes términos y condiciones.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Aceptación de los Términos</h2>
            <p className="text-gray-600 mb-4">
              Al registrarte en TalentLink, aceptas estos términos de servicio. Si no estás de acuerdo, por favor no utilices nuestros servicios.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Descripción del Servicio</h2>
            <p className="text-gray-600 mb-4">
              TalentLink es una plataforma que conecta artistas emergentes con representantes y empresas en la industria creativa.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Responsabilidades del Usuario</h2>
            <p className="text-gray-600 mb-4">
              Los usuarios deben proporcionar información veraz y mantener la confidencialidad de sus credenciales de acceso.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Propiedad Intelectual</h2>
            <p className="text-gray-600 mb-4">
              Todo el contenido de la plataforma está protegido por derechos de autor y propiedad intelectual.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Limitación de Responsabilidad</h2>
            <p className="text-gray-600 mb-4">
              TalentLink no se hace responsable por daños indirectos o consecuentes derivados del uso de la plataforma.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Modificaciones</h2>
            <p className="text-gray-600 mb-4">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán notificados a través de la plataforma.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Contacto</h2>
            <p className="text-gray-600 mb-4">
              Para preguntas sobre estos términos, contáctanos en <Link href="/contact" className="text-purple-600 hover:text-purple-800">nuestra página de contacto</Link>.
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

export default TermsPage;