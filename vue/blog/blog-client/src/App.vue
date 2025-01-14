<template>
  <div>

    <Head></Head>
    <router-view></router-view>
    <Foot></Foot>
  </div>
</template>

<script setup>
import Head from '@/components/Head.vue'
import Foot from '@/components/Foot.vue'
</script>

<style lang="less" scoped></style>