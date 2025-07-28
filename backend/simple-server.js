// Servidor simple para manejar formularios de contacto
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true
}))
app.use(express.json())

// Configuración de Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'info@vitotechnologies.com',
    pass: process.env.SMTP_PASS || 'your_app_password_here'
  }
})

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Vito Technologies API Server is running'
  })
})

// Ruta de contacto principal
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message, source } = req.body

    // Validaciones básicas
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Nombre, email y mensaje son requeridos'
      })
    }

    // Crear el contenido del email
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
    IP: ${req.ip}
    `

    // Configuración del email
    const mailOptions = {
      from: `"Sitio Web Vito Tech" <${process.env.SMTP_USER}>`,
      to: process.env.COMPANY_EMAIL || 'info@vitotechnologies.com',
      subject: `Nueva consulta: ${subject || 'Consulta general'} - ${name}`,
      text: emailContent,
      replyTo: email
    }

    // Verificar si está en modo mock
    if (process.env.SMTP_MOCK === 'true') {
      console.log('📧 [MOCK MODE] Email que se enviaría:')
      console.log('To:', mailOptions.to)
      console.log('Subject:', mailOptions.subject)
      console.log('From:', email)
      console.log('Content:', emailContent)
      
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
    }

  } catch (error) {
    console.error('❌ Error al procesar formulario de contacto:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor. Por favor intenta nuevamente.'
    })
  }
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 VITO Technologies API Server running on port ${PORT}`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
  console.log(`📧 Email mode: ${process.env.SMTP_MOCK === 'true' ? 'MOCK' : 'REAL'}`)
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
})

module.exports = app
