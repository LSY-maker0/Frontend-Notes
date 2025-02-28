<template>
  <div class="title">
    我的食谱
    <div class="add" @click="() => { router.push({ path: '/cookstep' }); }">
      +
    </div>
  </div>
  <van-search v-model="value" shape="round" placeholder="搜索食谱" />
  <div class="main">
    <div @mousedown="handleTouchStart" @mouseup="handleTouchEnd" @mouseleave="handleMouseLeave"
      @click="foodDetail(item.id)" v-for="item in data" class="item">
      <div class="pic">
        <img :src=item.image alt="">
        <div class="time">
          <i class="iconfont icon-shijian"></i>{{ item.time }}分钟
        </div>
      </div>
      <div class="content">
        <div class="note">
          <div class="name">{{ item.name }}</div>
          <div class="degree">{{ item.difficulty }}</div>
        </div>
        <p>{{ item.description }}</p>
      </div>
    </div>
    <div v-if="showDeleteButton" class="delete-container">
      <button class="delete-button" @click="handleDelete">删除</button>
    </div>
  </div>
</template>

<script setup>
import { getAllCooks } from '@/api/index.js'
import { onMounted, ref } from 'vue';
import router from '@/router/index.js';

const data = ref({})

onMounted(async () => {
  // 判断是否登录了
  // 获取用户信息
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if (!token) {
    router.push('/login')
    return
  }

  const userInfoString = localStorage.getItem('userInfo');
  const userInfo = JSON.parse(userInfoString)

  const res = await getAllCooks(userInfo.id)
  if (!res) {
    router.push('/login')
  }
  console.log(res);
  data.value = res.data
})


const handleTouchStart = (event) => {
  // 开始计时
  this.longPressTimeout = setTimeout(() => {
    this.showDeleteButton = true;
  }, this.timeoutDuration);
}
const handleTouchEnd = () => {
  // 清除计时器
  clearTimeout(this.longPressTimeout);
}
const handleMouseLeave = () => {
  // 如果鼠标离开了div，确保清除计时器
  clearTimeout(this.longPressTimeout);
}
const handleDelete = () => {
  // 处理删除操作
  console.log('删除被点击');
  // 可以在这里加入删除逻辑
  this.showDeleteButton = false; // 操作完成后隐藏删除按钮
}

const foodDetail = async (id) => {
  router.push({ path: '/foodDetail', query: { id } })
  // router.push(`/foodDetail/${id}`)
}

</script>

<style lang="less" scoped>
.title {
  position: sticky;
  display: flex;
  justify-content: space-between;
  align-items: center;
  top: 0;
  padding: 0 16px;
  box-sizing: border-box;
  height: 56px;
  background-color: #F0F1F2;
  line-height: 56px;
  font-weight: 500;
  font-size: 18px;
  color: #000000;
  z-index: 1;

  .add {
    text-align: center;
    color: #FFF;
    width: 40px;
    height: 40px;
    line-height: 40px;
    background-color: #FF6B6B;
    border-radius: 6px;
  }
}

.main {
  padding-bottom: 1.4rem;

  .item {
    margin: 16px;
    width: calc(100% - 32px);
    background: #FFFFFF;
    box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.2);
    border-radius: 12px;
    overflow: hidden;

    .pic {
      width: 100%;
      position: relative;
      height: 160px;
      overflow: hidden;

      img {
        width: 100%;
      }

      .time {
        display: flex;
        align-items: center;
        position: absolute;
        top: 12px;
        right: 12px;
        padding: 6px 8px;
        background-color: #FFF;
        border-radius: 100px;
        font-weight: 400;
        font-size: 14px;
        color: #000000;

        i {
          color: #FF6B6B;
          margin-right: 5px;
        }

      }
    }

    .content {
      padding: 16px;

      .note {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .name {
          font-weight: 500;
          font-size: 18px;
          color: #000000;
        }

        .degree {
          font-weight: 400;
          font-size: 14px;
          color: #4ECDC4;
          padding: 8px;
          background: rgba(78, 205, 196, 0.1);
          border-radius: 100px;
        }
      }

      p {
        font-weight: 400;
        font-size: 14px;
        color: #4B5563;
        line-height: 24px;
      }
    }
  }
}
</style>
