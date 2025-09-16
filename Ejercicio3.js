//Ejercicio tres, solicitar a un cliente el precio de un producto (decimal)y muestra el precio final con un 15% de descuento aplicado. Mostrar en consola el precio del producto, el descuento obtenido y el precio a pagar.

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function solicitarPrecio() {
  rl.question('Introduzca el precio del producto: ', (precioStr) => {
    const precio = parseFloat(precioStr);
    
    if (isNaN(precio) || precio <= 0) {
      console.log('Introduzca un número válido mayor que cero.');
      solicitarPrecio(); 
      return;
    }

    const descuento = precio * 0.15;
    const precioFinal = precio - descuento;

    console.log('\n--- Detalle de la compra ---');
    console.log(`Precio inicial: $${precio.toFixed(2)}`);
    console.log(`Descuento : $${descuento.toFixed(2)}`);
    console.log(`Precio final: $${precioFinal.toFixed(2)}`);
    console.log('----------------------------');

    rl.close();
  });
}

console.log('Calcula descuento del 15%');
solicitarPrecio();