const cpfCliente = {
    "12345678900": {nome: "Pedro", saldo: 1000},
    "56789012345": {nome: "Maria", saldo: 2000}
}

function buscarCliente(cpf) {
    const cliente = cpfCliente[cpf];
    if (cliente) {
        return `Cliente encontrado: ${cliente.nome}`;
    }
    return "Cliente não encontrado";
}

console.log(buscarCliente("12345678900"));

function buscarSaldo(cpf) {
    const saldoCliente = cpfCliente[cpf];
    if (saldoCliente) {
        return `Saldo do cliente: R$ ${saldoCliente.saldo}`;
    }
    return "Cliente não encontrado";
}

console.log(buscarCliente("56789012345"));
console.log(buscarSaldo("56789012345"));

// resolver a duplicação do nome do cliente Maria e Pedro que sai no terminal;