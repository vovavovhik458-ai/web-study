// Лабораторная работа №2
// HTML5 + CSS3 + JavaScript + Ajax
// Данные берутся с https://jsonplaceholder.typicode.com/

const API = "https://jsonplaceholder.typicode.com";

const form = document.getElementById("post-form");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const statusLine = document.getElementById("status");
const reloadButton = document.getElementById("reload");
const list = document.getElementById("posts");

// Ajax-запрос через XMLHttpRequest.
// callback получает два аргумента: ошибка (или null) и данные ответа.
function ajax(method, url, data, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, API + url, true);

    if (data) {
        xhr.setRequestHeader("Content-Type", "application/json");
    }

    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            const answer = xhr.responseText ? JSON.parse(xhr.responseText) : null;
            callback(null, answer);
        } else {
            callback("Ошибка сервера: " + xhr.status, null);
        }
    };

    xhr.onerror = () => callback("Нет соединения с сервером", null);

    xhr.send(data ? JSON.stringify(data) : null);
}

function setStatus(text, isError = false) {
    statusLine.textContent = text;
    statusLine.classList.toggle("error", isError);
}

// Показываем один пост в списке
function showPost(post, toTop = false) {
    const item = document.createElement("li");
    item.className = "post";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Удалить";
    button.onclick = () => deletePost(post.id, item, button);

    item.append(title, body, button);

    if (toTop) {
        list.prepend(item);
    } else {
        list.append(item);
    }
}

// GET: загрузить список постов
function loadPosts() {
    setStatus("Загрузка...");
    reloadButton.disabled = true;

    ajax("GET", "/posts?_limit=10", null, (error, posts) => {
        reloadButton.disabled = false;

        if (error) {
            setStatus(error, true);
            return;
        }

        list.innerHTML = "";
        posts.forEach(showPost);
        setStatus("Загружено постов: " + posts.length);
    });
}

// POST: добавить пост из формы
form.onsubmit = (event) => {
    event.preventDefault();

    const post = {
        title: titleInput.value.trim(),
        body: bodyInput.value.trim(),
        userId: 1
    };

    setStatus("Отправка...");

    ajax("POST", "/posts", post, (error, created) => {
        if (error) {
            setStatus(error, true);
            return;
        }

        // Новый пост ставим в начало списка
        showPost(created, true);
        form.reset();
        setStatus("Пост добавлен, id = " + created.id);
    });
};

// DELETE: удалить пост
function deletePost(id, item, button) {
    setStatus("Удаление...");
    button.disabled = true;

    ajax("DELETE", "/posts/" + id, null, (error) => {
        if (error) {
            button.disabled = false;
            setStatus(error, true);
            return;
        }

        item.remove();
        setStatus("Пост " + id + " удалён");
    });
}

reloadButton.onclick = loadPosts;

// Старт
loadPosts();
