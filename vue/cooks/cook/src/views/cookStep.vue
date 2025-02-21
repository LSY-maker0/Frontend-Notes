<template>
  <van-nav-bar title="烹饪步骤" left-text="返回" left-arrow @click-left="() => { router.back() }" />
  <div class="main">
    <foodStep></foodStep>
  </div>
  <van-button @click="add" type="primary" size="large">添加到我的食谱</van-button>
</template>

<script setup>
import foodStep from '@/components/foodStep.vue'
import router from '@/router/index.js'
import { isLogin } from '@/utils/isLogin.js'
import { showSuccessToast, showToast } from 'vant';


const add = () => {
  // 向后端发送一个请求，用户的 id
  // 登录问题
  // 跳去登录页面
  if (isLogin()) {

  } else {
    router.push({ path: '/login' })
    showToast('请先登录')
  }


}
</script>

<style lang="less" scoped>
.main {
  background-color: #F0F1F2; // 设置整个页面的背景颜色
  min-height: 100vh; // 确保有足够的高度覆盖整个视口
}
</style>