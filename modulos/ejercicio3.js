// Ejercicio 3: Validación de formulario con múltiples verificaciones
// Ejecuta validaciones en paralelo y consolida resultados

// Valida el correo en un servicio externo simulado
function validarCorreo(correo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Validación simple de formato
      const esValido = correo.includes('@') && correo.includes('.');
      
      if (esValido) {
        resolve({ campo: 'correo', estado: 'válido', mensaje: 'Correo verificado' });
      } else {
        reject({ campo: 'correo', estado: 'inválido', mensaje: 'Formato de correo incorrecto' });
      }
    }, 1500);
  });
}

// Valida el documento en base remota simulada
function validarDocumento(documento) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Validar que sea un número de al menos 6 dígitos
      const esValido = /^\d{6,}$/.test(documento);
      
      if (esValido) {
        resolve({ campo: 'documento', estado: 'válido', mensaje: 'Documento registrado' });
      } else {
        reject({ campo: 'documento', estado: 'inválido', mensaje: 'Documento no válido' });
      }
    }, 2000);
  });
}

// Verifica disponibilidad del usuario
function validarDisponibilidad(nombre) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simular nombres no disponibles
      const nombresOcupados = ['admin', 'root', 'test'];
      const disponible = !nombresOcupados.includes(nombre.toLowerCase());
      
      if (disponible) {
        resolve({ campo: 'usuario', estado: 'disponible', mensaje: 'Nombre disponible' });
      } else {
        reject({ campo: 'usuario', estado: 'no disponible', mensaje: 'Nombre ya está en uso' });
      }
    }, 1000);
  });
}

// Ejecuta todas las validaciones en paralelo
export async function validarFormulario() {
  console.log('=== EJERCICIO 3: VALIDACIÓN DE FORMULARIO ===\n');
  
  // Datos de entrada del usuario
  const datosUsuario = {
    correo: 'usuario@ejemplo.com',
    documento: '1234567890',
    nombre: 'carlos_dev'
  };
  
  console.log('Datos a validar:');
  console.log(`  Correo: ${datosUsuario.correo}`);
  console.log(`  Documento: ${datosUsuario.documento}`);
  console.log(`  Usuario: ${datosUsuario.nombre}\n`);
  
  console.log('🔍 Iniciando validaciones en paralelo...\n');
  const inicioTotal = Date.now();
  
  // Ejecutar las tres validaciones simultáneamente
  const resultados = await Promise.allSettled([
    validarCorreo(datosUsuario.correo)
      .then(r => { console.log(`✅ ${r.campo}: ${r.mensaje}`); return r; })
      .catch(e => { console.log(`❌ ${e.campo}: ${e.mensaje}`); return e; }),
    
    validarDocumento(datosUsuario.documento)
      .then(r => { console.log(`✅ ${r.campo}: ${r.mensaje}`); return r; })
      .catch(e => { console.log(`❌ ${e.campo}: ${e.mensaje}`); return e; }),
    
    validarDisponibilidad(datosUsuario.nombre)
      .then(r => { console.log(`✅ ${r.campo}: ${r.mensaje}`); return r; })
      .catch(e => { console.log(`❌ ${e.campo}: ${e.mensaje}`); return e; })
  ]);
  
  const finTotal = Date.now();
  const duracionTotal = ((finTotal - inicioTotal) / 1000).toFixed(2);
  
  // Consolidar estados de validación
  const validaciones = resultados.map(r => r.value);
  const todasValidas = validaciones.every(v => 
    v.estado === 'válido' || v.estado === 'disponible'
  );
  
  // Mostrar resultado final
  console.log('\n--- RESULTADO DE VALIDACIÓN ---');
  console.log('Estados individuales:');
  validaciones.forEach(v => {
    const icono = (v.estado === 'válido' || v.estado === 'disponible') ? '✅' : '❌';
    console.log(`  ${icono} ${v.campo}: ${v.estado}`);
  });
  
  console.log(`\nTiempo total del proceso: ${duracionTotal}s`);
  console.log(`Resultado final: ${todasValidas ? '✅ Formulario validado' : '❌ Validación fallida'}`);
  console.log('\n');
}