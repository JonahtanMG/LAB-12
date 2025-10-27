let palabra = prompt("Ingrese varias palabras");

const procesarTexto = (palabra) => {
    function limpiarEspacio(palabra){
        return palabra.replaceAll(' ', '');
    }
    function contarPalabras(palabra){
        return palabra.length;
    }
    console.log("Sin espacios: "+limpiarEspacio(palabra));
    console.log("Hay "+contarPalabras(limpiarEspacio(palabra))+" palabras");
}

procesarTexto(palabra);