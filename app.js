
//Declaración de Variables
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroMinimo = 1;
let intentosMaximos = 3;

// console.log(nombre_Arreglo[nombre_Arreglo.length-1] // esto nos ofrece el ultimo item del arreglo

//  Asiganación del texto a los segmentos de pagina


condicionesIniciales();




function verificarIntento(){
    
    //let numeroDeUsuario = document.querySelector(`input`);  //este metodo funciona con una solo input en la pagina, poco eficiente
    let numeroDeUsuario = parseInt(document.getElementById(`valorUsuario`).value);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento(`p`, `Acertaste el número en ${intentos} ${intentos == 1 ? `intento`: `intentos`}`);
        document.getElementById(`reiniciar`).removeAttribute(`disabled`);
    }else{
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento(`p`, `El número secreto es menor`);
        }else{
            asignarTextoElemento(`p`, `El número secreto es mayor`);
        }
        intentos++;
        limpiarCaja();
    }
    //console.log(intentos);
    if (intentos == intentosMaximos + 1 ){
        asignarTextoElemento(`p`, `Ya agotaste el numero maximo de ${intentos-1} intentos`)
        document.getElementById(`reiniciar`).removeAttribute(`disabled`);
        return;
    }
    return;
}


//  Funciones

//  Funciónn para asignar los textos 
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//  Función para generar el numero Secreto
function generarNumeroSecreto() {
    let numerGenerado = Math.floor(Math.random()*numeroMaximo + numeroMinimo);

    console.log(numerGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento(`p`, `Ya se sortearon todos los números posibles`);
        
        return;
    }

    if (listaNumerosSorteados.includes(numerGenerado)){
        return generarNumeroSecreto();
    }else{
        listaNumerosSorteados.push(numerGenerado);
        return numerGenerado;
    }

}

//  Función para limpiar la entrada del numero
function limpiarCaja(){
    /*let valorCaja = document.querySelector(`#valorUsuario`);
    valorCaja.value = ``;*/
    document.querySelector(`#valorUsuario`).value = ``;  //Esta alternativa reduce el codigo
}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //Mensaje de indica un número
    condicionesIniciales();

    //descabilitar el boton de nuevo juego
    document.querySelector(`#reiniciar`).setAttribute(`disabled`,`true`);

}

function condicionesIniciales(){
    asignarTextoElemento(`h1`, `Juego del número Secreto`);
    asignarTextoElemento(`p`,`Indica un número del ${numeroMinimo} al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}