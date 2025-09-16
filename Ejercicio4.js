//Ejercicio cuatro, Solicita el ancho y alto de un rectángulo y muestra su perímetro. Formula: perimetro = 2 * (a + h);

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function calcularPerimetro() {
  try {

    const ancho = await new Promise((resolve) => {
      rl.question('Digite el ancho del rectangulo: ', resolve);
    });
    
    const alto = await new Promise((resolve) => {
      rl.question('Digite el alto del rectangulo: ', resolve);
    });


    const anchoNum = parseFloat(ancho);
    const altoNum = parseFloat(alto);

    if (isNaN(anchoNum) || isNaN(altoNum) || anchoNum <= 0 || altoNum <= 0) {
      throw new Error('Debe digitar numeros positivos');
    }

    const perimetro = 2 * (anchoNum + altoNum);

    console.log('\nResultados:');
    console.log(`Ancho del rectangulo: ${anchoNum}`);
    console.log(`Alto del rectangulo: ${altoNum}`);
    console.log(`Perimetro calculado: ${perimetro}`);
    
  } catch (error) {
    console.error('\nError:', error.message);
  } finally {
    rl.close();
  }
}

console.log('Calcular el perímetro de rectángulo');
calcularPerimetro();