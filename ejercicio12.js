function operacionesMatematicas() {
    let resultado = 0;
    
    const sumar = (num) => {
        resultado += num;
        return resultado;
    };
    
    const restar = (num) => {
        resultado -= num;
        return resultado;
    };
    
    const multiplicar = (num) => {
        resultado *= num;
        return resultado;
    };
    
    const dividir = (num) => {
        resultado /= num;
        return resultado;
    };
    
    return {
        sumar,
        restar,
        multiplicar,
        dividir,
    };
}

//USO
const operaciones = operacionesMatematicas();

console.log(operaciones.sumar(5));
console.log(operaciones.restar(2));