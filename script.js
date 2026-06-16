const botao = document.getElementById("devil-trigger");
botao.addEventListener("click", function(){
    document.body.classList.toggle("devil-mode");
});
fetch("personagens.json")
    .then(resposta => resposta.json())
    .then(dados => {

        const resultado = document.getElementById("resultado");

        document.getElementById("dante").addEventListener("click", function() {

            resultado.innerHTML = `
                <h3>${dados[0].nome}</h3>
                <p>Arma: ${dados[0].arma}</p>
                <p>Estilo: ${dados[0].estilo}</p>
                <p>Jogo: ${dados[0].jogo}</p>
            `;

        });

    });
    fetch("personagens.json")
    .then(resposta => resposta.json())
    .then(dados => {

        const resultado = document.getElementById("resultado");

        document.getElementById("vergil").addEventListener("click", function() {

            resultado.innerHTML = `
                <h3>${dados[1].nome}</h3>
                <p>Arma: ${dados[1].arma}</p>
                <p>Estilo: ${dados[1].estilo}</p>
                <p>Jogo: ${dados[1].jogo}</p>
            `;

        });

    });
fetch("personagens.json")
    .then(resposta => resposta.json())
    .then(dados => {

        const resultado = document.getElementById("resultado");

        document.getElementById("nero").addEventListener("click", function() {

            resultado.innerHTML = `
                <h3>${dados[2].nome}</h3>
                <p>Arma: ${dados[2].arma}</p>
                <p>Estilo: ${dados[2].estilo}</p>
                <p>Jogo: ${dados[2].jogo}</p>
            `;

        });

    });
fetch("personagens.json")
    .then(resposta => resposta.json())
    .then(dados => {

        const resultado = document.getElementById("resultado");

        document.getElementById("v").addEventListener("click", function() {

            resultado.innerHTML = `
                <h3>${dados[3].nome}</h3>
                <p>Arma: ${dados[3].arma}</p>
                <p>Estilo: ${dados[3].estilo}</p>
                <p>Jogo: ${dados[3].jogo}</p>
            `;

        });

    });