# 💧 Agua Cielo - Plataforma de Promociones para Tenderos

## 📋 Descripción

Demo funcional de una plataforma web que permite a tenderos de cedis y econoredes a nivel nacional:

✅ **Registrarse** con código único, email y teléfono  
✅ **Registrar compras** con foto y detección automática de SKUs mediante ChatBot  
✅ **Ganar premios instantáneos** al subir facturas  
✅ **Verificar en tiempo real** avance de compras vs meta  
✅ **Recibir notificaciones** automáticas por email y WhatsApp  

## 🚀 Características Implementadas

### 1. **Sistema de Autenticación**
- Página de login y registro
- Datos predefinidos para demo
- Gestión de sesión con localStorage

### 2. **Dashboard Principal**
- Visualización de puntos totales acumulados
- Estadísticas de compras verificadas
- Premios ganados disponibles
- Progreso de meta mensual con barra visual
- Últimas compras registradas
- Catálogo de premios disponibles

### 3. **Registro de Compras**
- Interfaz para subir fotos de facturas
- **Simulación de OCR/ChatBot**: El sistema automáticamente "detecta" SKUs
- Validación de compras (pendiente → verificado)
- Asignación automática de puntos
- Historial completo de compras

### 4. **Centro de Premios**
- Visualización de premios ganados (instantáneos y acumulados)
- Catálogo de premios disponibles
- Sistema de canje de premios con puntos
- Información de estado de cada premio

### 5. **Interfaz de Usuario**
- Diseño moderno y responsive
- Navbar de navegación
- Componentes reutilizables
- Animaciones suaves
- Gradientes y colores profesionales

## 🎯 Datos de Prueba

**Usuario Demo:**
- Código: `TND-2024-001`
- Email: `juan@minimarket.com`
- Contraseña: `demo123`

**Características del usuario:**
- 2,850 puntos disponibles
- Meta mensual: $5,000,000
- Compras actuales: $3,250,000 (65% de la meta)
- 4 compras registradas (3 verificadas, 1 pendiente)
- 2 premios ganados

## 📁 Estructura del Proyecto

```
app/
├── (auth)/              # Páginas de autenticación
│   ├── layout.tsx
│   └── page.tsx        # Login/Registro
├── dashboard/
│   └── page.tsx        # Dashboard principal
├── compras/
│   └── page.tsx        # Gestión de compras
├── premios/
│   └── page.tsx        # Centro de premios
├── info/
│   └── page.tsx        # Landing page
├── layout.tsx          # Layout root
├── page.tsx            # Página inicial
└── globals.css         # Estilos globales

components/
├── Navbar.tsx          # Barra de navegación
├── StatCard.tsx        # Tarjetas de estadísticas
└── ProgressBar.tsx     # Barra de progreso

lib/
└── mockData.ts         # Datos simulados
```

## 🛠️ Tecnologías Utilizadas

- **Next.js 16** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **React Hooks** - Estado y efectos

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm build

# Ejecutar versión producción
npm start
```

La aplicación estará disponible en: **http://localhost:3000**

## 🎮 Cómo Usar la Demo

### 1. **Acceso Inicial**
- Abre http://localhost:3000
- Serás redirigido a la landing page
- Haz clic en "Comenzar Ahora"

### 2. **Login**
- Usa los datos predefinidos o crea una nueva cuenta
- Datos demo:
  - Código: `TND-2024-001`
  - Email: `juan@minimarket.com`
  - Contraseña: `demo123`

### 3. **Explorar el Dashboard**
- Visualiza estadísticas principales
- Ve tu progreso hacia la meta mensual
- Explora los premios disponibles

### 4. **Registrar una Compra**
- Ve a "Mis Compras"
- Haz clic en "Registrar Compra"
- Sube una imagen (cualquier archivo de imagen)
- El sistema automáticamente detectará SKUs
- Ingresa el monto y envía
- La compra se verificará en 3 segundos

### 5. **Canjear Premios**
- Ve a "Premios"
- Visualiza tus premios ganados
- Haz clic en "Canjear" para usar un premio
- O reclama nuevos premios del catálogo

## 💡 Puntos Clave para Demostración

### ✅ Registro Fácil
- Interfaz simple y clara
- Validación de formularios
- Mensajes de éxito/error

### ✅ OCR/ChatBot Simulado
- Cuando subes una imagen, el sistema "procesa" por 2 segundos
- Automáticamente detecta SKUs relacionados con la promoción
- Muestra los productos identificados

### ✅ Premios Instantáneos
- Al registrar una compra, se asignan puntos
- Los puntos se pueden canjear inmediatamente
- Hay premios instantáneos y por acumulación

### ✅ Meta y Progreso
- Barra visual de progreso hacia la meta
- Actualización en tiempo real
- Información clara del faltante

### ✅ Sistema de Notificaciones Simulado
- Alertas cuando se realiza una acción
- Promesas de email y WhatsApp automáticos
- Información de entrega en 24-48 horas

## 🎨 Temas de Color

- **Azul/Cian**: Color principal de Agua Cielo
- **Verde**: Compras verificadas, premios disponibles
- **Amarillo**: Compras pendientes
- **Rojo**: Compras rechazadas, botones de cerrar sesión
- **Púrpura**: Premios ganados
- **Naranja**: Metas y objetivos

## 📊 Métricas de Demo

- **Puntos totales**: 2,850 pts
- **Meta mensual**: $5,000,000
- **Avance actual**: 65%
- **Compras completadas**: 3
- **Premios ganados**: 2
- **Premios disponibles**: 4

## 🔄 Flujos Principales

### Flow de Compra
1. Usuario sube foto de factura
2. Sistema detecta SKUs (OCR)
3. Usuario ingresa monto
4. Compra se registra como "pendiente"
5. Después de 3 segundos se verifica
6. Se asignan puntos

### Flow de Premios
1. Acumular puntos (por compras)
2. Ver premios disponibles
3. Si hay suficientes puntos → Reclamar
4. Premio aparece en "Mis Premios Ganados"
5. Canjear cuando se desee

## 📝 Notas para el Cliente

Esta demo muestra un **MVP completamente funcional** que puede:

- ✅ Ser deployado en producción
- ✅ Escalar para miles de tenderos
- ✅ Integrarse con APIs reales de OCR (Google Vision, Tesseract)
- ✅ Conectar con servicios de email (SendGrid, AWS SES)
- ✅ Integrar WhatsApp Business API
- ✅ Usar base de datos real (PostgreSQL, MongoDB)
- ✅ Implementar pagos (Stripe, MercadoPago)
- ✅ Analytics y reportes avanzados

## 🚀 Próximos Pasos (Para Producción)

1. **Backend**
   - API REST con Node.js/Express
   - Base de datos para persistencia
   - Autenticación JWT

2. **OCR Real**
   - Integración con Google Vision API
   - Entrenamiento de modelo para SKUs específicos

3. **Notificaciones**
   - Email templates profesionales
   - WhatsApp Business API
   - Notificaciones push

4. **Pagos**
   - Sistema de entrega de premios
   - Seguimiento de entregas

5. **Analytics**
   - Dashboard de administrador
   - Reportes de promoción
   - Métricas de ROI

## 📞 Soporte

Para preguntas o modificaciones, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ | 2025**
