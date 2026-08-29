<script setup>
import { ref } from 'vue';

const emit = defineEmits(['submit']);
const text= ref('');

function handleEnter() {
    emit('submit', text.value);
    text.value = '';
}
</script>

<template lang="pug">
    input(placeholder='Add items' @keyup.enter="handleEnter" v-model="text")
</template>

<style lang="css" scoped>
input {
    background-color: var(--dodo-bg-input);

    padding: 4px;
    border-radius: 4px;

    width: 100%;
}

input:focus-visible {
    outline: none;
}
</style>