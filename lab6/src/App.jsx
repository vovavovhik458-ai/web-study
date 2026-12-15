import { useEffect, useRef, useState } from "react";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const STORAGE_KEY = "lab6-user";
const GSI_URL = "https://accounts.google.com/gsi/client";

// Фото и имя из профиля Google — недоверенные данные извне.
// Разрешаем только https-картинки.
function safePicture(url) {
    return typeof url === "string" && url.startsWith("https://") ? url : "";
}

// Google возвращает токен в формате JWT: header.payload.signature.
// Нам нужна только полезная нагрузка (payload) с данными пользователя.
function decodeToken(token) {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
        atob(base64)
            .split("")
            .map((char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))
            .join("")
    );
    return JSON.parse(json);
}

function loadUser() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch {
        return null;
    }
}

function App() {
    const buttonRef = useRef(null);
    const [user, setUser] = useState(loadUser);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!CLIENT_ID) {
            setMessage("Создайте файл .env.local и укажите в нём VITE_GOOGLE_CLIENT_ID");
            return;
        }

        const script = document.createElement("script");
        script.src = GSI_URL;
        script.async = true;

        script.onload = () => {
            window.google.accounts.id.initialize({
                client_id: CLIENT_ID,
                callback: onGoogleLogin
            });

            window.google.accounts.id.renderButton(buttonRef.current, {
                theme: "outline",
                size: "large",
                text: "signin_with",
                locale: "ru"
            });
        };

        script.onerror = () => setMessage("Не удалось загрузить скрипт Google");

        document.head.appendChild(script);

        return () => {
            script.remove();
        };
    }, []);

    function onGoogleLogin(response) {
        const profile = decodeToken(response.credential);
        const savedUser = {
            name: profile.name,
            email: profile.email,
            picture: safePicture(profile.picture)
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedUser));
        setUser(savedUser);
        setMessage("");
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
        setMessage("Вы вышли из аккаунта");

        if (window.google) {
            window.google.accounts.id.disableAutoSelect();
        }
    }

    return (
        <div className="page">
            <header>
                <p className="eyebrow">Лабораторная работа №6</p>
                <h1>SSO через Google</h1>
                <p className="lead">
                    Один вход через Google — и приложение получает имя, почту и фото пользователя.
                </p>
            </header>

            <main className="card">
                {user ? (
                    <div className="profile">
                        {user.picture && <img src={user.picture} alt="" width="72" height="72" />}
                        <div>
                            <h2>Вы вошли</h2>
                            <p>{user.name}</p>
                            <p className="muted">{user.email}</p>
                            <button type="button" onClick={logout}>
                                Выйти
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="login">
                        <h2>Вход</h2>
                        <p className="muted">Нажмите кнопку, чтобы войти через Google.</p>
                        <div ref={buttonRef} />
                        {message && <p className="message">{message}</p>}
                    </div>
                )}
            </main>

            <footer>
                Данные профиля хранятся в localStorage. Токен Google обрабатывается только в браузере.
            </footer>
        </div>
    );
}

export default App;
