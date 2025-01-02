<template>
  <div class="home">
    <div class="header">
      <div class="type-wrap" @click="changeType">
        <span class="title">全部类型</span>
        <van-icon name="qr" size="20" />
      </div>
      <div class="data-wrap">
        <span class="time">2024年 12 月 <van-icon class="arrow" name="play" /></span>
        <span class="expense">总支出$1000</span>
        <span class="income">总收入$100000</span>
      </div>
    </div>
    <div class="content">

    </div>

  </div>
  <PopType ref="popTypeRef"></PopType>
</template>

<script setup>
import PopType from '@/components/PopType.vue'
import { ref } from 'vue'


// 类型弹出框
const popTypeRef = ref(null)
const changeType = () => {
  popTypeRef.value.show = true
}
</script>

<style lang="less" scoped>
.home {
  .header {
    background-color: rgb(55, 167, 98);
    height: 80px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    font-size: 16px;
    color: #fff;

    .type-wrap {
      background-color: rgb(70, 170, 113);
      padding: 10px;
      border-radius: 4px;
      display: flex;
      align-items: center;

      .title {
        padding-right: 10px;
        margin-right: 10px;
        border-right: 1px solid rgb(94, 196, 136);
      }
    }

    .data-wrap {
      margin-top: 10px;
      font-size: 14px;

      .time {
        margin-right: 10px;

        .arrow {
          transform: rotate(90deg);
        }
      }

      .expense {
        margin-right: 10px;
      }
    }
  }
}
</style>