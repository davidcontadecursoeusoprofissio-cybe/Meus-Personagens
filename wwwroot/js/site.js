// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
site.js — animação de virar as páginas 

document.addEventListener("DOMContentLoaded", function () {

    // ABRIR A CAPA DO LIVRO
    const abrirLivro = document.getElementById("abrirLivro");
    const capaLivro = document.getElementById("capaLivro");
    const livroAberto = document.getElementById("livroAberto");

    if (abrirLivro) {
        abrirLivro.addEventListener("click", function () {
            capaLivro.classList.add("capa-aberta");

            setTimeout(function () {
                livroAberto.classList.add("livro-visivel");
            }, 400);
        });
    }

    // VIRAR AS PÁGINAS DO CADASTRO
    const folhas = document.querySelectorAll(".folha-form");

    let paginaAtual = 0;

    function mostrarPagina(indice, direcao) {

        if (indice < 0 || indice >= folhas.length) {
            return;
        }

        const paginaAntiga = folhas[paginaAtual];

        paginaAntiga.classList.remove("ativa");
        paginaAntiga.classList.add("saindo");

        setTimeout(function () {
            paginaAntiga.classList.remove("saindo");

            paginaAtual = indice;

            folhas[paginaAtual].classList.add("ativa");
            folhas[paginaAtual].classList.remove("saindo");

            folhas[paginaAtual].classList.add("entrando");

            setTimeout(function () {
                folhas[paginaAtual].classList.remove("entrando");
            }, 700);

        }, 350);
    }

    document.querySelectorAll("[data-next-page]").forEach(function (botao) {

        botao.addEventListener("click", function () {
            mostrarPagina(paginaAtual + 1, "frente");
        });

    });

    document.querySelectorAll("[data-prev-page]").forEach(function (botao) {

        botao.addEventListener("click", function () {
            mostrarPagina(paginaAtual - 1, "volta");
        });

    });

    // VIRADA AO NAVEGAR PARA OUTRA PÁGINA
    document.querySelectorAll("a[data-page-turn]").forEach(function (link) {

        link.addEventListener("click", function (evento) {

            if (evento.ctrlKey || evento.metaKey || evento.shiftKey ||
                evento.button !== 0) {
                return;
            }

            evento.preventDefault();

            const destino = link.href;

            sessionStorage.setItem("virarPagina", "1");

            document.body.classList.add("virada-saindo");

            setTimeout(function () {
                window.location.href = destino;
            }, 650);

        });

    });

    // VIRADA AO SALVAR FORMULÁRIOS
    document.querySelectorAll("form[data-page-turn-submit]").forEach(function (formulario) {

        formulario.addEventListener("submit", function (evento) {

            if (formulario.dataset.enviando === "true") {
                return;
            }

            evento.preventDefault();

            formulario.dataset.enviando = "true";

            sessionStorage.setItem("virarPagina", "1");

            document.body.classList.add("virada-saindo");

            setTimeout(function () {
                HTMLFormElement.prototype.submit.call(formulario);
            }, 650);

        });

    });

    // ANIMAÇÃO AO CHEGAR NA NOVA PÁGINA
    if (sessionStorage.getItem("virarPagina") === "1") {

        sessionStorage.removeItem("virarPagina");

        const livro = document.querySelector(
            ".livro, .livro-aberto"
        );

        if (livro) {
            livro.classList.add("pagina-entrada");
        }
    }

});