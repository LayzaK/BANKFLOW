import {verificarSistema} from './verificasistema.js';

function processar_faturamento(valor_total, taxa_extra){
    if (verificarSistema() == true) {
        return valor_total + taxa_extra;
    }
    return "Servidor offline - Não é possível processar o faturamento";
}
git statu
// Exemplo de uso
let valor_total = 1000;
let taxa_extra = 50;
let resultado = processar_faturamento(valor_total, taxa_extra);
console.log(resultado);
