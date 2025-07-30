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
      from: `"VITO Technologies Web" <${process.env.SMTP_USER}>`,
      to: process.env.COMPANY_EMAIL || 'contacto@vitotechnologies.com',
      subject: `[VITO Web] Nueva consulta: ${subject || 'Consulta general'} - ${name}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">VITO Technologies</h1>
            <p style="color: #f0f0f0; margin: 5px 0;">Nueva Consulta desde el Sitio Web</p>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">
              Información del Cliente
            </h2>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr style="background: #fff;">
                <td style="padding: 12px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd; width: 30%;">Nombre:</td>
                <td style="padding: 12px; border-bottom: 1px solid #ddd;">${name}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Email:</td>
                <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                  <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr style="background: #fff;">
                <td style="padding: 12px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Teléfono:</td>
                <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                  <a href="tel:${phone}" style="color: #667eea; text-decoration: none;">${phone || 'No proporcionado'}</a>
                </td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Empresa:</td>
                <td style="padding: 12px; border-bottom: 1px solid #ddd;">${company || 'No especificada'}</td>
              </tr>
              <tr style="background: #fff;">
                <td style="padding: 12px; font-weight: bold; color: #555; border-bottom: 1px solid #ddd;">Tipo de Consulta:</td>
                <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                  <span style="background: #667eea; color: white; padding: 5px 12px; border-radius: 15px; font-size: 12px; text-transform: uppercase;">
                    ${subject || 'Consulta general'}
                  </span>
                </td>
              </tr>
            </table>

            <h3 style="color: #333; margin-top: 30px; margin-bottom: 15px;">📝 Mensaje del Cliente:</h3>
            <div style="background: white; padding: 25px; border-left: 4px solid #667eea; border-radius: 8px; margin: 15px 0; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
              <p style="margin: 0; line-height: 1.6; color: #333; font-size: 15px;">${message}</p>
            </div>

            <div style="margin-top: 30px; padding: 20px; background: #e3f2fd; border-radius: 8px; border: 1px solid #bbdefb;">
              <h4 style="margin: 0 0 10px 0; color: #1565c0;">📊 Información del Sistema</h4>
              <p style="margin: 5px 0; color: #555; font-size: 13px;">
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

            <div style="margin-top: 25px; padding: 15px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #ff9800;">
              <p style="margin: 0; color: #e65100; font-size: 14px;">
                <strong>⚡ Acción requerida:</strong> Responder al cliente en un máximo de 4 horas hábiles para mantener nuestro estándar de servicio.
              </p>
            </div>
          </div>
          
          <div style="background: #263238; padding: 25px; text-align: center; color: white;">
            <p style="margin: 0; font-size: 14px; opacity: 0.9;">
              © ${new Date().getFullYear()} VITO Technologies - Soluciones IT Empresariales<br>
              El Carmen, Nuevo León | +52 (811) 741-3496
            </p>
          </div>
        </div>
      `,
      replyTo: email
    }

    // Debug: Log de configuración
    console.log('📧 Configuración de email:')
    console.log('- SMTP_HOST:', process.env.SMTP_HOST)
    console.log('- SMTP_PORT:', process.env.SMTP_PORT)
    console.log('- SMTP_USER:', process.env.SMTP_USER)
    console.log('- COMPANY_EMAIL:', process.env.COMPANY_EMAIL)
    console.log('- SMTP_MOCK:', process.env.SMTP_MOCK)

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
          error: 'Error al enviar el email. Configuración SMTP incorrecta.',
          details: process.env.NODE_ENV === 'development' ? emailError.message : undefined
        })
      }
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
