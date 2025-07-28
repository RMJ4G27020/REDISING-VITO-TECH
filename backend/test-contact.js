// Script para probar el formulario de contacto
const testContact = async () => {
  try {
    const response = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Juan Prueba',
        email: 'juan@ejemplo.com', 
        phone: '+52 123 456 7890',
        company: 'Empresa Prueba',
        subject: 'cotizacion',
        message: 'Este es un mensaje de prueba para verificar que el formulario funciona correctamente.',
        source: 'contact-form'
      })
    })
    
    const result = await response.json()
    console.log('✅ Respuesta del servidor:', result)
    
    if (result.success) {
      console.log('🎉 ¡Formulario enviado exitosamente!')
      console.log('📧 Referencia:', result.data?.reference)
    } else {
      console.log('❌ Error:', result.error)
    }
  } catch (error) {
    console.error('❌ Error de conexión:', error)
  }
}

// Ejecutar la prueba
testContact()
