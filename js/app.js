const eventos = [];

//funcao para adicionar evento
const addEvento = () => {
    const titulo = document.querySelector('#titulo').value.trim();
    const local = document.querySelector('#local').value.trim();
    const vagas = Number(document.querySelector('#vagas').value);
    const preco = Number(document.querySelector('#preco').value);
    const ativo = Boolean(document.querySelector('#ativo').checked);
    const data = document.querySelector('#data').value;

    //validações 
    if (!titulo || !local || isNaN(vagas) || isNaN(preco)) {
        alert('Preencha todos os campos obrigatórios!');
        return;
    }

    const evento = {
        titulo,
        local,
        vagas,
        preco,
        ativo: true,
        data: new Date(data),
    };

    eventos.push(evento);

    listarEventos();

    limparCampos();

}

const listarEventos = () => {
    const divListarEventos = document.querySelector('#listaEventos');
    divListarEventos.innerHTML =
        eventos.map((evento) => `
                <div class="evento">
                    <h3>${evento.titulo}</h3>
                    <p>Local: ${evento.local}</p>
                    <p>Vagas: ${evento.vagas}</p>
                    <p>Preço: R$ ${evento.preco.toFixed(2)}</p>
                   <p>Data: ${evento.data.toLocaleDateString()}</p>
                    <p>Status: ${evento.ativo ? "Ativo" : "Inativo"}</p>
                </div>
            `).join('');
};

const verificarAtivo = () => {
    const ativo = eventos.filter((evento) => evento.ativo);
    console.log('Eventos ativos:', ativo);
}

function limparCampos() {

    document.querySelector("#titulo").value = "";
    document.querySelector("#local").value = "";
    document.querySelector("#vagas").value = "";
    document.querySelector("#preco").value = "";
    document.querySelector("#data").value = "";
}

document.querySelector('#btnCadastrar').onclick = addEvento;