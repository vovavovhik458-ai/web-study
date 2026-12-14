import { useState } from "react";

// Форма добавления поста.
// Данные хранятся в состоянии компонента, отправка — через onSubmit.
export default function PostForm({ onSubmit, disabled }) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const newTitle = title.trim();
        const newBody = body.trim();

        if (!newTitle || !newBody) {
            return;
        }

        onSubmit({ title: newTitle, body: newBody, userId: 1 });
        setTitle("");
        setBody("");
    }

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <h2>Добавить пост</h2>

            <input
                type="text"
                placeholder="Заголовок"
                maxLength={100}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
            />

            <textarea
                rows={3}
                placeholder="Текст поста"
                maxLength={500}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                required
            />

            <button type="submit" disabled={disabled}>
                Добавить
            </button>
        </form>
    );
}
