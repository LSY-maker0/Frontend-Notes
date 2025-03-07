<template>
  <van-nav-bar title="食材识别" left-text="返回" left-arrow @click-left="onClickLeft" />

  <div class="pic">
    <van-uploader v-model="fileList" multiple :max-count="1" :preview-size="['9.16rem', '7.46rem']"
      @change="handleFileChange(fileList)" :after-read="handleAfterRead" />
    <van-button v-if="fileList.length > 0 && !loading && !result" type="primary" size="large"
      @click="onRecognize">开始识别</van-button>
    <van-loading type="spinner" vertical size="36px" v-if="loading">识别中...</van-loading>

  </div>
  <ingredients v-if="result" :data="resultData" />
  <!-- <ingredients></ingredients> -->
</template>

<script setup>
import router from '@/router/index.js'
import ingredients from '@/components/ingredients.vue'
import { ref } from 'vue'
import { main } from '@/utils/foodRecognize.js'
import { showSuccessToast } from 'vant'
import axios from 'axios'

const onClickLeft = () => {
  router.back()
}

const fileList = ref([]);
const result = ref(false);
const loading = ref(false);
const resultData = ref(null);

// 将文件转换为Base64
function getBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// 当文件列表发生变化时调用此函数
const handleFileChange = (files) => {
  if (files.length === 0) {
    // 如果文件列表为空，则重置所有状态
    result.value = false;
    loading.value = false;
    resultData.value = null;
  }
}

// 处理文件读取完成后的逻辑，确保在识别过程中不触发
const handleAfterRead = (file) => {
  if (!loading.value) {
    fileList.value = [file];
  }
}


const onRecognize = async () => {
  if (fileList.value.length > 0) {
    loading.value = true;
    try {
      // 获取Base64编码的图片数据
      const base64Image = await getBase64(fileList.value[0].file);

      // 调用main函数并传入Base64图像数据
      const res = await main(base64Image);

      // 假设res是一个包含多余标记的JSON字符串
      let jsonString = res;

      // 去除```json开头和结尾的```以及换行符
      jsonString = jsonString.replace(/^```json\s*|\s*```\s*$/g, '').trim();

      // 将清理后的字符串解析为JSON对象
      const data = JSON.parse(jsonString);

      console.log(data); // 现在data是一个JavaScript对象
      for (let i = 0; i < data.recommend.length; i++) {
        // console.log(data.recommend[i].name);

        let imgUrl = await generateImg(`${data.recommend[i].name}`)
        data.recommend[i].image = imgUrl
      }
      resultData.value = data;
      loading.value = false;
      showSuccessToast('识别完成')
      result.value = true;
    } catch (error) {
      console.error('There was an error uploading the image!', error);
    }
  }
}

async function generateImg(msg) {
  try {
    const response = await axios.post('https://open.bigmodel.cn/api/paas/v4/images/generations', {
      model: 'cogview-3-flash',
      prompt: `${msg}`,
    }, {
      headers: {
        'Authorization': 'b72aef143aa04df5926766760d422d49.DnNbKZcDbEEN3AiQ',
        'Content-Type': 'application/json'
      }
    });
    console.log(response.data.data[0].url);
    return response.data.data[0].url;
  } catch (error) {
    if (error.response) {
      // 请求已发出，但服务器响应的状态码不在 2xx 范围内
      console.error('Error data:', error.response.data);
      console.error('Error status:', error.response.status);
      console.error('Error headers:', error.response.headers);
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('Error request:', error.request);
    } else {
      // 发生在设置请求时触发的错误
      console.error('Error message:', error.message);
    }
    throw error; // 抛出错误，以便调用者可以进一步处理
  }
}

</script>

<style lang="less" scoped>
.pic {
  margin: 0.42rem;
}

/* 当loading为true时，禁用uploader */
.disabled .van-uploader__wrapper {
  display: none; // 隐藏整个uploader区域
}

/* 或者使用pointer-events: none来禁止点击 */
.disabled .van-uploader__input-wrapper {
  pointer-events: none;
  opacity: 0.5; // 可选：降低透明度以示不可用
}
</style>