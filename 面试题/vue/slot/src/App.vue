<template>
  <layout>
    <template v-slot:head>你好</template>
  </layout>
</template>

<script setup>
import layout from './components/layout.vue'
import { ref } from 'vue'

const showSlot = ref(true)
</script>

<style lang="css" scoped></style>