<template>
  <div class="recommend">
    <div class="title">今日推荐</div>
    <div class="content">
      <div class="pic">
        <img src="@/assets/tomatoes.png" alt="">
      </div>
      <div class="msg">
        <p>红烧牛肉</p>
        <span>鲜嫩多汁，色香味俱全。</span>
        <div class="other">
          <div>
            <i class="iconfont icon-shijian"></i>45分钟
          </div>
          <div class="difficulty">
            <i class="iconfont icon-shoucang"></i>难度：中等
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// import { ref } from 'vue'

// const data = ref({})
// const props = defineProps({
//   msg: {
//     type: Object,
//     required: true
//   }
// })
// data.value = props.msg
</script>

<style lang="less" scoped>
.recommend {
  margin: 0 15px;
  padding: 15px;
  background: #FFFFFF;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  border-radius: 12px;

  .title {
    margin-bottom: 12px;
    font-weight: 600;
    font-size: 18px;
    color: #000000;
    line-height: 28px;
  }

  .content {
    display: flex;

    .pic {
      width: 3.2rem;
      height: 3.2rem;

      img {
        width: 100%;
        border-radius: 10px;
      }
    }

    .msg {
      margin: 0.55rem 0.4rem;

      p {
        font-weight: 600;
        font-size: 16px;
        color: #000000;
      }

      span {
        margin: 8px 0;
        display: block;
        font-weight: 400;
        font-size: 14px;
        color: #4B5563;
        line-height: 0.54rem;
      }

      .other {
        display: flex;
        color: #6B7280;
        height: 0.67rem;
        line-height: 0.67rem;

        .difficulty {
          margin-left: 18px;

          .iconfont {
            font-size: 16px;
          }
        }

        .iconfont {
          margin-right: 5px;
        }
      }
    }
  }
}
</style>