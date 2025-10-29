function potencia(base, exponente) {
    //CUANDO EL EXPONENTE ES 0
    if (exponente == 0) {
        return 1;
    }
    
    //CUANDO EL EXPONENTE ES 1
    if (exponente == 1) {
        return base;
    }
    
    //MULTIPLICA MIENTRAS RESTA 1 AL EXPONENTE
    return base * potencia(base, exponente - 1);
}

//DATOS INICIALIZADOS
console.log(potencia(2, 3)); 
console.log(potencia(5, 2)); 