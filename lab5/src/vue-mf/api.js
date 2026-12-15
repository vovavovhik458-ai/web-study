const API = "https://jsonplaceholder.typicode.com";

// Общая функция для запросов к JSONPlaceholder через fetch.
// Возвращает Promise: при ошибке HTTP выбрасывает исключение.
export async function request(path, method = "GET", body = null) {
    const response = await fetch(API + path, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined
    });

    if (!response.ok) {
        throw new Error("Ошибка сервера: " + response.status);
    }

    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

export function getPosts(limit) {
    return request("/posts?_limit=" + limit);
}

export function createPost(post) {
    return request("/posts", "POST", post);
}

export function deletePost(id) {
    return request("/posts/" + id, "DELETE");
}
