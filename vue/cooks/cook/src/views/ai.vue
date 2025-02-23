<template>
  <div class="title">
    我的食谱
    <div class="add" @click="() => { router.push({ path: '/cookstep' }); }">+</div>
  </div>
  <van-search v-model="value" shape="round" placeholder="搜索食谱" />
  <div class="main">
    <div @click="handleItemClick(item.id, index)" @touchstart="handleTouchStart($event, index)"
      @touchend="handleTouchEnd" @mousedown="handleTouchStart($event, index)" @mouseup="handleTouchEnd"
      @mouseleave="handleMouseLeave" v-for="(item, index) in data" :key="item.id"
      :class="['item', { 'delete-mode': currentDeleteIndex === index }]" ref="items">
      <div class="overlay" v-if="currentDeleteIndex === index">
        <button class="delete-btn" @click.stop="deleteItem(index)">删除</button>
      </div>
      <div class="pic">
        <img :src="item.image" alt="">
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
  </div>
</template>

<script setup>
import { getAllCooks } from '@/api/index.js'
import { onMounted, ref, onBeforeUnmount } from 'vue';
import router from '@/router/index.js';

const data = ref([])
const value = ref('')
const currentDeleteIndex = ref(null)
let longPressTimer = null
const LONG_PRESS_TIME = 400 // 长按时间阈值，单位毫秒

onMounted(async () => {
  const userInfoString = localStorage.getItem('userInfo');
  const userInfo = JSON.parse(userInfoString)

  const res = await getAllCooks(userInfo.id)
  data.value = res.data

  // 监听全局点击事件，用于取消长按状态
  window.addEventListener('click', handleGlobalClick)
})

onBeforeUnmount(() => {
  // 移除全局点击事件监听器
  window.removeEventListener('click', handleGlobalClick)
})

const handleTouchStart = (e, index) => {
  longPressTimer = setTimeout(() => {
    currentDeleteIndex.value = index
  }, LONG_PRESS_TIME)
}

const handleTouchEnd = () => {
  clearTimeout(longPressTimer)
}

const handleMouseLeave = () => {
  if (currentDeleteIndex.value !== null) {
    currentDeleteIndex.value = null
  }
}

const handleGlobalClick = (e) => {
  if (!e.target.closest('.item')) {
    currentDeleteIndex.value = null
  }
}

const handleItemClick = (id, index) => {
  if (currentDeleteIndex.value !== null) {
    // 如果当前有处于长按状态的项目，则取消长按状态而不进行跳转
    currentDeleteIndex.value = null
  } else {
    // 否则正常跳转到详情页面
    foodDetail(id)
  }
}

const deleteItem = () => {

}

const foodDetail = async (id) => {
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  router.push({ path: '/foodDetail', query: { id: id, token: token } })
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
    position: relative;
    transition: background-color 0.3s ease;

    &.delete-mode {
      background-color: rgba(0, 0, 0, 0.1);

      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 12px;
        z-index: 1; // 确保覆盖层在图片之上
      }

      .delete-btn {
        background-color: #FF6B6B;
        color: white;
        border: none;
        border-radius: 50%;
        padding: 16px;
        font-size: 16px;
        cursor: pointer;
        width: 80px;
        height: 80px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    .pic {
      width: 100%;
      position: relative;
      height: 160px;
      overflow: hidden;

      img {
        width: 100%;
        z-index: 0; // 确保图片在覆盖层之下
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