<template>
  <div class="main">
    <div class="head">
      <div class="logo">
        <img src="@/assets/logo.png" alt="Logo" />
      </div>
    </div>
    <div class="banner">
      <img src="@/assets/banner.png" alt="">
      <div class="text">
        <p>AI 智能烹饪助手</p>
        <p>让烹饪变得更简单</p>
      </div>
    </div>

    <div class="function">
      <ul>
        <li @click="() => {
          router.push({ path: '/Identify' });
        }">
          <img src="@/assets/food.svg" alt="Function 1">
          <p>食材识别</p>
        </li>
        <li>
          <img src="@/assets/recommend.svg" alt="Function 1">
          <p>菜谱推荐</p>
        </li>
        <li @click="() => {
          router.push({ path: '/cookstep' });
        }">
          <img src="@/assets/step.svg" alt="Function 1">
          <p>烹饪步骤</p>
        </li>
      </ul>
    </div>
    <recommend :msg="data" @click="router.push({ path: '/cookStep', query: { dishName: '西红柿炒鸡蛋' } })"></recommend>
    <div class="tip">
      <div class="title">
        健康小贴士
      </div>
      <div class="text">
        每天食用新鲜蔬菜可以补充必要的维生素
        和矿物质，建议一餐至少搭配 2-3 种不同颜
        色的蔬菜。
      </div>
    </div>
  </div>
</template>

<script setup>
import recommend from '@/components/recommend.vue';
import router from '@/router/index.js';
import { getRecommend } from '@/api'
import { onMounted, ref } from 'vue';

const data = ref('')

// onMounted(async () => {
//   const res = await getRecommend()
//   console.log(res)
//   console.log(res.msg);

//   console.log(JSON.parse(res.msg));

//   data.value = res.data
// })

</script>

<style lang="less" scoped>
.main {
  background-color: #F0F1F2;

  .head {
    height: 56px;
    display: flex;
    align-items: center;
    background: #FFFFFF;

    .logo {
      height: 60%;
      margin-left: 0.3rem;

      img {
        height: 100%;
        object-fit: contain;
      }
    }
  }

  .banner {
    margin-top: 20px;
    padding: 0 15px;
    box-sizing: border-box;
    border-radius: 10px;
    overflow: hidden;
    position: relative;

    img {
      width: 100%;
      border-radius: 10px;
    }

    .text {
      padding: 16px;
      box-sizing: border-box;
      width: calc(100% - 32px);
      background: linear-gradient(360deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%), rgba(0, 0, 0, 0);
      position: absolute;
      bottom: 0;
      border-bottom-left-radius: 10px;
      border-bottom-right-radius: 10px;


      p:first-child {
        font-weight: 500;
        font-size: 18px;
        color: #FFFFFF;
        line-height: 28px;
      }

      p:last-child {
        font-weight: 400;
        font-size: 14px;
        color: rgba(255, 255, 255, 0.9);
        line-height: 20px;
      }
    }
  }

  .function {
    padding: 0.4rem;

    ul {
      display: flex;
      justify-content: space-between;

      li {
        display: block;
        width: 2.8rem;
        height: 2.5rem;
        padding: 0.32rem 0.64rem;
        box-sizing: border-box;
        background-color: #FFFFFF;
        box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
        border-radius: 12px;

        img {
          display: block;
          margin: 0 auto;
        }

        p {
          text-align: center;
          margin-top: 8px;
          font-size: 0.37rem;
        }
      }
    }
  }

  .tip {
    margin: 24px 16px;
    padding: 16px;
    background: #FFFFFF;
    box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
    border-radius: 12px;

    .title {
      font-weight: 600;
      font-size: 18px;
      color: #000000;
      line-height: 28px;
    }

    .text {
      padding: 25px;
      font-weight: 400;
      font-size: 14px;
      color: #374151;
      line-height: 20px;
      background: rgba(78, 205, 196, 0.1);
      border-radius: 12px;
    }
  }
}
</style>