const titulo = document.getElementById('titulo');
const input = document.getElementById('fecha');

input.addEventListener('change', () => {
    if(comprobarFechaValida(input.value)){
        //Implementar mas funciones para modificar el display y cambiar a la siguiente pantalla. Agregar local storage para guardar la fecha original.
    }
})



function cambiarTitulo(){
    titulo.textContent = 'Tiempo restante para la fecha:';
}

function comprobarFechaValida(fechaIntroducida){
    const fechaActual = new Date();
    let resultado = false;
    try{
        //parsear fecha de String a Date
        const [year, month, day] = fechaIntroducida.split('-').map(Number);
        const fecha = new Date(year, month - 1, day);
        console.log("Fecha: ", fecha);
        if(fecha > fechaActual){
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