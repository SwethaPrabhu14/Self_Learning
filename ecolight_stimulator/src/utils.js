export function myFunction() {
  console.log("EcoLight Simulator utility function called!");
}

export function formatEnergy(kwh) {
  return `${kwh.toFixed(3)} kWh`;
}

export function formatCO2(kg) {
  return `${kg.toFixed(3)} kg CO₂`;
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
