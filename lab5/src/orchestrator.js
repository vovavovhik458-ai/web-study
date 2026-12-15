import { addErrorHandler, navigateToUrl, registerApplication, start } from "single-spa";

// Регистрируем два микрофронтенда: React на /react и Vue на /vue.
export function startMicrofrontends() {
    const domElement = document.getElementById("microfrontend");

    registerApplication({
        name: "react-app",
        app: () => import("./react-mf/main.jsx"),
        activeWhen: (location) => location.pathname === "/react",
        customProps: { domElement }
    });

    registerApplication({
        name: "vue-app",
        app: () => import("./vue-mf/main.js"),
        activeWhen: (location) => location.pathname === "/vue",
        customProps: { domElement }
    });

    // Переходы по меню без перезагрузки страницы
    document.querySelectorAll("nav a").forEach((link) => {
        link.addEventListener("click", navigateToUrl);
    });

    function updatePage() {
        const path = location.pathname;

        document.querySelectorAll("nav a").forEach((link) => {
            if (link.getAttribute("href") === path) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        const message = document.getElementById("home-message");
        if (path === "/") {
            message.textContent = "Добро пожаловать! Выберите приложение в меню.";
            message.hidden = false;
        } else if (path !== "/react" && path !== "/vue") {
            message.textContent = "Страница не найдена. Выберите приложение в меню.";
            message.hidden = false;
        } else {
            message.hidden = true;
        }
    }

    window.addEventListener("single-spa:routing-event", updatePage);
    addErrorHandler(() => {
        const message = document.getElementById("home-message");
        message.textContent = "Не удалось загрузить приложение. Обновите страницу.";
        message.hidden = false;
    });

    start({ urlRerouteOnly: true });
    updatePage();
}
