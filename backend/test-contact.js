// Script para probar el formulario de contacto con correo real
const testContact = async () => {
  try {
    console.log('🧪 Probando formulario con contactovitotechnologies@gmail.com...')
    
    const response = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Cliente de Prueba Real',
        email: 'cliente.prueba@ejemplo.com', 
        phone: '+52 836 111 7670',
        company: 'Empresa Demo S.A. de C.V.',
        subject: 'cotizacion',
        message: '🎉 ¡PRUEBA EXITOSA! Este es un mensaje de prueba del formulario de contacto configurado con contactovitotechnologies@gmail.com. Si recibes este email, significa que el sistema está funcionando correctamente y listo para recibir consultas reales de clientes.',
        source: 'contact-form'
      })
    })
    
    const result = await response.json()
    console.log('✅ Respuesta del servidor:', result)
    
    if (result.success) {
      console.log('🎉 ¡Formulario enviado exitosamente!')
      console.log('📧 Email enviado a: contactovitotechnologies@gmail.com')
      console.log('📧 Referencia:', result.data?.reference)
      console.log('⏰ Revisa tu bandeja de entrada en Gmail (también la carpeta de spam)')
      console.log('✅ El formulario está listo para recibir consultas reales')
    } else {
      console.log('❌ Error:', result.error)
    }
  } catch (error) {
    console.error('❌ Error de conexión:', error)
    console.log('🔧 Asegúrate de que el servidor esté ejecutándose: node simple-server.js')
  }
}

// Ejecutar la prueba
testContact()
