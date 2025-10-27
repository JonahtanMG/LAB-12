let numero = parseFloat(prompt("Ingrese un número"));

const esPositivo = (numero) => {
    if(numero > 0) return true;
    return false;
}

console.log("¿El número es mayor que 0? "+esPositivo(numero));