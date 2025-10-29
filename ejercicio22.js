function crearSecuencia (inicio, paso) {
    let valor = inicio - paso;
    function seguirSecuencia () {
        valor += paso;
        return valor;
    }
    return seguirSecuencia;
}

const secuencia = crearSecuencia(5, 3);
console.log(secuencia());
console.log(secuencia());
console.log(secuencia());
console.log(secuencia());