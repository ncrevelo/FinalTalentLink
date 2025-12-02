'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Users, Zap, Shield, ChevronRight, BarChart } from 'lucide-react';

export default function ForRepresentativesPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_#f8fafc_0%,_#eef2ff_50%,_#e0e7ff_100%)] text-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-indigo-600">TalentLink</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/for-talents" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm font-medium">Para Artistas</Link>
              <Link href="/for-representatives" className="text-indigo-600 font-semibold text-sm">Para Representantes</Link>
              <Link href="/about" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm font-medium">Acerca de</Link>
              <Link href="/contact" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm font-medium">Contacto</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <button className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition-colors">Iniciar sesión</button>
              </Link>
              <Link href="/auth/login">
                <button className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all">Registrarse</button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide mb-6">
              Para Agencias y Directores
            </div>
            <h1 className="text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Encuentra el talento perfecto <br />
              <span className="text-indigo-600">en tiempo récord</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Optimiza tus procesos de casting con nuestra plataforma inteligente. Filtros avanzados, gestión de audiciones y acceso a una base de datos verificada de artistas profesionales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/login">
                <button className="px-8 py-4 text-base font-semibold text-white bg-indigo-600 rounded-xl shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                  Empezar a buscar
                  <ChevronRight className="w-5 h-5" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 text-base font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
                  Agendar demo
                </button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-purple-500 rounded-3xl rotate-3 opacity-20 blur-lg transform scale-105" />
            <img 
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Equipo de casting trabajando" 
              className="relative rounded-3xl shadow-2xl border border-white/50 w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">5k+</div>
            <div className="text-sm text-slate-500 font-medium">Artistas Verificados</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">98%</div>
            <div className="text-sm text-slate-500 font-medium">Tasa de Éxito</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">48h</div>
            <div className="text-sm text-slate-500 font-medium">Tiempo Promedio de Contratación</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">200+</div>
            <div className="text-sm text-slate-500 font-medium">Agencias Confían en Nosotros</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Herramientas diseñadas para la eficiencia</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Deja atrás las hojas de cálculo y los correos interminables. Centraliza todo tu flujo de trabajo en un solo lugar.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Búsqueda Inteligente</h3>
              <p className="text-slate-600">Filtra por características físicas específicas, habilidades, idiomas y ubicación con precisión milimétrica.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Perfiles Verificados</h3>
              <p className="text-slate-600">Todos los perfiles pasan por un proceso de validación para asegurar que la información y el material sean reales.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Gestión de Castings</h3>
              <p className="text-slate-600">Organiza audiciones, envía invitaciones masivas y gestiona el estado de cada candidato en tiempo real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-indigo-900 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para transformar tu proceso de casting?</h2>
          <p className="text-indigo-200 mb-10 text-lg">Únete a las agencias líderes que ya están usando TalentLink.</p>
          <Link href="/auth/login">
            <button className="px-10 py-4 bg-white text-indigo-900 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg">
              Crear cuenta de empresa
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white font-bold text-xl">TalentLink</div>
          <div className="flex gap-8 text-sm">
            <Link href="/about" className="hover:text-white transition-colors">Nosotros</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Soporte</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacidad</Link>
          </div>
          <div className="text-sm">© 2025 TalentLink Inc.</div>
        </div>
      </footer>
    </div>
  );
}
