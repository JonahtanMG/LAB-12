function acumulador(valorInicial){
    let valor = valorInicial;
    function sumar(num) {
            valor += num;
            return valor;
        }
    return sumar;    
}
//USO
const acumular = acumulador(100);

console.log(acumular(20));
console.log(acumular(10));