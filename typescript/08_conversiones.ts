const energiaRecibida = "8500";
const recargarEnergia: number = 1500;

// Conversión de string a number usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargarEnergia;
console.log(`Energía total: ${energiaTotal}`); // Energía total: 10000

//Conversion de string a numero usando Number
const energiaTotalNumero = Number(energiaRecibida) + recargarEnergia;
console.log(`Energía total: ${energiaTotalNumero}`); // Energía total: 10000

// otra froma de converison usando el operdador unario +
const energiaTotal2 = +energiaRecibida + recargarEnergia;
console.log(`Energía total: ${energiaTotal2}`); // Energía total: 10000


//conversion de numero a string 
const energiaRecibida2: number = 8500;
const energiaTotal3 = energiaRecibida2 + recargarEnergia;
console.log(`Energía total: ${energiaTotal3}`); // Energía total: 10000

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargarEnergia;
console.log(`Energía total: ${energiaTotalFloat}`); // Energía total: 1755.7