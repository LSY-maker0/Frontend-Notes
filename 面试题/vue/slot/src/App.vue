<template>
  <layout>
    <template v-slot:head="props">
      <div>{{ props.user.name }}</div>
    </template>
  </layout>
</template>

<script setup>
import layout from './components/layout.vue'
</script>

<style lang="css" scoped></style>