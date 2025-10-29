function crearContador (num) {
    let numero = 0;
    function incrementar(num) {
        numero += num;
        return numero;
    }
    function resetear() {
        numero = 0;
        return numero;
    }

    return {
        incrementar,
        resetear
    }
}
//USO
const contador = crearContador();

console.log(contador.incrementar(10));
console.log(contador.incrementar(5));
console.log(contador.resetear());