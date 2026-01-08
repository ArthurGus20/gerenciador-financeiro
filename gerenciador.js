
let transacoes = [];


function carregarDados() {
    const dadosSalvos = localStorage.getItem("minhaCarteira");
    if (dadosSalvos) {
        transacoes = JSON.parse(dadosSalvos);
    }
    atualizarTela();
}


function salvarNoNavegador() {
    localStorage.setItem("minhaCarteira", JSON.stringify(transacoes));
}

function AdicionarEntrada() {

    const inputDesc = document.querySelector('#descricao');
    const inputValor = document.querySelector('#valorTransacao');

    const desc = inputDesc.value;
    const valor = Number(inputValor.value);

    if (desc === "" || valor <= 0) {
        alert("Por favor, preencha a descrição e um valor válido!");
        return;
    }

    const transacao = {
        id: Date.now(), 
        texto: desc,
        valor: valor,
        tipo: 'entrada'
    };

    transacoes.push(transacao);
    salvarNoNavegador();
    atualizarTela();


    inputDesc.value = "";
    inputValor.value = "";
    inputDesc.focus();
}

function AdicionarSaida() {

    const inputDesc = document.querySelector('#descricao');
    const inputValor = document.querySelector('#valorTransacao');

    const desc = inputDesc.value;
    const valor = Number(inputValor.value);

    if (desc === "" || valor <= 0) {
        alert("Por favor, preencha a descrição e um valor válido!");
        return;
    }

    const transacao = {
        id: Date.now(),
        texto: desc,
        valor: valor,
        tipo: 'saida'
    };

    transacoes.push(transacao);
    salvarNoNavegador();
    atualizarTela();

    inputDesc.value = "";
    inputValor.value = "";
    inputDesc.focus();
}


function removerTransacao(id) {

    transacoes = transacoes.filter(item => item.id !== id);
    salvarNoNavegador();
    atualizarTela();
}

function atualizarTela() {
    const ulEntrada = document.querySelector('#listaEntrada');
    const ulSaida = document.querySelector('#listaSaida');
    
    ulEntrada.innerHTML = '';
    ulSaida.innerHTML = '';
    
    transacoes.forEach(transferencia => {
        if (transferencia.tipo === 'entrada') {
            const li = document.createElement('li');
            
            li.innerHTML = `${transferencia.texto}: R$ ${transferencia.valor.toFixed(2)} <button class="btn-delete" onclick="removerTransacao(${transferencia.id})" style="color:red; margin-left:10px; cursor:pointer;">X</button>`;
            ulEntrada.appendChild(li);
        } else if (transferencia.tipo === 'saida') {
            const li = document.createElement('li');
            li.innerHTML = `${transferencia.texto}: R$ ${transferencia.valor.toFixed(2)} <button class="btn-delete" onclick="removerTransacao(${transferencia.id})" style="color:red; margin-left:10px; cursor:pointer;">X</button>`;
            ulSaida.appendChild(li);
        }
    });
    
    calcularSaldos();
}

function calcularSaldos() {
    const valorEntrada = transacoes.filter(e => e.tipo === 'entrada').reduce((acc, curr) => acc + curr.valor, 0);
    const valorSaida = transacoes.filter(e => e.tipo === 'saida').reduce((acc, curr) => acc + curr.valor, 0);
    const saldoTotal = valorEntrada - valorSaida;

    document.querySelector('#valorEntrada').innerText = `R$ ${valorEntrada.toFixed(2)}`;
    document.querySelector('#valorSaida').innerText = `R$ ${valorSaida.toFixed(2)}`;
    

    const elementoSaldo = document.querySelector('#valorSaldo');
    elementoSaldo.innerText = `R$ ${saldoTotal.toFixed(2)}`;
    
    if (saldoTotal < 0) {
        elementoSaldo.style.color = 'red';
    } else {
        elementoSaldo.style.color = 'green';
    }
}

carregarDados();