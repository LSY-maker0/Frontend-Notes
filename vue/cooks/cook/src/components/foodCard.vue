<template>
  <div class="card">
    <div class="pic">
      <img src="@/assets/tomatoes.png" alt="">
    </div>
    <div class="content">
      <h2>西红柿炒蛋
        <i @click="toggleColor" :class="['iconfont', 'icon-xiai', { 'active': isActive }]"></i>
      </h2>
      <p>经典美味的意大利面，配以新鲜番茄酱</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isActive = ref(false);

const toggleColor = () => {
  isActive.value = !isActive.value;
}
</script>

<style lang="less" scoped>
.card {
  width: 4rem;

  .pic {
    width: 100%;

    img {
      width: 100%;
      height: auto;
      border-radius: 12px;
    }
  }

  .content {
    h2 {
      font-size: 0.38rem;
      color: #333;
      font-weight: 500;
      margin: 8px 0;
      display: flex;
      align-items: center;

      .iconfont {
        margin-left: 30px;
        cursor: pointer;
        transition: color 0.3s ease;

        &.active {
          color: #FF6B6B;
        }
      }
    }

    p {
      font-weight: 400;
      font-size: 12px;
      color: #4B5563;
    }
  }
}
</style>