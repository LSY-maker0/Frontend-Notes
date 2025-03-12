<template>

</template>

<script setup>
import { list } from './bus.js'

const add = () => {
  list.push('child')
}
</script>

<style lang="css" scoped></style>