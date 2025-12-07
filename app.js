// Aplicación principal: importa y ejecuta todos los ejercicios

import {
  gestionarColaAtencion,
  gestionarEntregaPaquetes,
  validarFormulario,
  procesarPedido,
  integrarServicios
} from './modulos/barril.js';

// Función principal que ejecuta todos los ejercicios
async function ejecutarEjercicios() {
  try {
    // Ejercicio 1: Gestión de cola de atención
    await gestionarColaAtencion();
    
    // Ejercicio 2: Entrega de paquetes
    await gestionarEntregaPaquetes();
    
    // Ejercicio 3: Validación de formulario
    await validarFormulario();
    
    // Ejercicio 4: Procesamiento de pedidos
    await procesarPedido();
    
    // Ejercicio 5: Integración de servicios
    await integrarServicios();
    
  } catch (error) {
    console.error('Error durante la ejecución:', error.message);
  }
}

// Ejecutar la aplicación
ejecutarEjercicios();