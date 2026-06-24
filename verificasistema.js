const servidor_online = [true, true, false];

export function verificarSistema(){
    if(servidor_online[0] && servidor_online[1] == true){
        return true;
    }
    return false;
}


export default {verificarSistema};
