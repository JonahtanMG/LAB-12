function mayorDeTres(a,b, c) {
    let mayor = a;
    if(mayor < b) mayor = b;
    if(mayor < c) mayor = c;
    return mayor;
}

//PRUEBA
console.log("El mayor de 9, 7, 6 es: "+mayorDeTres(9,7,6));