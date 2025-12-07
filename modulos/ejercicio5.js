// Ejercicio 5: Integración de servicios múltiples
// Gestiona dependencias complejas entre servicios externos

// Servicio A: Verifica disponibilidad del recurso
function consultarDisponibilidad(usuarioId, simularError) {
  return new Promise((resolve, reject) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const tiempo = ((Date.now() - inicio) / 1000).toFixed(2);
      
      if (simularError === 'A') {
        reject({ servicio: 'A', error: 'Recurso no disponible', tiempo });
      } else {
        resolve({ 
          servicio: 'A', 
          disponible: true, 
          recurso: 'Sistema Activo',
          tiempo 
        });
      }
    }, 1000);
  });
}

// Servicio B: Consulta información del usuario
function consultarUsuario(usuarioId, simularError) {
  return new Promise((resolve, reject) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const tiempo = ((Date.now() - inicio) / 1000).toFixed(2);
      
      if (simularError === 'B') {
        reject({ servicio: 'B', error: 'Usuario no encontrado', tiempo });
      } else {
        resolve({ 
          servicio: 'B', 
          id: usuarioId,
          nombre: `Usuario ${usuarioId}`,
          email: `usuario${usuarioId}@ejemplo.com`,
          tiempo 
        });
      }
    }, 1500);
  });
}

// Servicio C: Consulta historial de acciones
function consultarHistorial(usuarioId, simularError) {
  return new Promise((resolve, reject) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const tiempo = ((Date.now() - inicio) / 1000).toFixed(2);
      
      if (simularError === 'C') {
        reject({ servicio: 'C', error: 'Error al consultar historial', tiempo });
      } else {
        resolve({ 
          servicio: 'C', 
          acciones: ['Login', 'Compra', 'Actualización perfil'],
          ultimaActividad: new Date().toLocaleString(),
          tiempo 
        });
      }
    }, 2000);
  });
}

// Servicio D: Genera recomendaciones (depende de B y C)
function generarRecomendaciones(datosUsuario, historial, simularError) {
  return new Promise((resolve, reject) => {
    const inicio = Date.now();
    
    setTimeout(() => {
      const tiempo = ((Date.now() - inicio) / 1000).toFixed(2);
      
      if (simularError === 'D') {
        reject({ servicio: 'D', error: 'Motor de recomendaciones inactivo', tiempo });
      } else {
        resolve({ 
          servicio: 'D', 
          recomendaciones: ['Producto Premium', 'Curso Avanzado', 'Membresía Plus'],
          basadoEn: `${datosUsuario.nombre} - ${historial.acciones.length} acciones`,
          tiempo 
        });
      }
    }, 1500);
  });
}

// Integra todos los servicios con manejo de dependencias
export async function integrarServicios() {
  console.log('=== EJERCICIO 5: INTEGRACIÓN DE SERVICIOS ===\n');
  
  const usuarioId = 101;
  const simularError = null; // Cambiar a 'A', 'B', 'C' o 'D' para simular errores
  
  console.log(`🔄 Iniciando integración para usuario ${usuarioId}\n`);
  const inicioTotal = Date.now();
  const tiemposServicios = {};
  
  try {
    // Fase 1: Servicios A, B y C en paralelo (no tienen dependencias entre sí)
    console.log('Fase 1: Consultando servicios paralelos (A, B, C)...');
    
    const [disponibilidad, usuario, historial] = await Promise.all([
      consultarDisponibilidad(usuarioId, simularError)
        .then(r => { console.log(`  ✅ Servicio ${r.servicio} - ${r.tiempo}s`); return r; }),
      consultarUsuario(usuarioId, simularError)
        .then(r => { console.log(`  ✅ Servicio ${r.servicio} - ${r.tiempo}s`); return r; }),
      consultarHistorial(usuarioId, simularError)
        .then(r => { console.log(`  ✅ Servicio ${r.servicio} - ${r.tiempo}s`); return r; })
    ]);
    
    tiemposServicios.A = disponibilidad.tiempo;
    tiemposServicios.B = usuario.tiempo;
    tiemposServicios.C = historial.tiempo;
    
    // Fase 2: Servicio D (depende de B y C)
    console.log('\nFase 2: Generando recomendaciones (servicio D)...');
    const recomendaciones = await generarRecomendaciones(usuario, historial, simularError);
    console.log(`  ✅ Servicio ${recomendaciones.servicio} - ${recomendaciones.tiempo}s`);
    
    tiemposServicios.D = recomendaciones.tiempo;
    
    const finTotal = Date.now();
    const duracionTotal = ((finTotal - inicioTotal) / 1000).toFixed(2);
    
    // Generar informe unificado
    console.log('\n--- INFORME CENTRAL DETALLADO ---');
    console.log('\n📊 Resultados por servicio:');
    console.log(`  Servicio A: ${disponibilidad.recurso} (${tiemposServicios.A}s)`);
    console.log(`  Servicio B: ${usuario.nombre} - ${usuario.email} (${tiemposServicios.B}s)`);
    console.log(`  Servicio C: ${historial.acciones.length} acciones registradas (${tiemposServicios.C}s)`);
    console.log(`  Servicio D: ${recomendaciones.recomendaciones.length} recomendaciones (${tiemposServicios.D}s)`);
    
    console.log('\n⏱️  Tiempos de ejecución:');
    console.log(`  Tiempo total: ${duracionTotal}s`);
    console.log(`  Servicios A, B, C (paralelo): ~${Math.max(
      parseFloat(tiemposServicios.A),
      parseFloat(tiemposServicios.B),
      parseFloat(tiemposServicios.C)
    ).toFixed(2)}s`);
    console.log(`  Servicio D (secuencial): ${tiemposServicios.D}s`);
    
    console.log('\n📋 Orden de finalización:');
    const servicios = [
      { nombre: 'A', tiempo: parseFloat(tiemposServicios.A) },
      { nombre: 'B', tiempo: parseFloat(tiemposServicios.B) },
      { nombre: 'C', tiempo: parseFloat(tiemposServicios.C) },
      { nombre: 'D', tiempo: parseFloat(tiemposServicios.D) + Math.max(
        parseFloat(tiemposServicios.A),
        parseFloat(tiemposServicios.B),
        parseFloat(tiemposServicios.C)
      )}
    ];
    
    servicios.sort((a, b) => a.tiempo - b.tiempo);
    servicios.forEach((s, i) => {
      console.log(`  ${i + 1}. Servicio ${s.nombre} (${s.tiempo.toFixed(2)}s)`);
    });
    
    console.log(`\n🎯 Estado general: ✅ Integración exitosa`);
    
  } catch (error) {
    console.log(`\n❌ Error en servicio ${error.servicio}: ${error.error}`);
    console.log(`🎯 Estado general: ❌ Integración fallida`);
  }
  
  console.log('\n');
}