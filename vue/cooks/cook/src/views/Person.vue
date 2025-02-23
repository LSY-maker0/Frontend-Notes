<template>
  <div class="title">个人中心</div>
  <div v-if="flag" class="msg">
    <div class="avatar">
      <img :src="info.avatar" alt="avatar" />
    </div>
    <div class="name">{{ info.nickname }}</div>
    <div class="id">用户名：{{ info.username }}</div>
  </div>
  <div v-else class="msg">
    <div class="avatar">
      <img src="@/assets/avatar.png" alt="avatar" />
    </div>
    <div @click="() => { router.push({ path: '/login' }) }" class="name">请登录 / 注册</div>
  </div>

  <div v-show="flag" class="function">
    <div @click="change" class="item">
      切换账号
    </div>
    <div @click="exit" class="item">
      退出账号
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import router from '@/router/index.js';

const userInfo = localStorage.getItem('userInfo')

const flag = ref(userInfo)
const info = JSON.parse(userInfo)
console.log(info);

const change = () => {
  // 清空本地里面的数据
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  // 跳转到登录页
  router.push('/login')
}

</script>

<style lang="less" scoped>
.title {
  height: 50px;
  font-weight: 500;
  font-size: 18px;
  color: #000000;
  line-height: 50px;
  text-align: center;
}

.msg {
  height: 200px;
  width: 100%;
  background: url("@/assets/personbg.png") no-repeat center center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;

  .avatar {
    margin-top: 30px;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .name {
    font-weight: 500;
    font-size: 20px;
    color: black;
  }

}

.function {
  margin: 0 16px;
  margin-top: 20px;

  .item {
    margin-bottom: 5px;
    height: 54px;
    line-height: 54px;
    font-weight: 400;
    font-size: 14px;
    color: #000000;
    padding-left: 50px;
    box-sizing: border-box;
    border: 1px solid #F3F4F6;
  }
}
</style>