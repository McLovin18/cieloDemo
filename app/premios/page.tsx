'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { premiosGanados, premiosDisponibles, tenderoDemo } from '@/lib/mockData';
import type { Premio } from '@/lib/mockData';

export default function PremiosPage() {
  const router = useRouter();
  const [misPremios, setMisPremios] = useState<Premio[]>(premiosGanados);
  const [claimedPremios, setClaimedPremios] = useState<string[]>([]);

  useEffect(() => {
    // Verificar autenticación
    const userData = localStorage.getItem('tendero');
    if (!userData) {
      router.push('/');
      return;
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('tendero');
    router.push('/');
  };

  const handleClaimPremio = (premioId: string) => {
    const premio = premiosDisponibles.find((p) => p.id === premioId);
    if (!premio || tenderoDemo.puntos < premio.puntos) {
      alert('No tienes suficientes puntos');
      return;
    }

    const newPremio: Premio = {
      id: `G${misPremios.length + 1}`,
      nombre: premio.nombre,
      puntos: premio.puntos,
      tipo: premio.tipo as 'instantaneo' | 'acumulado',
      usado: false,
      fechaGanado: new Date().toISOString().split('T')[0],
    };

    setMisPremios([...misPremios, newPremio]);
    setClaimedPremios([...claimedPremios, premioId]);
    alert(`¡Felicidades! 🎉\nGanaste: ${premio.nombre}\n\nRecibirás detalles de entrega en tu email y WhatsApp`);
  };

  const handleUsePremio = (premioId: string) => {
    setMisPremios(
      misPremios.map((p) =>
        p.id === premioId ? { ...p, usado: true } : p
      )
    );
    alert('¡Premio canjeado! ✓\nEn breve nos pondremos en contacto para los detalles de entrega.');
  };

  return (
    <>
      <Navbar isAuthenticated={true} onLogoutClick={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">🎁 Centro de Premios</h1>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
              <p className="text-sm opacity-90">Puntos Disponibles</p>
              <p className="text-3xl font-bold">{tenderoDemo.puntos}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
              <p className="text-sm opacity-90">Premios Ganados</p>
              <p className="text-3xl font-bold">{misPremios.length}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
              <p className="text-sm opacity-90">Premios Disponibles</p>
              <p className="text-3xl font-bold">
                {premiosDisponibles.length - claimedPremios.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Mis Premios */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  🏆 Mis Premios Ganados
                </h2>

                {misPremios.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">
                      Aún no has ganado premios
                    </p>
                    <p className="text-sm text-gray-500">
                      ¡Regístrate más compras para ganar!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {misPremios.map((premio) => (
                      <div
                        key={premio.id}
                        className={`p-6 rounded-lg border-2 ${
                          premio.usado
                            ? 'border-gray-300 bg-gray-50 opacity-60'
                            : 'border-green-300 bg-green-50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <p className="text-xl font-bold text-gray-800">
                                {premio.nombre}
                              </p>
                              {premio.tipo === 'instantaneo' && (
                                <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
                                  Instantáneo
                                </span>
                              )}
                              {premio.tipo === 'acumulado' && (
                                <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                                  Acumulado
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              Ganado el {new Date(premio.fechaGanado).toLocaleDateString('es-CO')}
                            </p>
                            <p className="text-sm text-gray-600 mt-2">
                              Valor: <strong>{premio.puntos} puntos</strong>
                            </p>
                          </div>
                          <button
                            onClick={() => handleUsePremio(premio.id)}
                            disabled={premio.usado}
                            className={`px-4 py-2 rounded-lg font-bold transition ${
                              premio.usado
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                          >
                            {premio.usado ? '✓ Canjeado' : 'Canjear'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Premios Disponibles */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  🎯 Catálogo de Premios
                </h2>

                <div className="space-y-4">
                  {premiosDisponibles.map((premio) => {
                    const puedeReclamar =
                      tenderoDemo.puntos >= premio.puntos &&
                      !claimedPremios.includes(premio.id);

                    return (
                      <div
                        key={premio.id}
                        className={`p-4 rounded-lg border-2 ${
                          puedeReclamar
                            ? 'border-blue-300 bg-blue-50'
                            : 'border-gray-200 bg-gray-50 opacity-60'
                        }`}
                      >
                        <p className="font-bold text-gray-800 text-sm">
                          {premio.nombre}
                        </p>
                        <p className="text-xs text-gray-600 mt-2">
                          {premio.puntos} puntos
                        </p>
                        <button
                          onClick={() => handleClaimPremio(premio.id)}
                          disabled={!puedeReclamar}
                          className={`w-full mt-3 py-2 rounded font-bold text-sm transition ${
                            puedeReclamar
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {claimedPremios.includes(premio.id)
                            ? '✓ Reclamado'
                            : puedeReclamar
                              ? 'Reclamar'
                              : 'Sin puntos'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Info */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-800 leading-relaxed">
                    <strong>💡 Recuerda:</strong> Los premios se envían en 24-48 horas. Recibirás notificaciones por email y WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
