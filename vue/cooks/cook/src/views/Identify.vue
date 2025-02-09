<template>
  <van-nav-bar title="食材识别" left-text="返回" left-arrow @click-left="onClickLeft" />

  <div class="pic">
    <van-uploader v-model="fileList" multiple :max-count="1" :preview-size="['9.16rem', '7.46rem']" />
  </div>
  <ingredients></ingredients>
</template>

<script setup>
import router from '@/router/index.js'
import ingredients from '@/components/ingredients.vue'
import { ref } from 'vue'

const onClickLeft = () => {
  router.back()
}

const fileList = ref([]);

</script>

<style lang="less" scoped>
.pic {
  margin: 0.42rem;
}
</style>