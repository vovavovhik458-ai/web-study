<script setup>
import { onMounted, ref } from "vue";
import { getPosts, createPost, deletePost } from "./api.js";
import PostForm from "./PostForm.vue";
import PostItem from "./PostItem.vue";

const LIMIT = 10;

const posts = ref([]);
const status = ref("Загрузка...");
const error = ref("");
const busy = ref(false);

// Счётчик для ключей новых постов: JSONPlaceholder всегда возвращает id = 101,
// поэтому для списка нужен свой уникальный ключ.
let localId = 0;

// Загрузка списка постов
async function loadPosts() {
    busy.value = true;
    error.value = "";
    status.value = "Загрузка...";

    try {
        const data = await getPosts(LIMIT);
        posts.value = data.map((post) => ({ ...post, key: "api-" + post.id }));
        status.value = "Загружено постов: " + data.length;
    } catch (e) {
        error.value = e.message;
        status.value = "";
    } finally {
        busy.value = false;
    }
}

// Загружаем один раз при открытии страницы
onMounted(loadPosts);

// Добавление поста
async function handleCreate(post) {
    busy.value = true;
    error.value = "";
    status.value = "Отправка...";

    try {
        const created = await createPost(post);
        localId += 1;
        // Новый пост показываем первым в списке
        posts.value = [{ ...created, key: "new-" + localId }, ...posts.value];
        status.value = "Пост добавлен, id = " + created.id;
    } catch (e) {
        error.value = e.message;
        status.value = "";
    } finally {
        busy.value = false;
    }
}

// Удаление поста
async function handleDelete(post) {
    busy.value = true;
    error.value = "";
    status.value = "Удаление...";

    try {
        await deletePost(post.id);
        posts.value = posts.value.filter((item) => item.key !== post.key);
        status.value = "Пост " + post.id + " удалён";
    } catch (e) {
        error.value = e.message;
        status.value = "";
    } finally {
        busy.value = false;
    }
}
</script>

<template>
    <div class="page">
        <header>
            <h1>Посты с JSONPlaceholder</h1>
            <p>Микрофронтенд Vue (лабораторная №4)</p>
        </header>

        <main>
            <PostForm :disabled="busy" @submit="handleCreate" />

            <div class="toolbar">
                <p class="status" :class="{ error: error }">{{ error || status }}</p>
                <button type="button" :disabled="busy" @click="loadPosts">Обновить</button>
            </div>

            <ul class="posts">
                <PostItem
                    v-for="post in posts"
                    :key="post.key"
                    :post="post"
                    :disabled="busy"
                    @delete="handleDelete"
                />
            </ul>
        </main>
    </div>
</template>
