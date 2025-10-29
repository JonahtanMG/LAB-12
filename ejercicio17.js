function mostrarDatos(nombre, edad, ...hobbies) {
    console.log("Nombre: "+nombre+", edad: "+edad+", hobbies: "+hobbies.join(", "))
}

//DATOS INICIALIZADOS
mostrarDatos("Ana", 25, "lectura", "natación", "cocina");