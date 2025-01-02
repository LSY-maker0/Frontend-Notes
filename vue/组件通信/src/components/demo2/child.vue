<template>
  <div>
    <div>
      <input type="text" v-model="inputValue">
      <button @click="add">添加</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const inputValue = ref('')

const emit = defineEmits(['adds']) // 定义一个事件
const add = () => {
  emit('adds', inputValue.value) // 发布事件
  inputValue.value = ''  // 清空输入框
}
</script>

<style lang="scss" scoped></style>