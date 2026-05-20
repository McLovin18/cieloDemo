'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NavbarProps {
  isAuthenticated?: boolean;
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  onLogoutClick?: () => void;
}

export default function Navbar({
  isAuthenticated = false,
  onLoginClick,
  onRegisterClick,
  onLogoutClick,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center h-16 overflow-hidden"
          >
            <img
              className="h-12 w-auto -mt-10 object-contain"
              src="/logoA.png"
              alt="AJE Logo"
            />
          </Link>
          {/* Desktop Navigation */}
          {isAuthenticated ? (
            <div className="hidden md:flex gap-6 items-center">
              <Link href="/dashboard" className="hover:text-cyan-200 transition">
                Dashboard
              </Link>
              <Link href="/compras" className="hover:text-cyan-200 transition">
                Mis Compras
              </Link>
              <Link href="/premios" className="hover:text-cyan-200 transition">
                Premios
              </Link>
              <button
                onClick={onLogoutClick}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition font-semibold"
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="hidden md:flex gap-4 items-center">
              <button
                onClick={onLoginClick}
                className="px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Iniciar Sesión
              </button>
              <button
                onClick={onRegisterClick}
                className="px-6 py-2 rounded-lg font-semibold bg-white text-blue-600 hover:bg-cyan-100 transition"
              >
                Registrarse
              </button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="block hover:text-cyan-200 py-2">
                  Dashboard
                </Link>
                <Link href="/compras" className="block hover:text-cyan-200 py-2">
                  Mis Compras
                </Link>
                <Link href="/premios" className="block hover:text-cyan-200 py-2">
                  Premios
                </Link>
                <button
                  onClick={onLogoutClick}
                  className="w-full text-left bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="w-full text-left px-4 py-2 hover:bg-blue-700 transition rounded"
                >
                  Iniciar Sesión
                </button>
                <button
                  onClick={onRegisterClick}
                  className="w-full text-left px-4 py-2 bg-white text-blue-600 hover:bg-cyan-100 transition rounded"
                >
                  Registrarse
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
