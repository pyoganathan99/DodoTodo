<script setup>
import TextField from './atomic/TextField.vue';
import Divider from './atomic/Divider.vue';
import Checkbox from './atomic/Checkbox.vue';

import { useTodoStore } from '../stores/todo.js';
import { computed } from 'vue';

const store = useTodoStore();

const props = defineProps({
    accent: {
        type: String,
        required: false,
        default: '#ffffff',
    },
    items: {
        type: Array,
        required: false,
        default: [{}],
    },
    category: {
        type: String,
        default: 'inbox',
    }
});

const items = computed(() => store.itemsInCategory(props.category));

function onSubmit(text) {
    store.addItem(props.category, {
        title: text,
    });
}
</script>

<template lang="pug">
    div.list
        .header
            h2.title {{ category }}
            TextField.text-field(@submit="onSubmit")
        .items
            TransitionGroup(name="fade")
                Checkbox(v-for="item in items" :label="item.title" :key="item.title")
</template>

<style lang="css" scoped>
.list {
    background-color: white;
    /* background-color: v-bind('background'); */
    border: solid 2px v-bind('accent');

    border-radius: 10px;

    height: 100%;
    overflow: auto;
    overscroll-behavior: none;

    position: relative;

    /* border: solid 1px #f0f0f0; */
}

.header {
    position: sticky;
    top: 0;

    padding: 10px 10px;

    background: #ffffff80;
    backdrop-filter: blur(10px) saturate(180%);
}

.text-field {
    margin-top: 5px;
}

.item-groups {
    display: grid;
    grid-template-columns: subgrid;
}

.item-group {
    margin-top: 10px;
}

.items {
    display: flex;
    flex-direction: column;
    gap: 4px;

    margin-top: 10px;
    padding: 10px 10px;
}

.fade-enter-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from {
  opacity: 0;
}
</style>