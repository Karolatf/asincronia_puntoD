// Ejercicio 2: Entrega de paquetes con tiempos variables
// Ejecuta entregas en paralelo y registra el orden de finalización

// Simula la entrega de un paquete
function entregarPaquete(paquete) {
  return new Promise((resolve, reject) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const fin = Date.now();
      const duracion = (fin - inicio) / 1000;
      
      // Simular fallo aleatorio (10% de probabilidad)
      if (Math.random() < 0.1) {
        reject({
          id: paquete.id,
          error: 'Dirección no encontrada',
          tiempoIntento: duracion.toFixed(2) + 's'
        });
      } else {
        resolve({
          id: paquete.id,
          destinatario: paquete.destinatario,
          tiempo: duracion.toFixed(2) + 's',
          horaEntrega: new Date().toLocaleTimeString()
        });
      }
    }, paquete.tiempoEstimado);
  });
}

// Gestiona múltiples entregas en paralelo
export async function gestionarEntregaPaquetes() {
  console.log('=== EJERCICIO 2: ENTREGA DE PAQUETES ===\n');
  
  // Datos de entrada: paquetes con tiempos variables
  const paquetes = [
    { id: 'PKG001', destinatario: 'Juan Pérez', tiempoEstimado: 3000 },
    { id: 'PKG002', destinatario: 'Laura Gómez', tiempoEstimado: 1500 },
    { id: 'PKG003', destinatario: 'Roberto Silva', tiempoEstimado: 2500 },
    { id: 'PKG004', destinatario: 'Carmen Díaz', tiempoEstimado: 1000 },
    { id: 'PKG005', destinatario: 'Miguel Ángel', tiempoEstimado: 2000 }
  ];
  
  console.log('🚚 Iniciando entregas en paralelo...\n');
  const inicioTotal = Date.now();
  
  // Ejecutar todas las entregas en paralelo
  const promesas = paquetes.map(paquete => 
    entregarPaquete(paquete)
      .then(resultado => {
        console.log(`✅ Paquete ${resultado.id} entregado a ${resultado.destinatario} en ${resultado.tiempo}`);
        return { estado: 'exitoso', ...resultado };
      })
      .catch(error => {
        console.log(`❌ Paquete ${error.id} falló: ${error.error} (intentó ${error.tiempoIntento})`);
        return { estado: 'fallido', ...error };
      })
  );
  
  // Esperar a que todas las entregas finalicen
  const resultados = await Promise.allSettled(promesas);
  
  const finTotal = Date.now();
  const duracionTotal = ((finTotal - inicioTotal) / 1000).toFixed(2);
  
  // Generar informe final
  console.log('\n--- INFORME FINAL DE ENTREGAS ---');
  
  const exitosos = resultados.filter(r => r.value?.estado === 'exitoso');
  const fallidos = resultados.filter(r => r.value?.estado === 'fallido');
  
  console.log(`Total de paquetes: ${paquetes.length}`);
  console.log(`Entregas exitosas: ${exitosos.length}`);
  console.log(`Entregas fallidas: ${fallidos.length}`);
  console.log(`Tiempo total del proceso: ${duracionTotal}s`);
  
  console.log('\nOrden de finalización:');
  resultados.forEach((r, index) => {
    const valor = r.value;
    const estado = valor.estado === 'exitoso' ? '✅' : '❌';
    console.log(`  ${estado} ${valor.id} - ${valor.tiempo || valor.tiempoIntento}`);
  });
  console.log('\n');
}