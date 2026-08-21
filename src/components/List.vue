<script setup>
import TextField from './atomic/TextField.vue';
import Divider from './atomic/Divider.vue';
import Checkbox from './atomic/Checkbox.vue';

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
});
</script>

<template lang="pug">
    div.list
        .header
            h2.title Inbox
            TextField.text-field
        .items
            Checkbox(v-for="item in items" :key="item.id" label="hi")
</template>

<style lang="css" scoped>
.list {
    background-color: white;
    /* background-color: v-bind('background'); */
    border: solid 2px v-bind('accent');

    border-radius: 10px;

    padding: 10px 10px;

    height: 100%;
    overflow: auto;
    overscroll-behavior: none;

    position: relative;

    /* border: solid 1px #f0f0f0; */
}

.header {
    position: sticky;
    top: 0;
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
}
</style>