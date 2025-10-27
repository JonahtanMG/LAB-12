let precio = parseFloat(prompt("Ingrese un precio"));
let descuento = parseFloat(prompt("Ingrese el descuento"));

const calcularDescuento = function (precio, descuento) {
    return (precio*(100-descuento)/100);
}

console.log("El precio final es: "+calcularDescuento(precio,descuento));