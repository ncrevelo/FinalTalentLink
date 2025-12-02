'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Globe, Lightbulb, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-purple-600">TalentLink</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/for-talents" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Para Artistas</Link>
              <Link href="/for-representatives" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Para Representantes</Link>
              <Link href="/about" className="text-purple-600 font-semibold text-sm">Acerca de</Link>
              <Link href="/contact" className="text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">Contacto</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <button className="px-5 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors">Ingresar</button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Creemos en el poder de las <br />
            <span className="text-purple-600">conexiones creativas</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Nuestra misión es democratizar el acceso a oportunidades en la industria del entretenimiento, eliminando barreras y conectando el talento con quienes lo buscan.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-purple-100 rounded-full -z-10" />
            <img 
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Reunión de equipo" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Nuestra Historia</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              TalentLink nació en 2024 con una idea simple: el talento está en todas partes, pero las oportunidades no. Observamos cómo muchos artistas talentosos luchaban por ser vistos, mientras que directores y agencias perdían horas buscando el perfil adecuado.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Decidimos construir un puente digital. Una plataforma que no solo sirviera como un directorio, sino como un ecosistema vivo donde la tecnología facilitara el arte, no lo reemplazara. Hoy, somos la comunidad de casting de más rápido crecimiento en la región.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-slate-400">Los pilares que sostienen cada decisión que tomamos.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pasión</h3>
              <p className="text-slate-400 text-sm">Amamos el arte y respetamos profundamente el proceso creativo.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Inclusión</h3>
              <p className="text-slate-400 text-sm">El talento no tiene género, raza ni fronteras. Celebramos la diversidad.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Innovación</h3>
              <p className="text-slate-400 text-sm">Usamos la tecnología para resolver problemas reales de la industria.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Comunidad</h3>
              <p className="text-slate-400 text-sm">Crecemos juntos. El éxito de uno es inspiración para todos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2025 TalentLink. Hecho con ❤️ para la comunidad artística.</p>
        </div>
      </footer>
    </div>
  );
}
