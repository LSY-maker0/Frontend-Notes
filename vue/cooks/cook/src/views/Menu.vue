<template>
  <div class="title">
    我的食谱
    <div class="add">
      +
    </div>
  </div>
  <van-search v-model="value" shape="round" placeholder="搜索食谱" />
  <div class="main">
    <div class="item">
      <div class="pic">
        <img src="../assets/mpdf_image.png" alt="">
        <div class="time">
          <i class="iconfont icon-shijian"></i>45分钟
        </div>
      </div>
      <div class="content">
        <div class="note">
          <div class="name">麻婆豆腐</div>
          <div class="degree">简单</div>
        </div>
        <p>川味经典，麻辣鲜香的下饭神器</p>
      </div>
    </div>
    <div class="item">
      <div class="pic">
        <img src="../assets/mpdf_image.png" alt="">
        <div class="time">
          <i class="iconfont icon-shijian"></i>45分钟
        </div>
      </div>
      <div class="content">
        <div class="note">
          <div class="name">麻婆豆腐</div>
          <div class="degree">简单</div>
        </div>
        <p>川味经典，麻辣鲜香的下饭神器</p>
      </div>
    </div>
    <div class="item">
      <div class="pic">
        <img src="../assets/mpdf_image.png" alt="">
        <div class="time">
          <i class="iconfont icon-shijian"></i>45分钟
        </div>
      </div>
      <div class="content">
        <div class="note">
          <div class="name">麻婆豆腐</div>
          <div class="degree">简单</div>
        </div>
        <p>川味经典，麻辣鲜香的下饭神器</p>
      </div>
    </div>
  </div>




</template>

<script setup>
// import { getAllCooks } from '@/api/index.js'
// import { onMounted } from 'vue';
// onMounted(async () => {
//   const res = await getAllCooks()
//   console.log(res);
// })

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
        margin-top: 8px;
        font-weight: 400;
        font-size: 14px;
        color: #4B5563;
        line-height: 24px;
      }
    }
  }
}
</style>
