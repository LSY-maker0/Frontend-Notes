<template>
  <van-nav-bar title="食材识别" left-text="返回" left-arrow @click-left="onClickLeft" />

  <div class="pic">
    <van-uploader v-model="fileList" multiple :max-count="1" :preview-size="['9.16rem', '7.46rem']" />
    <!-- <van-button v-if="fileList.length > 0" type="primary" size="large" @click="onRecognize">开始识别</van-button> -->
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

// const onRecognize = async () => {
//   if (fileList.value.length > 0) {
//     const formData = new FormData();
//     formData.append('image', fileList.value[0].file);
//     const response = await fetch('/api/recognize', {
//       method: 'POST',
//       body: formData,
//     });
//     const result = await response.json();
//     console.log(result);
//   }
// }

</script>

<style lang="less" scoped>
.pic {
  margin: 0.42rem;
}
</style>