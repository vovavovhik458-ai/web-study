import { useEffect, useRef, useState } from "react";
import { getPosts, createPost, deletePost } from "./api.js";
import PostForm from "./PostForm.jsx";
import PostItem from "./PostItem.jsx";

const LIMIT = 10;

export default function App() {
    const [posts, setPosts] = useState([]);
    const [status, setStatus] = useState("Загрузка...");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    // Счётчик для ключей новых постов: JSONPlaceholder всегда возвращает id = 101,
    // поэтому для списка нужен свой уникальный ключ.
    const localId = useRef(0);

    // Загрузка списка постов
    async function loadPosts() {
        setBusy(true);
        setError("");
        setStatus("Загрузка...");

        try {
            const data = await getPosts(LIMIT);
            setPosts(data.map((post) => ({ ...post, key: "api-" + post.id })));
            setStatus("Загружено постов: " + data.length);
        } catch (e) {
            setError(e.message);
            setStatus("");
        } finally {
            setBusy(false);
        }
    }

    // Загружаем один раз при открытии страницы
    useEffect(() => {
        loadPosts();
    }, []);

    // Добавление поста
    async function handleCreate(post) {
        setBusy(true);
        setError("");
        setStatus("Отправка...");

        try {
            const created = await createPost(post);
            localId.current += 1;
            // Новый пост показываем первым в списке
            setPosts((old) => [{ ...created, key: "new-" + localId.current }, ...old]);
            setStatus("Пост добавлен, id = " + created.id);
        } catch (e) {
            setError(e.message);
            setStatus("");
        } finally {
            setBusy(false);
        }
    }

    // Удаление поста
    async function handleDelete(post) {
        setBusy(true);
        setError("");
        setStatus("Удаление...");

        try {
            await deletePost(post.id);
            setPosts((old) => old.filter((item) => item.key !== post.key));
            setStatus("Пост " + post.id + " удалён");
        } catch (e) {
            setError(e.message);
            setStatus("");
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="page">
            <header>
                <h1>Посты с JSONPlaceholder</h1>
                <p>Микрофронтенд React (лабораторная №3)</p>
            </header>

            <main>
                <PostForm onSubmit={handleCreate} disabled={busy} />

                <div className="toolbar">
                    <p className={error ? "status error" : "status"}>{error || status}</p>
                    <button type="button" onClick={loadPosts} disabled={busy}>
                        Обновить
                    </button>
                </div>

                <ul className="posts">
                    {posts.map((post) => (
                        <PostItem key={post.key} post={post} onDelete={handleDelete} disabled={busy} />
                    ))}
                </ul>
            </main>
        </div>
    );
}
