'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay sesión activa
    const tendero = localStorage.getItem('tendero');
    if (tendero) {
      setIsAuthenticated(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 500);
    } else {
      setLoading(false);
    }
  }, [router]);

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('tendero');
    setIsAuthenticated(false);
    setShowAuthModal(false);
  };

  const handleAuthSuccess = (userData: any) => {
    setIsAuthenticated(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 flex items-center justify-center">
        <main className="text-center max-w-2xl px-6">
          <div className="text-6xl mb-6">💧</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Agua Cielo Promociones
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Plataforma integral para tenderos
          </p>
          <div className="inline-block animate-spin text-4xl">⏳</div>
          <p className="text-gray-600 mt-4">Cargando...</p>
        </main>
      </div>
    );
  }

  return (
    <>
      <Navbar
        isAuthenticated={isAuthenticated}
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
        onLogoutClick={handleLogout}
      />

      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          {/* Hero Section */}
          <section className="text-center mb-20">
            <div className="text-8xl mb-8 animate-bounce">💧</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Agua Cielo
            </h1>
            <p className="text-2xl text-gray-600 mb-4">
              Plataforma de Promociones para Tenderos
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Registra tus compras, acumula puntos y disfruta de premios exclusivos.
              Todo automático, todo en tiempo real.
            </p>
            <button
              onClick={handleRegisterClick}
              className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-8 py-4 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-lg"
            >
              Comenzar Ahora →
            </button>
          </section>

          {/* Features Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                OCR Inteligente
              </h3>
              <p className="text-gray-600">
                Sube fotos de facturas y nuestro ChatBot detecta automáticamente
                los productos de la promoción
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Puntos Instantáneos
              </h3>
              <p className="text-gray-600">
                Gana puntos al registrar cada compra. Sin esperas, sin
                complicaciones.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Premios Atractivos
              </h3>
              <p className="text-gray-600">
                Canjea tus puntos por premios exclusivos. Instantáneos o por
                acumulación.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Progreso en Tiempo Real
              </h3>
              <p className="text-gray-600">
                Visualiza tu avance hacia la meta y desbloquea premios por
                acumulación.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Notificaciones Automáticas
              </h3>
              <p className="text-gray-600">
                Email y WhatsApp automáticos para mantenerte informado de tus
                avances.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Fácil de Usar
              </h3>
              <p className="text-gray-600">
                Interfaz intuitiva y simple. Registro en 2 minutos. Listo para
                usar.
              </p>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">¿Listo para comenzar?</h2>
            <p className="text-lg mb-8 opacity-90">
              Únete a miles de tenderos que ya están ganando premios
            </p>
            <button
              onClick={handleRegisterClick}
              className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-lg hover:shadow-lg transition transform hover:scale-105"
            >
              Crear Cuenta Ahora →
            </button>
          </section>
        </div>
      </main>

      {/* How it Works Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            ¿Cómo Funciona?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-bold mb-2">Registra</h3>
              <p className="text-gray-300">
                Crea tu cuenta con código de tendero
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-bold mb-2">Sube Compra</h3>
              <p className="text-gray-300">
                Fotografía y sube tu factura
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-bold mb-2">Gana Puntos</h3>
              <p className="text-gray-300">
                Acumula puntos por cada compra
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="font-bold mb-2">Canjea Premios</h3>
              <p className="text-gray-300">
                Intercambia puntos por premios
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>
            Agua Cielo © 2025 | Plataforma para tenderos. Todos los derechos reservados.
          </p>

        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        mode={authMode}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
