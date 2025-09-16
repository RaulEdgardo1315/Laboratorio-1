const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingresa una cantidad en metros (por favor usar entero o decimal): ', metros => {
  metros = parseFloat(metros);

  if (!isNaN(metros)) {
    let centimetros = metros * 100;
    console.log(`${metros} metros son igual a ${centimetros} centimetros.`);
  } else {
    console.log("Ingresa un numero valido.");
  }

  readline.close();
});