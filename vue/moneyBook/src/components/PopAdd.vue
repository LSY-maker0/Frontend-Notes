<template>
  <van-popup position="bottom" round v-model:show="show" closeable>
    <div class="add-wrap">
      <div class="head">
        <div class="left">
          <span>支出</span>
          <span>收入</span>
        </div>
        <div class="right">
          <span>1月3日 <van-icon name="play" style="transform: rotate(90deg);" /></span>
        </div>
      </div>
      <div class="money">
        <span class="icon">¥</span>
        <span class="amount">100</span>
      </div>
      <div class="type-wrap">
        <div class="expense grid">
          <div class="item" v-for="n in 14">
            <i class="iconfont">&</i>
            <p>餐饮</p>
          </div>
        </div>
      </div>
      <div class="remark">
        <input type="text" placeholder="添加备注" />
      </div>
      <div class="keyboard">
        <van-number-keyboard show theme="custom" extra-key="." close-button-text="确定" @input="onInput"
          @delete="onDelete" />
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref } from 'vue';

const show = ref(true);
</script>

<style lang="less" scoped>
.add-wrap {
  padding: 60px 20px 0px;

  .head {
    display: flex;
    justify-content: space-between;

    span {
      padding: 5px 10px;
      background-color: rgb(245, 245, 245);
      margin-right: 10px;
      border-radius: 4px;
      color: #666;
    }
  }

  .money {
    padding: 30px 0;
    font-size: 30px;
    font-weight: bold;
    border-bottom: 1px solid #f1f1f1;

    .amount {
      margin-left: 10px;
    }
  }

  .type-wrap {
    margin: 10px 0;
    height: 110px;
    overflow-y: scroll;

    .grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      text-align: center;
      grid-column-gap: 20px;
      grid-row-gap: 10px;

      .iconfont {
        width: 30px;
        height: 30px;
        display: inline-block;
        line-height: 30px;
        border-radius: 50%;
        text-align: center;
        background-color: #37a762;
        color: #fff;
        margin-bottom: 5px;
      }
    }
  }

  .remark {
    margin: 15px 0;

    input {
      width: 100%;
      border-radius: 4px;
      border: none;
      padding: 5px 0px;
      box-sizing: border-box;
      font-size: 16px;
    }
  }

  .keyboard {
    height: 244px;
  }
}
</style>