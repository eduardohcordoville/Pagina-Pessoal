// troca o texto do paragrafo "teste"
function myFunction() {
    document.getElementById("teste").innerHTML = "Paragrafo Alterado";
}

// texto que aparece quando a pagina abre
document.getElementById("demo").innerText = "Meu JavaScript";

// troca o texto do paragrafo "demo"
function mudarDemo() {
    document.getElementById("demo").innerHTML = "mudança";
}

// troca a imagem do anime
function alterarImagem() {
    let imagem = document.getElementById("imagem");
    imagem.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsRd9zx6XXn3czkOxGeVty14a0yCLQWf2CIar0NYB1c7iz63luhtH8Gbj-&s=10";
}

// o document.write apaga a pagina toda, por isso o link pra voltar
function myFunction2() {
    return "<h2>Você apertou o botão!</h2><a href='' onclick='location.reload()'>Voltar para a página</a>";
}

function mostrarAlerta() {
    alert("Alerta de teste!");
}

function imprimirPagina() {
    window.print();
}


// ---------- JSON ----------

// pega o que foi preenchido no formulario e transforma em json
function gerarJSON() {
    // checkboxes marcados
    let interesses = [];
    let marcados = document.querySelectorAll('input[name="interesses"]:checked');
    marcados.forEach(function (c) {
        interesses.push(c.value);
    });

    // radio marcado, se nao tiver nenhum fica null
    let radio = document.querySelector('input[name="origem"]:checked');
    let origem = null;
    if (radio) {
        origem = radio.value;
    }

    // a senha nao entra no json
    let objeto = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        interesses: interesses,
        origem: origem,
        mensagem: document.getElementById("mensagem").value
    };

    // objeto -> texto json
    document.getElementById("json").value = JSON.stringify(objeto, null, 2);
}

// pega o json da caixa e transforma de volta em objeto
function converterJSON() {
    let texto = document.getElementById("json").value;
    let resultado = document.getElementById("resultado");

    try {
        // texto json -> objeto
        let dados = JSON.parse(texto);
        resultado.textContent = "const dados = " + JSON.stringify(dados, null, 2) + ";\n\n" +
                                "dados.nome -> " + dados.nome;
    } catch (erro) {
        resultado.textContent = "JSON inválido: " + erro.message;
    }
}

// baixa o json da caixa como arquivo
function baixarJSON() {
    let texto = document.getElementById("json").value;

    if (texto === "") {
        alert("Gere o JSON primeiro.");
        return;
    }

    let arquivo = new Blob([texto], { type: "application/json" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(arquivo);
    link.download = "dados.json";
    link.click();
}


// le um arquivo .json escolhido pelo usuario, joga na caixa e converte
function carregarJSON(evento) {
    let arquivo = evento.target.files[0];

    if (!arquivo) {
        return;
    }

    let leitor = new FileReader();

    leitor.onload = function () {
        // joga o conteudo do arquivo na caixa de texto
        document.getElementById("json").value = leitor.result;

        // reaproveita a funcao que ja existe pra gerar o resultado
        converterJSON();
    };

    leitor.onerror = function () {
        document.getElementById("resultado").textContent = "Erro ao ler o arquivo.";
    };

    leitor.readAsText(arquivo);

    // limpa o input pra poder escolher o mesmo arquivo de novo
    evento.target.value = "";
}
