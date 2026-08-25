const titulo = document.getElementById('titulo');
const input = document.getElementById('fecha');
const boton = document.getElementById('boton');

cargaDisplay();
localStorage.clear();


boton.addEventListener('click', () => {
    if(comprobarFechaValida(input.value)){
        //Implementar mas funciones para modificar el display y cambiar a la siguiente pantalla. Agregar local storage para guardar la fecha original.
    }
})



function cambiarTitulo(){
    if(localStorage.getItem('fecha')){
        titulo.textContent = 'Tiempo restante para el evento:';
    }
    else{
        titulo.textContent = 'Introduce una fecha';
    }
}

function comprobarFechaValida(fechaIntroducida){
    const fechaActual = new Date();
    let resultado = false;
    try{
        let fecha = parsearFecha(fechaIntroducida);
        
        console.log("Fecha: ", fecha);

        if(fecha > fechaActual){
            guardarrFecha(fecha);
            cargaDisplay();
            resultado = true;
        }
        else{
            resultado = false;
        }
    }catch{
        console.log('La fecha no cumple los requisitos.');
    }
    return resultado;
}

//Funcion para guardar la fecha en localStorage
function guardarrFecha(fechaIntroducida){
    try{
        localStorage.setItem('fecha', JSON.stringify(fechaIntroducida));
    }catch{
        console.log('No se ha podido guardar la fecha.')
    }
}

//Funcion para parsear fecha evitando problemas de regionalidad
function parsearFecha(fechaIntroducida){
    const [year, month, day] = fechaIntroducida.split('-').map(Number);
    const fechaParseada = new Date(year, month - 1, day);
    return fechaParseada;
}

function recuperarFecha(){
    let fecha = null;
    try{
        fecha = JSON.parse(localStorage.getItem('fecha'));
        console.log('La fecha recuperada es: ', fecha);
    }catch{
        console.log('No se ha podido recuperar la fecha.');
    }
    return fecha;
}

function cargaDisplay(){
    if(recuperarFecha()){
        input.style.display = 'none';
        boton.style.display = 'none';
        cambiarTitulo();
    }
    else{
        input.style.display = 'block';
        boton.style.display = 'block';
    }
}

function mostarTiempo(){
    const tiempo = document.getElementById('tiempo');
    
        try{
            let fechaActual = new Date().getTime();
            let fechaEvento = new Date(recuperarFecha()).getTime();
            let diferencia = fechaEvento - fechaActual;
            
            

            let dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            let horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            let segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

            dias = dias.toString().padStart(2, "0");
            horas = horas.toString().padStart(2, "0");
            minutos = minutos.toString().padStart(2, "0");
            segundos = segundos.toString().padStart(2, "0");

            tiempo.textContent = `${dias}:${horas}:${minutos}:${segundos}`;

        }catch{
            console.log('No hay una fecha valida para mostrar.');
        }
}

setInterval(mostarTiempo, 1000);

//Solucionar problema para mostrar el tiempo y modificar formula para obtener los dias, horas, minutos y segundos. 