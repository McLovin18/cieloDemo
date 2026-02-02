'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { comprasDemo, skusPromocion } from '@/lib/mockData';
import type { Compra } from '@/lib/mockData';

export default function ComprasPage() {
  const router = useRouter();
  const [compras, setCompras] = useState<Compra[]>(comprasDemo);
  const [showForm, setShowForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    monto: '',
    observacion: '',
  });
  const [detectedSkus, setDetectedSkus] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        simulateOCRProcessing();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateOCRProcessing = async () => {
    setIsProcessing(true);
    // Simular procesamiento de OCR/ChatBot
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simular detección de SKUs aleatorios
    const possibleSkus = ['ACI-001', 'ACI-002', 'ACI-003', 'ACI-004', 'ACI-005'];
    const detected = possibleSkus.sort(() => Math.random() - 0.5).slice(0, 3);
    setDetectedSkus(detected);
    setIsProcessing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedImage || !formData.monto || detectedSkus.length === 0) {
      alert('Por favor completa todos los campos');
      return;
    }

    const newCompra: Compra = {
      id: `C${compras.length + 1}`,
      fecha: new Date().toISOString().split('T')[0],
      monto: parseInt(formData.monto),
      skus: detectedSkus,
      imagen: selectedImage,
      estado: 'pendiente',
      puntos: 0,
    };

    setCompras([newCompra, ...compras]);
    setShowForm(false);
    setSelectedImage(null);
    setDetectedSkus([]);
    setFormData({ monto: '', observacion: '' });

    // Simular verificación después de 3 segundos
    setTimeout(() => {
      setCompras((prev) =>
        prev.map((c) =>
          c.id === newCompra.id
            ? {
                ...c,
                estado: 'verificado',
                puntos: c.monto,
              }
            : c
        )
      );
    }, 3000);

    alert('¡Compra registrada! ✓\nSe verificará en breve...');
  };

  return (
    <>
      <Navbar isAuthenticated={true} onLogoutClick={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">📦 Mis Compras</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition"
            >
              {showForm ? '✕ Cerrar' : '➕ Registrar Compra'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                📸 Registrar Nueva Compra
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-4">
                    📸 Foto de Factura/Recibo
                  </label>
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
                    {selectedImage ? (
                      <div className="space-y-4">
                        <img
                          src={selectedImage}
                          alt="Factura"
                          className="max-h-64 mx-auto rounded"
                        />
                        <button
                          type="button"
                          onClick={() => setSelectedImage(null)}
                          className="text-red-600 hover:text-red-700 font-semibold"
                        >
                          Cambiar imagen
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <div className="space-y-2">
                          <div className="text-4xl">📷</div>
                          <p className="text-gray-600">
                            Haz clic para subir la foto de tu factura
                          </p>
                          <p className="text-sm text-gray-500">
                            (PNG, JPG hasta 10MB)
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* OCR Processing */}
                {isProcessing && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <span className="inline-block animate-spin">⏳</span>
                      <p className="text-blue-800">
                        <strong>🤖 ChatBot analizando:</strong> Leyendo SKUs de
                        la factura...
                      </p>
                    </div>
                  </div>
                )}

                {/* Detected SKUs */}
                {detectedSkus.length > 0 && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      ✓ SKUs Detectados (ChatBot)
                    </label>
                    <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-200">
                      {detectedSkus.map((sku) => {
                        const description = skusPromocion.find(
                          (s) => s.startsWith(sku)
                        );
                        return (
                          <div key={sku} className="flex items-center gap-2">
                            <input type="checkbox" checked readOnly />
                            <span className="text-gray-800">
                              <strong>{sku}</strong> -{' '}
                              {description?.split('-')[1].trim()}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      💡 Tip: El sistema automáticamente identificó los
                      productos de promoción
                    </p>
                  </div>
                )}

                {/* Monto */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    💰 Monto de la Compra
                  </label>
                  <input
                    type="number"
                    value={formData.monto}
                    onChange={(e) =>
                      setFormData({ ...formData, monto: e.target.value })
                    }
                    placeholder="150000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>

                {/* Observación */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    📝 Observación (opcional)
                  </label>
                  <textarea
                    value={formData.observacion}
                    onChange={(e) =>
                      setFormData({ ...formData, observacion: e.target.value })
                    }
                    placeholder="Notas adicionales sobre la compra..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-3 px-4 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ✓ Enviar Compra
                </button>
              </form>
            </div>
          )}

          {/* Compras List */}
          <div className="space-y-4">
            {compras.map((compra) => (
              <div
                key={compra.id}
                className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                  compra.estado === 'verificado'
                    ? 'border-green-500'
                    : compra.estado === 'pendiente'
                      ? 'border-yellow-500'
                      : 'border-red-500'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Fecha</p>
                    <p className="text-lg font-bold text-gray-800">
                      {new Date(compra.fecha).toLocaleDateString('es-CO')}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Monto</p>
                    <p className="text-lg font-bold text-gray-800">
                      ${compra.monto.toLocaleString('es-CO')}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">Estado</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-bold mt-1 ${
                        compra.estado === 'verificado'
                          ? 'bg-green-100 text-green-800'
                          : compra.estado === 'pendiente'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {compra.estado === 'verificado'
                        ? '✓ Verificado'
                        : compra.estado === 'pendiente'
                          ? '⏳ Pendiente'
                          : '✗ Rechazado'}
                    </span>
                  </div>

                  <div className="md:col-span-3">
                    <p className="text-sm text-gray-600 mb-2">SKUs Detectados</p>
                    <div className="flex flex-wrap gap-2">
                      {compra.skus.map((sku) => (
                        <span
                          key={sku}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {sku}
                        </span>
                      ))}
                    </div>
                  </div>

                  {compra.puntos > 0 && (
                    <div className="md:col-span-3 p-3 bg-blue-50 rounded">
                      <p className="text-sm text-blue-800">
                        <strong>💰 Puntos ganados:</strong> {compra.puntos} pts
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
