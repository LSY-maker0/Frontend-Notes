<template>
  <van-nav-bar title="烹饪步骤" left-text="返回" left-arrow @click-left="() => { router.back() }" />
  <div class="main">
    <foodStep></foodStep>
  </div>
</template>

<script setup>
import foodStep from '@/components/foodStep.vue'
import router from '@/router/index.js'
</script>

<style lang="less" scoped>
.main {
  background-color: #F0F1F2; // 设置整个页面的背景颜色
  min-height: 100vh; // 确保有足够的高度覆盖整个视口
}
</style>