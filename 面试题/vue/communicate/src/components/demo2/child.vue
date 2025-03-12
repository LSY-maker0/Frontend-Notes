<template>
  <ul>
    <li v-for="item in props.data">{{ item }}</li>
  </ul>
</template>

<script setup>
const props = defineProps({
  data: {
    type: String,
    default: ''
  }
})

console.log(props.data);

</script>

<style lang="css" scoped></style>