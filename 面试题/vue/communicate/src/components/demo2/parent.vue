<template>
  <input type="text" v-model="msg">
  <button @click="add">添加</button>
  <child :data="list"></child>
</template>

<script setup>
import Child from './child.vue';
import { ref } from 'vue'

const msg = ref('')
const data = ref('')

const list = ref(['html', 'css', 'js'])
const add = () => {
  data.value = msg.value
  list.value.push(data.value)
}
</script>

<style lang="css" scoped></style>