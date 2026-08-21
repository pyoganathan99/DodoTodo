<script setup>

</script>

<template lang="pug">
    input(placeholder='Add items')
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