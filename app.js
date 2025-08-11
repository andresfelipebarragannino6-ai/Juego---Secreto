// Declaramos la variable numeroSecreto y le asignamos un número aleatorio generado por la función
let numeroSecreto; // Se declara la variable que va a contener el número secreto  
let intentos = 1;  // Se declara el contador
let listaDeNumerosSorteados = []; // Se crea la lista o el array
let numeroMaximo = 10; // Se declara el numero maximo de intentos que tengra el usuario para adivinar el número secreto
let maximosIntentos = 3;  // Se declara una variable que va a actuar como el limite de intentos que tiene el usuario

// Función para asignar texto a un elemento HTML
function asignoarTextoElemento(elemento, texto) {  
    let elementoHTML = document.querySelector(elemento); // Selecciona el elemento HTML según el selector indicado  
    elementoHTML.innerHTML = texto; // Cambia el contenido de ese elemento por el texto indicado 
    return;
}
// Función que se ejecuta cuando el usuario hace clic en un botón
function verificarIntento() {  
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);  //Se establece la función getElementById para que retorne el objeto que es "valorUsuario" declarado en el input que es la caja blanca de la pagina web 
    console.log(`Intento: ${intentos}`); // Se imprime en pantalla el numero de intentos realizado por usuario

    if (numeroDeUsuario === numeroSecreto) { // Compara el numero secreto con el numero que ingresa el usuario esto genera un True/False 
        asignoarTextoElemento('p', `Acertaste el número en ${intentos} ${intentos === 1 ? 'oportunidad' : 'oportunidades'}`); // Se declara una función dentro de otra función que establece que acertaste el número secreto se declara el número de veces que realizo el intento el usuario, pero por medio de esta estructura "${intentos === 1 ? 'oportunidad' : 'oportunidades'}" se declara un if que obedece que si el numero es de intentos es igual a uno se dice "oportunidad" de lo contrario se dice "oportunidades" 
        document.getElementById('reiniciar').disabled = false; // Se habilita el botón declarado en HTML de reiniciar el juego activado el botón unicamente cuando se halla terminado el juego 
        bloquearJuego(); // Se llama a la función que va a bloquear los dos botones el de nuevo juego y el de intentar
    } else { // Cuando el usuario no acerto el número secreto
        if (numeroDeUsuario > numeroSecreto) {// Cuando el número que ingresa el usuario es mayor al número secreto 
            asignoarTextoElemento('p', 'El número secreto es menor'); // Indica en el titulo del recuadro blanco de la pagina web que es menor el número secreto 
        } else {
            asignoarTextoElemento('p', 'El número secreto es mayor'); // Indica en el titulo del recuadro blanco de la pagina web que es mayor el número secreto 
        }
        
        intentos++; // Se declara un aumento de intentos que haya realizado el usuario ya que empieza con un intento
        limipiarCaja(); // Se llama la función que va a limpiar la caja

        // Bloquear en el tercer intento el boton de intentar 
        if (intentos > maximosIntentos) { // Cuando el número de ingresos que realizo el usuario es mayor a el numero de intentos permitidos al usuario se ejecuta lo siguiente
            asignoarTextoElemento('p', `Llegaste al número máximo de ${maximosIntentos} intentos`); // Inidca en el titulo del recuadro blanco que llegasta a los numeros de intentos permitidos que en este caso son tres
            bloquearJuego(); // Se llama a la función que va a bloquear los dos botones el de nuevo juego y el de intentar
            document.getElementById('reiniciar').disabled = false; // Por medio de la libreria document y los metodos aplicados que son: getElementById que permite acceder al botón de intentar para por medio del metodo disabled deshabilite el botón  
        }
    }
}
// Se declara una función que va a realizar el bloqueo de ambos bo
function bloquearJuego() { 
    const btnIntentar = document.getElementById('intentar'); // Se declara una variable constante que va a obtener el elemento del botón intentar que se declaro con la id "intentar" y se guarda en la constante "btnIntentar"
    const inputNumero = document.getElementById('valorUsuario'); // Se declara una variable constante que va a obtener el elemento del botón nuevo juego que se declaro con la id "valorUsuario" y se guarda en la constante "inputNumero"

    // Deshabilitar botón e input
    btnIntentar.disabled = true; // Se deshabilita el botón intentar con el objetivo de que el usuario no pueda hacer click en el botón
    btnIntentar.style.backgroundColor = 'gray'; // Se procede a cambiar el botón de color azul a un color gris que le indica al usuario que esta deshabilitado el botón
    btnIntentar.style.cursor = 'not-allowed'; // Se procede a cambiar el cursor por medio de los metodos: style y cursor del botón para que el usuario no pueda escribir nigun número mas en el programa

    inputNumero.disabled = true; //  Se deshabilita el campo de entrada determinado por el botón nuevo juego, para que el usuario no pueda escribir mas números a menos que presione el botón de nuevo juego
    inputNumero.style.backgroundColor = '#ccc'; // Se cambia el color del fondo de campo de entrada a un color gris por medio de los metodos: style y backgroundColor, para indicarle al usuario que esta deshabilitado el botón de nuevo juego 
}

function limipiarCaja() { // Se declara una función que va a limpiar la caja del juego de la pagina web
    document.getElementById('valorUsuario').value = ''; // Capturamos el mismo objeto declarado en HTML para que limpie ese objeto
}
// Función que genera un número aleatorio del 1 al 10
function generarNumeroSecreto() {  
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; // Genera una variable de tipo num  aleatoria entre 1 a 10 y retorna ese dato de la función declarada  
    // Si ya sorteamos todos los números 
    if (listaDeNumerosSorteados.length == numeroMaximo) { // Si el tamaño de la lista es mayor a el numero maximo que en este caso es 10 se ejecuta esto
        asignoarTextoElemento('p', 'Ya se sortearon todos los números posibles'); // Se imprime en pantalla el mensaje arriba de la caja blanca de la pagina web
        document.getElementById('reiniciar').disabled = true; // Se utiliza la libreria de "document", especificamente el metodo "querySelector" que va a seleccionar el botón de reiniciar el juego declarado en HTML que se debera utilizar "#" seguido de la palabra que representar el botón reiniciar el juego que es "reiniciar" y finalmente se selecciona los atributos de ese botón que son "'disanled', 'true'" esto con el objetivo de deshabilitar el botón de reinicio del juego
    } else { // Si no se cumple lo anterior se ejecuta lo siguiente
        // Si el número generado esta incluido en la lista 
        if (listaDeNumerosSorteados.includes(numeroGenerado)) { // Se establece por medio del array declarado se incluye el numero generado que es el aleatorio desde 1 hasta 10 en este caso
            return generarNumeroSecreto(); // Se establece la recursividad utilizandose así misma 
        } else { // Cuando no se cumpla esto se ejecutara esto
            listaDeNumerosSorteados.push(numeroGenerado); // En la lista o array creada que es "listaDeNumerosSorteados" se debe adicionar el número generado que es el aleatorio desde 1 hasta 10 en este caso 
            return numeroGenerado; // Retorna el número generado que es aleatorio entre 1 a 10 en este caso
        }
    }
}

function condicionesIniciales() { // Se declara una función donde se ubicaran las condiciones iniciales del juego de la pagina web
    asignoarTextoElemento('h1', 'Juego del número secreto!'); // Se asigna como titulo del juego
    asignoarTextoElemento('p', `Inicia un número del 1 al ${numeroMaximo}`); // Se asigna como titulo de la caja blanca
    numeroSecreto = generarNumeroSecreto(); // Se establece un nuevo número aleatorio para el número secreto
    intentos = 1; // Se declara el número de intentos nuevamente en uno
    document.getElementById('reiniciar').disabled = true; // Se habilita el botón declarado en HTML de reiniciar el juego activado el botón unicamente cuando se halla terminado el juego 

    // Habilitar botón y caja
    const btnIntentar = document.getElementById('intentar'); // Se declara una constante que va a actuar para habilitar el botón declarado en HTML para reiniciar el juego  
    btnIntentar.disabled = false; // Cuando se halla realizado esta función de habilitar el botón de intentar, pero si se pasa de los tres intentos automaticamente se desactiva el botón
    btnIntentar.style.backgroundColor = ''; // Cuando se haya realizado lo anterior se restablece el color original del fondo del botón intentar
    btnIntentar.style.cursor = ''; // Cuando se haya realizado lo anterior se restablece el campo de entrada original del botón intentar

    const inputNumero = document.getElementById('valorUsuario'); // Se establece una constante que va a obtener el elemento de entrada del botón nuevo juego a traves del id que es: valorUsuario y se guarda en la constante "inputNumero"
    inputNumero.disabled = false; // Se procede a habilitar el campo de entrada del botón nuevo juego para que el usuario pueda reiniciar el juego nuevamente y pueda ingresar un nuevo número
    inputNumero.style.backgroundColor = ''; // Cuando se haya realizado lo anterior se restablece el color original del fondo del botón nuevo juego
}
// Se declara una función que va a realizar el reinicio del juego para el usuario 
function reiniciarJuego() { 
    limipiarCaja(); // Se llama a la función limpiar caja que lo que realiza es limpiar la pagina web a traves del botón nuevo juego
    condicionesIniciales(); // Se llama a la función condicionesIniciales que lo que va a realizar es ubicar las condiciones iniciales que va a tener el juego de la pagina web 
}

condicionesIniciales(); // Se llama a la función condicionesIniciales que lo que va a realizar es ubicar las condiciones iniciales que va a tener el juego de la pagina web  
