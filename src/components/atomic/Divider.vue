<script setup>
const props = defineProps({
    title: {
        type: String,
        required: false,
    },
});
</script>

<template lang="pug">
    .divider
        template(v-if='title') {{ title }}
        div.hr-container
            hr
</template>

<style lang="css" scoped>
.divider {
    font-weight: 900;
    color: var(--dodo-text-2);

    display: flex;
    align-items: center;

    gap: 10px;
    font-size: 12px;
}

.hr-container {
    flex-basis: 100%;
}
</style>