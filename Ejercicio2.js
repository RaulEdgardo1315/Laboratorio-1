//Ejercicio dos, Solicita al usuario 3 nota y obtén el promedio, mostrar en pantalla las 3 notas y el promedio calculado.

  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

async function obtenerNotas() {
    const nota1 = await pregunta("Ingrese la nota 1: ");
    const nota2 = await pregunta("Ingrese la nota 2: ");
    const nota3 = await pregunta("Ingrese la nota 3: ");
    
    const promedio = (parseFloat(nota1) + parseFloat(nota2) + parseFloat(nota3)) / 3;
    
    console.log("\nResultados:");
    console.log(`nota 1: ${parseFloat(nota1).toFixed(2)}`);
    console.log(`nota 2: ${parseFloat(nota2).toFixed(2)}`);
    console.log(`nota 3: ${parseFloat(nota3).toFixed(2)}`);
    console.log(`Promedio: ${promedio.toFixed(2)}`);
    
    readline.close();
}

function pregunta(pregunta) {
    return new Promise(resolve => {
        readline.question(pregunta, resolve);
    });
}

obtenerNotas();