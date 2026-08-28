const titulo = document.getElementById('titulo');
const input = document.getElementById('fecha');
const aceptar = document.getElementById('aceptar');
const cambiar = document.getElementById('cambiar');
const dia = document.getElementById('dias'); 
const hora = document.getElementById('horas'); 
const minuto = document.getElementById('minutos'); 
const segundo = document.getElementById('segundos');
const tiempo = document.getElementById('tiempo');
let haPasado = false;

cargaDisplay();


aceptar.addEventListener('click', () => {
    if(comprobarFechaValida(input.value)){
        haPasado = true;
    }else{
        haPasado = false;
    }
});

cambiar.addEventListener('click', () => {
    localStorage.clear();
    cargaDisplay();
});


function cambiarTitulo(){
    if(localStorage.getItem('fecha')){
        titulo.textContent = 'Tiempo restante para el evento:';
    }
    else{
        titulo.textContent = 'Introduce una fecha:';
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
            if(!haPasado){
                window.alert('La fecha debe ser superior a la actual.😋');
            }else{
                titulo.textContent = 'El día es hoyyyy!!!';
            }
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
        aceptar.style.display = 'none';
        tiempo.style.display = 'flex';
        cambiar.style.display = 'block';
        cambiarTitulo();
    }
    else{
        input.style.display = 'block';
        aceptar.style.display = 'block';
        tiempo.style.display = 'none';
        cambiar.style.display = 'none';
        cambiarTitulo();
    }
}

function mostarTiempo(){

    if(recuperarFecha()!=null && comprobarFechaValida(input.value)){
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
            
            dia.textContent = `${dias}`;
            hora.textContent = `${horas}`;
            minuto.textContent = `${minutos}`;
            segundo.textContent = `${segundos}`;
            
            
        }catch{
            console.log('No hay una fecha valida para mostrar.');
        }
    }
    else if(diferencia <= 0){
        titulo.textContent = 'Es hoy!!!!';
        dia.textContent = '0';
        hora.textContent = '0';
        minuto.textContent = '0';
        segundo.textContent = '0';
        localStorage.clear();
    }
}

setInterval(mostarTiempo, 1000);
