'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, Video, Star, Award, ChevronRight, CheckCircle } from 'lucide-react';

export default function ForTalentsPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f4e8ff_40%,_#ede2ff_70%,_#fbf7ff_100%)] text-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl z-50 border-b border-white/40 shadow-lg shadow-purple-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-purple-600">TalentLink</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/for-talents" className="text-purple-600 font-semibold text-sm">Para Artistas</Link>
              <Link href="/for-representatives" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Para Representantes</Link>
              <Link href="/about" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Acerca de</Link>
              <Link href="/contact" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Contacto</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <button className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-purple-700 bg-white/70 border border-purple-100 rounded-xl hover:bg-purple-50 transition-colors shadow-sm">Iniciar sesión</button>
              </Link>
              <Link href="/auth/login">
                <button className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-purple-500 to-fuchsia-500 rounded-xl shadow-lg shadow-purple-400/50 hover:shadow-purple-500/70 transition-all">Registrarse</button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/50 text-purple-700 text-sm font-medium mb-6 border border-purple-200">
            <Star className="w-4 h-4 fill-purple-700" />
            <span>La plataforma #1 para talento creativo</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight">
            Tu talento merece <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-fuchsia-500">el mejor escenario</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Construye tu portafolio profesional, conecta con directores de casting y lleva tu carrera artística al siguiente nivel con herramientas diseñadas para ti.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/auth/login">
              <button className="px-8 py-4 text-lg font-semibold text-white bg-purple-600 rounded-2xl shadow-xl shadow-purple-500/30 hover:bg-purple-700 transition-all flex items-center justify-center gap-2">
                Crear mi perfil gratis
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-fuchsia-300/20 rounded-full blur-3xl translate-x-1/2" />
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-purple-100/50 border border-purple-50 hover:scale-105 transition-transform duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <Camera className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Portafolio Multimedia</h3>
              <p className="text-gray-600">Sube tus mejores fotos, reels y demos de voz. Muestra tu versatilidad en alta calidad.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-purple-100/50 border border-purple-50 hover:scale-105 transition-transform duration-300">
              <div className="w-14 h-14 bg-fuchsia-100 rounded-2xl flex items-center justify-center mb-6">
                <Video className="w-7 h-7 text-fuchsia-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Audiciones Virtuales</h3>
              <p className="text-gray-600">Participa en castings desde casa. Envía selftapes y realiza entrevistas por videollamada.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-purple-100/50 border border-purple-50 hover:scale-105 transition-transform duration-300">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Validación Profesional</h3>
              <p className="text-gray-600">Recibe reseñas de directores y colegas. Construye una reputación sólida en la industria.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">Todo lo que necesitas para brillar</h2>
            <div className="space-y-4">
              {[
                'Perfil público optimizado para SEO',
                'Notificaciones de castings en tiempo real',
                'Herramientas de gestión de agenda',
                'Acceso a una red global de representantes',
                'Recursos educativos y consejos de expertos'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <Link href="/auth/login">
              <button className="mt-4 px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                Comenzar ahora
              </button>
            </Link>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20 border-4 border-white">
              <img 
                src="https://images.pexels.com/photos/2882552/pexels-photo-2882552.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Actor en set" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-purple-200 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f021c] text-white py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-purple-400 mb-4">TalentLink</h2>
          <p className="text-gray-400 mb-8">Impulsando carreras creativas desde 2025.</p>
          <div className="flex justify-center gap-6 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-white">Privacidad</Link>
            <Link href="/terms" className="hover:text-white">Términos</Link>
            <Link href="/contact" className="hover:text-white">Contacto</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
