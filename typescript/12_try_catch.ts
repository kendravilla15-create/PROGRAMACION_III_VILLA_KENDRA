console.log('Iniciando sistema fotonico...');
try{
    const lectura ='{Energia:}';
    const datos = JSON.parse(lectura);
    console.log('Datos leidos correctamente');
    
}catch(error){
    console.error('Error al leer los datos:', error);
} finally{
    console.log('Finalizando sistema fotonico...');
};
console.log('Sistema fotonico finalizado.');

function calacularEnergiaRestante(energia:number, consumo:number, reserva:number):number{
    if(consumo > energia){
        throw new Error('El consumo no puede ser matayo quela energia disponible');
    }
    return energia -consumo - reserva;
}

try{
    const energiaRestante = calacularEnergiaRestante(7000, 13000, 1000);
    console.log('Energia restante: ${energiaRestante} kWh');
} catch (error){
    console.log('Error al calcular la energia restante:', error);
}
