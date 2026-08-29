<script setup>
const props = defineProps({
    label: {
        type: String,
        required: true,
    },
});
</script>

<template lang="pug">
    label
        input(type="checkbox")
        | {{ label }}
</template>

<style lang="css" scoped>
label {
    display: flex;
    gap: 4px;
}

label:has(input:checked) {
    text-decoration: line-through;
    color: var(--dodo-text-3);
}
</style>