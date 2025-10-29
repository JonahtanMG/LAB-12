function descargarArchivo (url, callback) {
    console.log("Descargando...");
    callback(url);
}

descargarArchivo("Whatsapp", n => console.log("Descaga completa de: "+n));