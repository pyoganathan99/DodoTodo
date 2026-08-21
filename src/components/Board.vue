<script setup>
import List from './List.vue';
</script>

<template lang="pug">
    div.grid
        List(accent="#C8A2C8")
        List(accent="#A0c3d2")
        List
        List
        List
        List
        List(accent="#fdba9c")
        //- List
        //- List
        //- List
        //- List
        //- List
</template>

<style lang="css">
.grid {
    height: 100%;
    width: 100%;

    display: grid;
    /* grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); */
    grid-template-columns: repeat(6, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 10px;
}

.grid > :last-child {
    grid-area: 2 / 4 / 2 / 7;
}

.grid > :nth-child(-n + 3) {
    grid-row: span 2;
}
</style>