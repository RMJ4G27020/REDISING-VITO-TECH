// 🚀 SERVIDOR OPTIMIZADO PARA CPANEL
// Versión de producción del servidor backend compatible con hosting compartido

const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')
const path = require('path')

// Configurar variables de entorno
const PORT = process.env.PORT || 3001
const NODE_ENV = process.env.NODE_ENV || 'production'

console.log(`🚀 Iniciando VITO Technologies API Server`)
console.log(`🌍 Entorno: ${NODE_ENV}`)
console.log(`📡 Puerto: ${PORT}`)

const app = express()

// Middleware básico para cPanel
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    process.env.CORS_ORIGIN || '*'
  ],
  credentials: true
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Configuración de Nodemailer
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'contactovitotechnologies@gmail.com',
    pass: process.env.SMTP_PASS || 'your_app_password_here'
  }
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    service: 'VITO Technologies API',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    version: '1.0.0'
  })
})

// Endpoint principal de contacto
app.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message, source } = req.body

    // Validaciones básicas
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Nombre, email y mensaje son requeridos'
      })
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Email no válido'
      })
    }

    // Crear contenido del email
    const emailContent = `
📞 NUEVA CONSULTA DESDE EL SITIO WEB

👤 Información del Cliente:
• Nombre: ${name}
• Email: ${email}
• Teléfono: ${phone || 'No proporcionado'}
• Empresa: ${company || 'No especificada'}

📋 Detalles de la Consulta:
• Asunto: ${subject || 'Consulta general'}
• Fuente: ${source || 'contact-form'}

💬 Mensaje:
${message}

---
Enviado desde: Sitio web Vito Technologies
Fecha: ${new Date().toLocaleString('es-MX')}
Referencia: VITO-${Date.now()}
`

    // Configuración del email
    const mailOptions = {
      from: `"VITO Technologies Web" <${process.env.SMTP_USER}>`,
      to: process.env.COMPANY_EMAIL || 'contacto@vitotechnologies.com',
      subject: `[VITO Web] Nueva consulta: ${subject || 'Consulta general'} - ${name}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f5f5f5; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">VITO Technologies</h1>
            <p style="color: #f0f0f0; margin: 10px 0 0 0;">Nueva Consulta desde el Sitio Web</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px; margin-top: 0;">
              Información del Cliente
            </h2>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr style="background: #f8f9fa;">
                <td style="padding: 15px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd; width: 30%;">Nombre:</td>
                <td style="padding: 15px; border-bottom: 1px solid #ddd;">${name}</td>
              </tr>
              <tr style="background: white;">
                <td style="padding: 15px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Email:</td>
                <td style="padding: 15px; border-bottom: 1px solid #ddd;">
                  <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 15px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Teléfono:</td>
                <td style="padding: 15px; border-bottom: 1px solid #ddd;">
                  <a href="tel:${phone}" style="color: #667eea; text-decoration: none;">${phone || 'No proporcionado'}</a>
                </td>
              </tr>
              <tr style="background: white;">
                <td style="padding: 15px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Empresa:</td>
                <td style="padding: 15px; border-bottom: 1px solid #ddd;">${company || 'No especificada'}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 15px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Asunto:</td>
                <td style="padding: 15px; border-bottom: 1px solid #ddd;">
                  <span style="background: #667eea; color: white; padding: 8px 15px; border-radius: 20px; font-size: 12px; text-transform: uppercase; font-weight: bold;">
                    ${subject || 'Consulta general'}
                  </span>
                </td>
              </tr>
            </table>

            <h3 style="color: #333; margin-top: 30px; margin-bottom: 15px;">💬 Mensaje del Cliente:</h3>
            <div style="background: #f8f9fa; padding: 25px; border-left: 4px solid #667eea; border-radius: 8px; margin: 15px 0;">
              <p style="margin: 0; line-height: 1.6; color: #333; font-size: 16px;">${message}</p>
            </div>

            <div style="margin-top: 30px; padding: 20px; background: #e3f2fd; border-radius: 8px; border: 1px solid #bbdefb;">
              <h4 style="margin: 0 0 10px 0; color: #1565c0;">📊 Información del Sistema</h4>
              <p style="margin: 5px 0; color: #555; font-size: 14px;">
                <strong>Referencia:</strong> VITO-${Date.now()}<br>
                <strong>Fecha:</strong> ${new Date().toLocaleString('es-MX', { 
                  timeZone: 'America/Mexico_City',
                  year: 'numeric',
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}<br>
                <strong>Fuente:</strong> Formulario Web - vitotechnologies.com
              </p>
            </div>

            <div style="margin-top: 25px; padding: 20px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #ff9800; text-align: center;">
              <p style="margin: 0; color: #e65100; font-size: 14px; font-weight: bold;">
                ⚡ ACCIÓN REQUERIDA: Responder al cliente en máximo 4 horas hábiles
              </p>
            </div>
          </div>
          
          <div style="background: #263238; padding: 25px; text-align: center; color: white; border-radius: 8px; margin-top: 20px;">
            <p style="margin: 0; font-size: 14px; opacity: 0.9;">
              © ${new Date().getFullYear()} VITO Technologies - Soluciones IT Empresariales<br>
              El Carmen, Nuevo León | +52 (811) 741-3496 | contacto@vitotechnologies.com
            </p>
          </div>
        </div>
      `,
      replyTo: email
    }

    console.log(`📧 Configuración de email:`)
    console.log(`- Usuario SMTP: ${process.env.SMTP_USER}`)
    console.log(`- Email destino: ${process.env.COMPANY_EMAIL}`)
    console.log(`- Modo MOCK: ${process.env.SMTP_MOCK}`)

    // Verificar si está en modo mock
    if (process.env.SMTP_MOCK === 'true') {
      console.log('📧 [MODO DESARROLLO] Email simulado enviado')
      console.log('Destinatario:', mailOptions.to)
      console.log('Asunto:', mailOptions.subject)
      
      res.json({
        success: true,
        message: 'Tu mensaje ha sido enviado exitosamente (modo desarrollo). Te contactaremos pronto.',
        data: {
          reference: `VITO-DEV-${Date.now()}`,
          estimatedResponse: '2-4 horas'
        }
      })
    } else {
      // Enviar email real
      try {
        await transporter.sendMail(mailOptions)
        
        console.log('✅ Email enviado exitosamente a:', mailOptions.to)
        
        res.json({
          success: true,
          message: 'Tu mensaje ha sido enviado exitosamente. Te contactaremos pronto.',
          data: {
            reference: `VITO-${Date.now()}`,
            estimatedResponse: '2-4 horas hábiles'
          }
        })
      } catch (emailError) {
        console.error('❌ Error al enviar email:', emailError)
        
        res.status(500).json({
          success: false,
          error: 'Error al enviar el email. Por favor intenta nuevamente.',
          details: NODE_ENV === 'development' ? emailError.message : undefined
        })
      }
    }

  } catch (error) {
    console.error('❌ Error en el endpoint de contacto:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
})

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint no encontrado',
    availableEndpoints: [
      'GET /health',
      'POST /contact'
    ]
  })
})

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`✅ VITO Technologies API Server ejecutándose en puerto ${PORT}`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
  console.log(`📧 Contacto: http://localhost:${PORT}/contact`)
  console.log(`📧 Email mode: ${process.env.SMTP_MOCK === 'true' ? 'MOCK' : 'REAL'}`)
})

// Manejo de errores del servidor
server.on('error', (error) => {
  console.error('❌ Error del servidor:', error.message)
  if (error.code === 'EADDRINUSE') {
    console.error(`🚫 Puerto ${PORT} ya está en uso. Intenta con otro puerto.`)
  }
})

// Manejo de cierre graceful
process.on('SIGTERM', () => {
  console.log('🔄 Cerrando servidor...')
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente')
    process.exit(0)
  })
})

module.exports = app
