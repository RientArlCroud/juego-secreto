
let numeroMaximo = 10;
let listaNumerosSorteados = [];

let intentos = 0;





function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//capturar el dato del usuario del juego a través de un cuadro de texto creado desde HTML llamdo input, aquí llamamos este intup desde su ID
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(generarNumeroSecreto());
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Congrats!! You guessed the secret number, it took you ${intentos} ${(intentos=== 1 ? "try" : "tries")}!!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //El usuario no acertó.
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'You failed, the secret number is lower!!');
        }else{
            asignarTextoElemento('p', 'You failed, the secret number is hihger!!');
        }
        intentos++;
        limpiarCaja();
    }
    
    
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'The total of numbers posible are raffled already')
    }else{
    //Si el número generado está incluido en la lista 
    if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();    
    }else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    }
    }

function mensajesIniciales() {
    asignarTextoElemento('h1', 'The Secret Number');
    asignarTextoElemento('p', `Write down a number from 1 to ${numeroMaximo}`);  
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;  
}

function reiniciarJuego() {
    //Primero limpiamos la caja
    limpiarCaja();
    //Indicar el mensaje del inicio del juego 
    mensajesIniciales();
    //Generar el número aleatorio
    
    //console.log(generarNumeroSecreto());
    //Deshabilitar el botón de nuevo juego
    //Reiniciar el número de intentos
}

mensajesIniciales();
console.log(numeroSecreto);
