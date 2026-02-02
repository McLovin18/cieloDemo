'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import StatCard from '@/components/StatCard';
import ProgressBar from '@/components/ProgressBar';
import {
  tenderoDemo,
  comprasDemo,
  premiosGanados,
  premiosDisponibles,
} from '@/lib/mockData';

export default function DashboardPage() {
  const router = useRouter();
  const [tendero, setTendero] = useState(tenderoDemo);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar autenticación
    const userData = localStorage.getItem('tendero');
    if (!userData) {
      router.push('/');
      return;
    }

    // Simular carga de datos
    setTimeout(() => setLoading(false), 500);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('tendero');
    router.push('/');
  };

  const comprasVerificadas = comprasDemo.filter(
    (c) => c.estado === 'verificado'
  ).length;
  const montoTotal = comprasDemo
    .filter((c) => c.estado === 'verificado')
    .reduce((sum, c) => sum + c.monto, 0);
  const porcentajeMeta = (tendero.comprasActuales / tendero.metaMensual) * 100;

  return (
    <>
      <Navbar isAuthenticated={true} onLogoutClick={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800">
              ¡Hola, {tendero.nombre}! 👋
            </h1>
            <p className="text-gray-600 mt-2">
              Código de Tendero: <strong>{tendero.codigo}</strong>
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin">
                <span className="text-4xl">⏳</span>
              </div>
              <p className="mt-4 text-gray-600">Cargando datos...</p>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  icon="💰"
                  title="Puntos Totales"
                  value={tendero.puntos}
                  subtitle="Acumulados este mes"
                  color="blue"
                />
                <StatCard
                  icon="📦"
                  title="Compras Verificadas"
                  value={comprasVerificadas}
                  subtitle={`$${montoTotal.toLocaleString('es-CO')}`}
                  color="green"
                />
                <StatCard
                  icon="🏆"
                  title="Premios Ganados"
                  value={premiosGanados.length}
                  subtitle={`${premiosGanados.filter((p) => !p.usado).length} disponible`}
                  color="purple"
                />
                <StatCard
                  icon="🎯"
                  title="Meta Mensual"
                  value={`${porcentajeMeta.toFixed(0)}%`}
                  subtitle="Avance de compras"
                  color="orange"
                />
              </div>

              {/* Progress Section */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  📊 Avance de Meta
                </h2>
                <ProgressBar
                  actual={tendero.comprasActuales}
                  meta={tendero.metaMensual}
                  label="Compras acumuladas vs Meta"
                />
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Te faltan{' '}
                    <strong>
                      ${(tendero.metaMensual - tendero.comprasActuales).toLocaleString('es-CO')}
                    </strong>{' '}
                    para alcanzar tu meta y desbloquear premios adicionales.
                  </p>
                </div>
              </div>

              {/* Two Column Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Últimas Compras */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    📝 Últimas Compras
                  </h2>
                  <div className="space-y-4">
                    {comprasDemo.slice(0, 3).map((compra) => (
                      <div
                        key={compra.id}
                        className={`p-4 rounded-lg border-2 ${
                          compra.estado === 'verificado'
                            ? 'border-green-200 bg-green-50'
                            : compra.estado === 'pendiente'
                              ? 'border-yellow-200 bg-yellow-50'
                              : 'border-red-200 bg-red-50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-gray-800">
                              ${compra.monto.toLocaleString('es-CO')}
                            </p>
                            <p className="text-sm text-gray-600">{compra.fecha}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {compra.skus.join(', ')}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-bold ${
                              compra.estado === 'verificado'
                                ? 'bg-green-200 text-green-800'
                                : compra.estado === 'pendiente'
                                  ? 'bg-yellow-200 text-yellow-800'
                                  : 'bg-red-200 text-red-800'
                            }`}
                          >
                            {compra.estado === 'verificado'
                              ? '✓'
                              : compra.estado === 'pendiente'
                                ? '⏳'
                                : '✗'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Premios Disponibles */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    🎁 Premios Disponibles
                  </h2>
                  <div className="space-y-3">
                    {premiosDisponibles.map((premio) => {
                      const puedeReclamar =
                        tendero.puntos >= premio.puntos;
                      return (
                        <div
                          key={premio.id}
                          className={`p-4 rounded-lg border-2 flex justify-between items-center ${
                            puedeReclamar
                              ? 'border-blue-200 bg-blue-50'
                              : 'border-gray-200 bg-gray-50 opacity-60'
                          }`}
                        >
                          <div>
                            <p className="font-semibold text-gray-800">
                              {premio.nombre}
                            </p>
                            <p className="text-sm text-gray-600">
                              {premio.puntos} puntos
                            </p>
                          </div>
                          <button
                            disabled={!puedeReclamar}
                            className={`px-4 py-2 rounded-lg font-bold transition ${
                              puedeReclamar
                                ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            Reclamar
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}
