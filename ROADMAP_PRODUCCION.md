# 🔧 Recomendaciones Técnicas para Producción

Este documento describe cómo llevar esta demo a un sistema de producción completo.

---

## 📋 Análisis del MVP Actual

**Fortalezas:**
- ✅ Interfaz moderna y responsive
- ✅ Componentes reutilizables
- ✅ Lógica de negocio clara
- ✅ Data mockup bien estructurada
- ✅ UX pensada para tenderos

**Áreas de mejora para producción:**
- ⚠️ Sin persistencia de datos (todo es en memoria)
- ⚠️ Sin autenticación real (solo simulada)
- ⚠️ Sin OCR real (detección aleatoria)
- ⚠️ Sin notificaciones reales (solo alertas)
- ⚠️ Sin cálculos de puntos dinámicos
- ⚠️ Sin reportes o analytics

---

## 🏗️ Arquitectura Recomendada

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT (Next.js)                    │
│  Landing │ Auth │ Dashboard │ Compras │ Premios │ Admin │
└─────────────────┬───────────────────────────────────────┘
                  │ HTTPS / WebSocket
                  ▼
┌─────────────────────────────────────────────────────────┐
│                    API GATEWAY                           │
│              (CloudFlare / AWS API Gateway)              │
└─────────────────┬───────────────────────────────────────┘
                  │
        ┌─────────┼─────────┐
        ▼         ▼         ▼
    ┌───────┐ ┌───────┐ ┌──────────┐
    │ Auth  │ │ Core  │ │ Workers  │
    │ API   │ │ API   │ │ (OCR)    │
    └───────┘ └───────┘ └──────────┘
        │         │         │
        └─────────┼─────────┘
                  ▼
        ┌─────────────────────┐
        │   PostgreSQL DB     │
        │ (User, Compra,      │
        │  Premio, etc)       │
        └─────────────────────┘
                  │
        ┌─────────┼─────────┬───────────┐
        ▼         ▼         ▼           ▼
    ┌────────┐┌────────┐┌─────────┐┌──────────┐
    │ Email  ││WhatsApp││ Storage ││ Analytics│
    │(SendGrd││(Twilio)││(S3)     ││(Mixpanel)│
    └────────┘└────────┘└─────────┘└──────────┘
```

---

## 🔐 Phase 1: Backend & Database (2-3 semanas)

### Stack Recomendado:
```
Backend: Node.js + Express.js
Database: PostgreSQL (relacional, confiable)
Cache: Redis (para sesiones, rate limiting)
Authentication: JWT + Refresh tokens
```

### Modelos de Base de Datos:

```sql
-- Tenderos
CREATE TABLE tenderos (
  id UUID PRIMARY KEY,
  codigo VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  telefono VARCHAR(20),
  password_hash VARCHAR(255),
  puntos INT DEFAULT 0,
  meta_mensual DECIMAL(10,2),
  estado ENUM('activo', 'inactivo'),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Compras
CREATE TABLE compras (
  id UUID PRIMARY KEY,
  tendero_id UUID REFERENCES tenderos(id),
  monto DECIMAL(10,2) NOT NULL,
  skus TEXT[] NOT NULL,
  imagen_url VARCHAR(255),
  estado ENUM('pendiente', 'verificado', 'rechazado'),
  puntos_ganados INT,
  created_at TIMESTAMP DEFAULT NOW(),
  verificado_at TIMESTAMP
);

-- Premios
CREATE TABLE premios (
  id UUID PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  puntos_requeridos INT NOT NULL,
  tipo ENUM('instantaneo', 'acumulado'),
  cantidad_disponible INT,
  imagen_url VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Premios Ganados
CREATE TABLE premios_ganados (
  id UUID PRIMARY KEY,
  tendero_id UUID REFERENCES tenderos(id),
  premio_id UUID REFERENCES premios(id),
  estado ENUM('ganado', 'canjeado', 'entregado'),
  fecha_ganado TIMESTAMP DEFAULT NOW(),
  fecha_canje TIMESTAMP,
  fecha_entrega TIMESTAMP
);

-- Transacciones de Puntos
CREATE TABLE transacciones_puntos (
  id UUID PRIMARY KEY,
  tendero_id UUID REFERENCES tenderos(id),
  tipo ENUM('compra', 'premio', 'bonus', 'ajuste'),
  cantidad INT,
  descripcion VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Endpoints API Principales:

```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout

GET    /api/v1/tendero/profile
GET    /api/v1/tendero/dashboard
PATCH  /api/v1/tendero/profile

POST   /api/v1/compras
GET    /api/v1/compras
GET    /api/v1/compras/:id
PATCH  /api/v1/compras/:id

GET    /api/v1/premios
GET    /api/v1/premios/ganados
POST   /api/v1/premios/:id/reclamar
POST   /api/v1/premios/:id/canjear

GET    /api/v1/puntos/historial
POST   /api/v1/puntos/transferencia (admin)

POST   /api/v1/admin/compras/:id/verificar
GET    /api/v1/admin/reportes/ventas
GET    /api/v1/admin/reportes/premios
```

---

## 🤖 Phase 2: OCR Real (1-2 semanas)

### Opciones (en orden de recomendación):

#### **Opción 1: Google Vision API** (Recomendado)
```javascript
const vision = require('@google-cloud/vision');

async function detectarSKUs(imagenUrl) {
  const client = new vision.ImageAnnotatorClient();
  
  const request = {
    image: { source: { imageUri: imagenUrl } },
  };
  
  const [result] = await client.textDetection(request);
  const textoExtraido = result.textAnnotations;
  
  // Procesar texto para encontrar SKUs de la promoción
  const skus = extraerSKUs(textoExtraido);
  return skus;
}
```

#### **Opción 2: AWS Textract**
```javascript
const AWS = require('aws-sdk');
const textract = new AWS.Textract();

async function extraerTexto(imagenKey) {
  const params = {
    Document: {
      S3Object: {
        Bucket: 'agua-cielo-bucket',
        Name: imagenKey
      }
    }
  };
  
  const result = await textract.detectDocumentText(params).promise();
  return procesarResultado(result);
}
```

#### **Opción 3: Entrenamiento Custom (Mejor a largo plazo)**
- Usar TensorFlow.js + modelo entrenado con facturas reales
- Mejora con el tiempo mientras recopila más datos
- Coste marginal en producción

### Worker para Procesar Imágenes:

```javascript
// workers/processInvoice.js
const AWS = require('aws-sdk');
const Queue = require('bull');

const invoiceQueue = new Queue('process-invoice', {
  redis: { host: 'localhost', port: 6379 }
});

invoiceQueue.process(async (job) => {
  const { compraId, imagenUrl } = job.data;
  
  try {
    // 1. Descargar imagen
    // 2. Procesar OCR
    const skus = await procesarOCR(imagenUrl);
    
    // 3. Validar SKUs contra base de datos
    const skusValidos = await validarSKUs(skus);
    
    // 4. Calcular puntos
    const puntos = calcularPuntos(skusValidos);
    
    // 5. Actualizar compra
    await actualizarCompra(compraId, {
      estado: 'verificado',
      skus: skusValidos,
      puntos_ganados: puntos
    });
    
    // 6. Verificar si ganó premios instantáneos
    await verificarPremiosInstantaneos(compraId, puntos);
    
    return { success: true, skus: skusValidos, puntos };
  } catch (error) {
    // Reintento exponencial
    throw error;
  }
});
```

---

## 📧 Phase 3: Notificaciones (1-2 semanas)

### Email (SendGrid):

```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function enviarEmailCompraVerificada(tendero, compra) {
  const msg = {
    to: tendero.email,
    from: 'noreply@aguacielo.com',
    templateId: 'd-abc123', // Template ID en SendGrid
    dynamicTemplateData: {
      nombre: tendero.nombre,
      monto: compra.monto,
      skus: compra.skus.join(', '),
      puntos: compra.puntos_ganados,
      total_puntos: tendero.puntos,
      enlace_dashboard: 'https://aguacielo.com/dashboard'
    },
  };

  await sgMail.send(msg);
}
```

### WhatsApp (Twilio):

```javascript
const twilio = require('twilio');
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function enviarWhatsAppCompraVerificada(telefono, compra) {
  await client.messages.create({
    from: 'whatsapp:+1234567890', // Tu número Twilio WhatsApp
    to: `whatsapp:${telefono}`,
    body: `¡Hola! ✅ Tu compra de $${compra.monto} ha sido verificada. Ganaste ${compra.puntos_ganados} puntos. Total: ${compra.total_puntos} pts. Descargue nuestra app: https://app.aguacielo.com`
  });
}
```

### Sistema de Notificaciones (Cola):

```javascript
const EventEmitter = require('events');

class NotificacionService extends EventEmitter {
  constructor() {
    super();
    this.setupListeners();
  }

  setupListeners() {
    // Eventos que disparan notificaciones
    this.on('compra.verificada', this.enviarNotificacionesCompra);
    this.on('premio.ganado', this.enviarNotificacionesPremio);
    this.on('meta.alcanzada', this.enviarNotificacionesMeta);
  }

  async enviarNotificacionesCompra(compra) {
    // Email inmediato
    await enviarEmailCompraVerificada(compra);
    
    // WhatsApp en cola (24 horas máximo)
    notificationQueue.add({
      tipo: 'whatsapp',
      telefono: compra.tendero.telefono,
      mensaje: `Tu compra ha sido verificada...`
    }, { delay: 5000 }); // 5 seg para demo, 24h en prod
  }
}
```

---

## 💾 Phase 4: Storage y Analytics (1 semana)

### Almacenamiento de Imágenes (AWS S3):

```javascript
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

async function guardarImagenCompra(compraId, archivo) {
  const key = `compras/${compraId}/${Date.now()}.jpg`;
  
  const params = {
    Bucket: 'agua-cielo-invoices',
    Key: key,
    Body: archivo.buffer,
    ContentType: archivo.mimetype,
    ACL: 'private' // Solo acceso a través de API
  };
  
  await s3.upload(params).promise();
  return `https://cdn.aguacielo.com/${key}`;
}
```

### Analytics (Mixpanel):

```javascript
const Mixpanel = require('mixpanel');
const mp = Mixpanel.init(process.env.MIXPANEL_TOKEN);

// Tracking de eventos
mp.track('compra_registrada', {
  tendero_id: tendero.id,
  monto: compra.monto,
  skus_detectados: compra.skus.length,
  puntos_ganados: compra.puntos_ganados,
  tiempo_verificacion: compra.verificado_at - compra.created_at
});

mp.track('premio_reclamado', {
  tendero_id: tendero.id,
  premio_id: premio.id,
  puntos_disponibles: tendero.puntos
});
```

---

## 🔒 Phase 5: Seguridad & Compliance (1 semana)

### Checklist de Seguridad:

- [ ] **Autenticación JWT** con tokens de corta duración
- [ ] **Rate limiting** (100 req/min por IP)
- [ ] **CORS** configurado restrictivamente
- [ ] **HTTPS/TLS** obligatorio
- [ ] **Validación** de entrada en todos los endpoints
- [ ] **SQL Injection** prevención (usar prepared statements)
- [ ] **XSS** prevención (sanitizar output)
- [ ] **CSRF** tokens en formularios
- [ ] **Encriptación** de datos sensibles
- [ ] **Logs** de auditoría
- [ ] **Backup** automáticos cada 6 horas
- [ ] **GDPR** compliance (derecho al olvido)

### Ejemplo de Middleware de Seguridad:

```javascript
const express = require('express');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: ['https://aguacielo.com', 'https://app.aguacielo.com'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 100 // límite de 100 requests por minuto
});
app.use('/api/', limiter);

// Input validation
const { body, validationResult } = require('express-validator');

app.post('/api/v1/compras', 
  body('monto').isInt({ min: 1000, max: 10000000 }),
  body('skus').isArray(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
);
```

---

## 📊 Phase 6: Dashboard de Administración (1 semana)

### Funcionalidades Admin:

```
Dashboard Principal:
- Estadísticas de la campaña (total de compras, puntos gastados, etc)
- Usuarios activos hoy/esta semana/este mes
- Ingresos de promoción vs presupuesto

Gestión de Tenderos:
- Lista filtrable de tenderos
- Búsqueda por código/email/región
- Edición de perfiles
- Suspensión de cuentas

Gestión de Compras:
- Todas las compras pendientes de verificación
- Revisión de OCR (confiabilidad)
- Aprobar/rechazar manualmente
- Disutas de puntos

Gestión de Premios:
- Crear/editar premios
- Control de inventario
- Seguimiento de entregas
- Historial de canjes

Reportes:
- Ventas por región
- Tenderos con mejor desempeño
- ROI de la promoción
- Exportar a Excel/PDF
```

---

## 🚀 Deployment Recomendado

### Producción:

```
Hosting:
- Next.js Frontend → Vercel
- Node.js Backend → AWS ECS / Railway / Render
- Database → AWS RDS (PostgreSQL)
- Storage → AWS S3
- CDN → CloudFront

Monitoring:
- Uptime: Pingdom
- Logs: DataDog
- Errors: Sentry
- Performance: New Relic

CI/CD:
- GitHub Actions
- Test automáticos
- Despliegue automático
```

### Plan de Escalabilidad:

```
Fase 1 (0-100 tenderos):
- Servidor simple: $50/mes
- Base de datos compartida

Fase 2 (100-1000 tenderos):
- Servidor escalado: $200-500/mes
- Database replicada
- Cache Redis

Fase 3 (1000+ tenderos):
- Arquitectura serverless
- Microservicios
- Multi-región
- CDN global
```

---

## 📈 Métricas Clave para Monitorear

1. **Tasa de Registro**: Tenderos registrados/día
2. **Engagement**: Compras registradas/tendero/semana
3. **Conversión de Premios**: % que canjean al menos 1 premio
4. **Velocidad de Verificación**: Tiempo promedio OCR
5. **Tasa de Error**: % de compras rechazadas
6. **Satisfacción**: NPS score
7. **Coste por Usuario**: CAC (Customer Acquisition Cost)
8. **Retención**: % activos después de 30 días

---

## 💰 Estimación de Costos

### Inicial (Fase 1-3):

```
Desarrollo: $15,000 - $25,000 (3 meses)
Hosting: $500/mes
Database: $100/mes
Email: $50/mes
WhatsApp: $100/mes (aproximado)
Analytics: $50/mes
Monitoreo: $100/mes

Total Inicial: ~$900/mes
```

### Escalada (1000+ tenderos):

```
Hosting: $2,000/mes
Database: $500/mes
Email: $200/mes
WhatsApp: $500/mes
Analytics: $200/mes
Monitoreo: $300/mes
Personal (1 DevOps): $3,000/mes

Total Escalada: ~$6,700/mes
```

---

## ✅ Checklist de Implementación

### Semana 1-2:
- [ ] Configurar repositorio GitHub
- [ ] Crear base de datos PostgreSQL
- [ ] Implementar autenticación JWT
- [ ] Modelos de datos
- [ ] CRUD endpoints básicos

### Semana 3-4:
- [ ] Integración OCR (Google Vision)
- [ ] Sistema de cálculo de puntos
- [ ] Lógica de premios
- [ ] Tests unitarios

### Semana 5-6:
- [ ] Email y WhatsApp
- [ ] Storage S3
- [ ] Logging y monitoring
- [ ] Tests de integración

### Semana 7:
- [ ] QA completo
- [ ] Documentación API
- [ ] Capacitación de cliente
- [ ] Soft launch

### Semana 8:
- [ ] Launch a producción
- [ ] Soporte post-lanzamiento

---

## 📚 Recursos Recomendados

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: Ya está con Next.js + React
- **Database**: PostgreSQL 14+
- **Cache**: Redis
- **OCR**: Google Vision API
- **Email**: SendGrid
- **SMS/WhatsApp**: Twilio
- **Storage**: AWS S3
- **Deployment**: Vercel + AWS ECS

---

**Documento actualizado**: Febrero 2025
**Status**: Listo para Producción (MVP)
