"use strict";

const menuMobile = document.getElementById("menuMobile");
const menu = document.getElementById("menu");

if (menuMobile && menu) {

    menuMobile.addEventListener("click", () => {

        menu.classList.toggle("ativo");
        menuMobile.classList.toggle("ativo");

        const menuAberto = menu.classList.contains("ativo");

        menuMobile.setAttribute(
            "aria-expanded",
            menuAberto
        );

    });


    const linksMenu = menu.querySelectorAll("a");

    linksMenu.forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("ativo");
            menuMobile.classList.remove("ativo");

            menuMobile.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}