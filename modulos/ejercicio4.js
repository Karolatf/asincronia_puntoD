// Ejercicio 4: Procesamiento de pedidos con pasos obligatorios y opcionales
// Controla flujo secuencial y paralelo según dependencias

// Valida disponibilidad de stock (obligatorio)
function validarStock(pedidoId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`  ✅ Stock validado para pedido ${pedidoId}`);
      resolve({ paso: 'stock', estado: 'disponible', pedidoId });
    }, 1500);
  });
}

// Calcula costos finales (obligatorio)
function calcularCostos(pedidoId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const costoTotal = (Math.random() * 100000 + 50000).toFixed(2);
      console.log(`  ✅ Costos calculados para pedido ${pedidoId}: $${costoTotal}`);
      resolve({ paso: 'costos', total: costoTotal, pedidoId });
    }, 2000);
  });
}

// Genera recomendaciones (opcional, puede ejecutarse en paralelo)
function generarRecomendaciones(pedidoId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const recomendaciones = ['Producto A', 'Producto B', 'Producto C'];
      console.log(`  💡 Recomendaciones generadas para pedido ${pedidoId}`);
      resolve({ paso: 'recomendaciones', items: recomendaciones, pedidoId });
    }, 1000);
  });
}

// Envía factura electrónica (obligatorio, depende de pasos anteriores)
function enviarFactura(pedidoId, costos) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const numeroFactura = `FACT-${Date.now()}`;
      console.log(`  📧 Factura ${numeroFactura} enviada para pedido ${pedidoId}`);
      resolve({ 
        paso: 'factura', 
        numero: numeroFactura, 
        monto: costos.total,
        pedidoId 
      });
    }, 1500);
  });
}

// Procesa un pedido completo con control de flujo
export async function procesarPedido() {
  console.log('=== EJERCICIO 4: PROCESAMIENTO DE PEDIDOS ===\n');
  
  const pedidoId = 'PED-' + Date.now();
  console.log(`📦 Iniciando procesamiento del pedido ${pedidoId}\n`);
  
  const inicioTotal = Date.now();
  const ordenEjecucion = [];
  
  try {
    // Paso 1 y 2: Validar stock y calcular costos (obligatorios, secuenciales)
    console.log('Fase 1: Validaciones obligatorias');
    const stock = await validarStock(pedidoId);
    ordenEjecucion.push('Validar stock');
    
    const costos = await calcularCostos(pedidoId);
    ordenEjecucion.push('Calcular costos');
    
    // Paso 3: Generar recomendaciones (opcional, en paralelo con preparación de factura)
    console.log('\nFase 2: Procesos paralelos');
    const recomendaciones = generarRecomendaciones(pedidoId);
    ordenEjecucion.push('Generar recomendaciones (paralelo)');
    
    // Paso 4: Enviar factura (obligatorio, depende de costos)
    const factura = await enviarFactura(pedidoId, costos);
    ordenEjecucion.push('Enviar factura');
    
    // Esperar recomendaciones si aún no han terminado
    const recsResult = await recomendaciones;
    
    const finTotal = Date.now();
    const duracionTotal = ((finTotal - inicioTotal) / 1000).toFixed(2);
    
    // Mostrar resultados
    console.log('\n--- RESULTADO DEL PROCESAMIENTO ---');
    console.log(`Pedido: ${pedidoId}`);
    console.log(`Estado: ✅ Procesado exitosamente`);
    console.log(`Factura: ${factura.numero}`);
    console.log(`Monto total: $${factura.monto}`);
    console.log(`Recomendaciones: ${recsResult.items.join(', ')}`);
    console.log(`\nTiempo total: ${duracionTotal}s`);
    
    console.log('\nFlujo de ejecución:');
    ordenEjecucion.forEach((paso, i) => {
      console.log(`  ${i + 1}. ${paso}`);
    });
    
  } catch (error) {
    console.log(`\n❌ Error en el procesamiento: ${error.message}`);
  }
  
  console.log('\n');
}