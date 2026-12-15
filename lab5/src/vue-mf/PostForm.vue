<script setup>
import { ref } from "vue";

// Форма добавления поста.
// Поля связаны с состоянием через v-model, отправка — через событие submit.
defineProps({
    disabled: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(["submit"]);

const title = ref("");
const body = ref("");

function handleSubmit() {
    const newTitle = title.value.trim();
    const newBody = body.value.trim();

    if (!newTitle || !newBody) {
        return;
    }

    emit("submit", { title: newTitle, body: newBody, userId: 1 });

    title.value = "";
    body.value = "";
}
</script>

<template>
    <form class="post-form" @submit.prevent="handleSubmit">
        <h2>Добавить пост</h2>

        <input v-model="title" type="text" placeholder="Заголовок" maxlength="100" required>

        <textarea v-model="body" rows="3" placeholder="Текст поста" maxlength="500" required></textarea>

        <button type="submit" :disabled="disabled">Добавить</button>
    </form>
</template>
