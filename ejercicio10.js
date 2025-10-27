let palabra = prompt("Ingrese una palabra");

const funcion01 = palabra => palabra.toUpperCase();
const funcion02 = palabra => palabra+"!";

const componerTransformaciones = (funcion01, funcion02) =>{
    return (palabra) => {
        return funcion02(funcion01(palabra));
    }
}

const transformar = componerTransformaciones(funcion01, funcion02);

console.log(transformar(palabra));