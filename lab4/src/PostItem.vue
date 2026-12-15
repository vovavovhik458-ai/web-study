<script setup>
// Одна карточка поста.
// props — данные от родителя, emit — событие удаления.
defineProps({
    post: {
        type: Object,
        required: true
    },
    disabled: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(["delete"]);
</script>

<template>
    <li class="post">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
        <button type="button" :disabled="disabled" @click="emit('delete', post)">
            Удалить
        </button>
    </li>
</template>
