function filtrarArreglo(arr, callback) {
    let resultado = [];
    for (let elemento of arr) {
        if (callback(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

//DATOS INICIALIZADOS
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(filtrarArreglo(numeros, num => num % 2 === 0));
