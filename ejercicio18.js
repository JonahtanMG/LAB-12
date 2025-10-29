function ejecutarOperacion(fn, a, b) {
return fn(a, b);
}
const sumar = (x, y) => x + y;
const restar = (x, y) => x - y;
const multiplicar = (x, y) => x * y;
const dividir = (x, y) => x / y;

console.log(ejecutarOperacion(sumar, 31, 4));
console.log(ejecutarOperacion(dividir,10,2));