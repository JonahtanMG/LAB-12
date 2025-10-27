function esMultiplo(a, b) {
    if(a%b==0) return a+" es multiplo de "+b;
    return a+" no es multiplo de "+b;
}

//PRUEBA 
console.log(esMultiplo(15,2));
console.log(esMultiplo(18,3));