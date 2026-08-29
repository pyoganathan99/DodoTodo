<script setup>
import TextField from './components/atomic/TextField.vue';
import Board from './components/Board.vue';
</script>

<template lang="pug">
  div.main
    Board
</template>

<style lang="css" scoped>
.main {
  padding: 10px;

  height: 100vh;
  width: 100vw;

  /* background-color: var(--dodo-bg-2); */
  background-color: #f8f8f8;
}
</style>