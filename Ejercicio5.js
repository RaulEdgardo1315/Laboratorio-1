//Ejercio cinco, solicita el precio de un producto (decimal). Calcula y muestra en consola el precio del producto, el IVA (13%) y el precio total (precio + IVA).

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function calcularIVA() {
  try {
    const precioStr = await new Promise(resolve => {
      rl.question('Introduzca el precio del producto: ', resolve);
    });

    const precio = parseFloat(precioStr.replace(',', '.')); 
    
    if (isNaN(precio) || precio <= 0) {
      throw new Error('Introduzca un número positivo');
    }

    const iva = precio * 0.13;
    const precioTotal = precio + iva;

    console.log('\n--- Factura Detallada ---');
    console.log(`Precio inicial del producto: $ ${precio.toFixed(2)}`);
    console.log(`IVA (13%): $ ${iva.toFixed(2)}`);
    console.log(`Precio total a pagar: $ ${precioTotal.toFixed(2)}`);
    console.log('-------------------------');
    
  } catch (error) {
    console.error('\nError:', error.message);
  } finally {
    rl.close();
  }
}
console.log('Calcular de IVA (13%)');
calcularIVA();