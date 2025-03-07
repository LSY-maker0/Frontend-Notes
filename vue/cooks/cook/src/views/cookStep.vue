<template>
  <van-nav-bar title="烹饪步骤" left-text="返回" left-arrow @click-left="() => { router.back() }" />
  <div v-if="display" class="inputCook">
    <div class="pic">
      <img src="../assets/inputCook.png" alt="">
    </div>
    <input type="text" placeholder="请输入菜品名称" v-model="dishName">
    <van-button class="btn" type="primary" color="#FF6B6B" @click="cookStep">开始生成</van-button>
  </div>
  <div v-else class="main">
    <foodStep :msg="data"></foodStep>
    <van-button v-debounce="add" type="primary" size="large">添加到我的食谱</van-button>
  </div>
</template>

<script setup>
import foodStep from '@/components/foodStep.vue'
import router from '@/router/index.js'
import { isLogin } from '@/utils/isLogin.js'
import { showSuccessToast, showToast, showLoadingToast, closeToast, showFailToast } from 'vant';
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { generateStep, addCook } from '@/api'
import axios from 'axios'

const route = useRoute()
const dishName = ref('')
const display = ref(true)
const data = ref(null)

// 检查是否通过路径或查询参数传递了菜名
onMounted(() => {
  const passedDishName = route.query.dishName;
  if (passedDishName) {
    dishName.value = decodeURIComponent(passedDishName); // 解码可能的URL编码
    cookStep(); // 自动调用方法开始生成步骤
  }
});

const cookStep = async () => {
  // 显示加载中的提示
  showLoadingToast({
    message: 'AI生成步骤中',
    duration: 0
  });

  try {
    const result = await generateStep(dishName.value);
    // console.log(result.msg);
    console.log(result);


    const res = JSON.parse(result.msg)
    console.log(res);
    let imgurl = await generateImg(`${res.name}`)
    console.log(imgurl);

    res.image = imgurl
    for (let i = 0; i < res.steps.length; i++) {
      console.log(111);
      console.log(res.steps[i].name);

      const imgUrl = await generateImg(`${res.steps[i].description}`)
      console.log(imgUrl);

      res.steps[i].image_url = imgUrl
    }

    if (res) {
      closeToast();
      data.value = res;
      display.value = false;
      // 请求成功后显示成功的提示
      showSuccessToast('生成步骤成功');
    } else {
      // 如果没有返回有效的数据，显示错误信息
      showToast('未能获取到烹饪步骤，请稍后再试');
    }
  } catch (error) {
    // 请求失败时显示错误信息
    console.error('请求失败:', error);
    showToast('请求失败，请检查网络连接');
  }
};

async function generateImg(msg) {
  try {
    const response = await axios.post('https://open.bigmodel.cn/api/paas/v4/images/generations', {
      model: 'cogview-3-flash',
      prompt: `${msg}`,
    }, {
      headers: {
        'Authorization': '722546541c7b458c85ac7fa613942e09.93dMzqi9rcHilY0P',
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

const add = async () => {
  // 向后端发送一个请求，用户的 id
  // 登录问题
  // 跳去登录页面
  if (isLogin()) {
    const userInfoString = localStorage.getItem('userInfo');
    const userInfo = JSON.parse(userInfoString)
    const res = await addCook({
      userId: userInfo.id,
      steps: data.value
    })
    console.log(res);

    if (res.note === 2) {
      showSuccessToast(res.message)
    } else if (res.note === 1) {
      showFailToast(res.message);
    } else {
      showFailToast(res.message)
    }
  } else {
    router.push({ path: '/login' })
    showToast('请先登录')
  }


}
</script>

<style lang="less" scoped>
.inputCook {
  margin: 10px 20px;

  .pic {
    height: 200px;
    width: 100%;
    display: flex;
    justify-content: center;

    img {
      height: 100%;
      margin: 0 auto;
    }
  }

  input {
    width: 100%;
    height: 45px;
    border: 1px solid #E5E7EB;
    border-radius: 12px;
    padding: 0 16px;
    box-sizing: border-box;
    font-size: 15px;
  }

  ::placeholder {
    color: #9CA3AF;
    font-size: 15px;
    font-weight: normal;
  }

  .btn {
    margin-top: 20px;
    width: 100%;
  }
}

.main {
  background-color: #F0F1F2; // 设置整个页面的背景颜色
  min-height: 100vh; // 确保有足够的高度覆盖整个视口
}
</style>