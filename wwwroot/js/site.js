// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.




document.addEventListener("DOMContentLoaded", function () {

    // ABRIR A CAPA DO LIVRO
    const abrirLivro = document.getElementById("abrirLivro");
    const capaLivro = document.getElementById("capaLivro");
    const livroAberto = document.getElementById("livroAberto");

    if (abrirLivro && capaLivro && livroAberto) {
        abrirLivro.addEventListener("click", function () {
            capaLivro.classList.add("capa-aberta");

            setTimeout(function () {
                livroAberto.classList.add("livro-visivel");
            }, 400);
        });
    }

    // NAVEGAÇÃO DAS FOLHAS DO CADASTRO
    const folhas = document.querySelectorAll(".livro-cadastro .folha-form");

    if (folhas.length > 0) {
        let paginaAtual = 0;

        function mostrarPagina(indice) {
            folhas.forEach(function (folha, i) {
                folha.classList.remove("ativa", "entrando", "saindo");

                if (i === indice) {
                    folha.classList.add("ativa", "entrando");
                }
            });

            paginaAtual = indice;
        }

        mostrarPagina(0);

        document.querySelectorAll("[data-next-page]").forEach(function (botao) {
            botao.addEventListener("click", function () {
                if (paginaAtual < folhas.length - 1) {
                    mostrarPagina(paginaAtual + 1);
                }
            });
        });

        document.querySelectorAll("[data-prev-page]").forEach(function (botao) {
            botao.addEventListener("click", function () {
                if (paginaAtual > 0) {
                    mostrarPagina(paginaAtual - 1);
                }
            });
        });
    }

    // TRANSIÇÃO ENTRE PÁGINAS
    document.querySelectorAll("[data-page-turn]").forEach(function (link) {
        link.addEventListener("click", function () {
            sessionStorage.setItem("virarPagina", "1");
            document.body.classList.add("virada-saindo");
        });
    });

    // ANIMAÇÃO AO ENVIAR FORMULÁRIO
    document.querySelectorAll("form[data-page-turn-submit]").forEach(function (formulario) {
        formulario.addEventListener("submit", function (event) {

            if (!formulario.checkValidity()) {
                return;
            }

            if (formulario.dataset.enviando === "true") {
                return;
            }

            event.preventDefault();

            formulario.dataset.enviando = "true";

            sessionStorage.setItem("virarPagina", "1");
            document.body.classList.add("virada-saindo");

            setTimeout(function () {
                formulario.submit();
            }, 650);
        });
    });

    // ANIMAÇÃO AO CHEGAR EM OUTRA PÁGINA
    if (sessionStorage.getItem("virarPagina") === "1") {
        document.body.classList.add("pagina-entrada");
        sessionStorage.removeItem("virarPagina");
    }

});













