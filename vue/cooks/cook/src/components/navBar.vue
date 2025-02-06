<template>
  <van-tabbar v-model="active" route="true">
    <van-tabbar-item icon="home-o" to="/home">首页</van-tabbar-item>
    <van-tabbar-item icon="search" to="/menu">我的菜谱</van-tabbar-item>
    <van-tabbar-item icon="setting-o" to="/person">个人中心</van-tabbar-item>
    <van-tabbar-item icon="setting-o" to="/setting">设置</van-tabbar-item>
  </van-tabbar>

</template>

<script setup>
import { ref } from 'vue';

const active = ref(0);

</script>

<style lang="less" scoped></style>
