// Ejercicio 1: Gestión de una cola de atención
// Procesa solicitudes de manera secuencial con tiempos de espera simulados

// Simula el tiempo de atención de una solicitud
function atenderSolicitud(usuario, tiempoAtencion) {
  return new Promise((resolve) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const fin = Date.now();
      const duracion = (fin - inicio) / 1000;
      
      resolve({
        usuario: usuario.nombre,
        id: usuario.id,
        tiempoAtencion: duracion.toFixed(2) + 's'
      });
    }, tiempoAtencion);
  });
}

// Procesa todas las solicitudes de forma secuencial
export async function gestionarColaAtencion() {
  console.log('=== EJERCICIO 1: GESTIÓN DE COLA DE ATENCIÓN ===\n');
  
  // Datos de entrada: usuarios con tiempo estimado de atención
  const solicitudes = [
    { id: 1, nombre: 'Ana García', tiempoEstimado: 2000 },
    { id: 2, nombre: 'Carlos López', tiempoEstimado: 1500 },
    { id: 3, nombre: 'María Rodríguez', tiempoEstimado: 3000 },
    { id: 4, nombre: 'Pedro Martínez', tiempoEstimado: 1000 }
  ];
  
  const inicioTotal = Date.now();
  const resultados = [];
  
  console.log('Iniciando atención de solicitudes...\n');
  
  // Procesar cada solicitud de manera secuencial
  for (const solicitud of solicitudes) {
    console.log(`⏳ Atendiendo a ${solicitud.nombre} (ID: ${solicitud.id})...`);
    
    const resultado = await atenderSolicitud(solicitud, solicitud.tiempoEstimado);
    resultados.push(resultado);
    
    console.log(`✅ ${resultado.usuario} atendido en ${resultado.tiempoAtencion}\n`);
  }
  
  // Calcular tiempo total
  const finTotal = Date.now();
  const duracionTotal = ((finTotal - inicioTotal) / 1000).toFixed(2);
  
  // Mostrar resumen
  console.log('--- RESUMEN DE ATENCIÓN ---');
  console.log(`Total de solicitudes: ${resultados.length}`);
  console.log(`Tiempo total del proceso: ${duracionTotal}s`);
  console.log('\nOrden de atención:');
  resultados.forEach((r, index) => {
    console.log(`  ${index + 1}. ${r.usuario} - ${r.tiempoAtencion}`);
  });
  console.log('\n');
}