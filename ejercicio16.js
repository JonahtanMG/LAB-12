const media = (...numeros) => {
    let suma = numeros.reduce((a, b) => a + b, 0);
    return suma / numeros.length;
}

//PROBAR CON DATOS
console.log(media(15,20,15));
