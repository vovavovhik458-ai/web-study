import { createApp } from "vue";
import App from "./App.vue";

let app = null;

// Функции жизненного цикла Single-SPA:
// bootstrap — подготовка, mount — показать, unmount — убрать приложение.
export async function bootstrap() {}

export async function mount({ domElement }) {
    app = createApp(App);
    app.mount(domElement);
}

export async function unmount() {
    app.unmount();
    app = null;
}
