<template>
  <div class="home">
    <div class="header">
      <div class="type-wrap" @click="changType">
        <span class="title">{{ currentType.name || '全部类型' }}</span>
        <van-icon name="qr" size="20" />
      </div>
      <div class="data-wrap">
        <span class="time" @click="changeTime">
          {{ currentTime[0] }}年{{ currentTime[1] }}月
          <van-icon class="arrow" name="play" />
        </span>
        <span class="expense">总支出¥1000</span>
        <span class="income">总收入¥100000</span>
      </div>
    </div>
    <div class="content">
      <van-pull-refresh v-model="refreshLoading" success-text="刷新成功" @refresh="onRefresh">
        <van-list v-model:loading="loadingMore" finished-text="没有更多了" @load="onLoad">
          <CardItem class="card-item" v-for="item in bill.list" :msg="item" />
        </van-list>

      </van-pull-refresh>
    </div>
    <div class="save">
      <van-icon name="records-o" size="20"></van-icon>
      <span>记一笔</span>
    </div>
  </div>

  <PopType ref="popTypeRef" @handleType="selectType" />
  <PopTime ref="popTimeRef" @handleTime="selectTime" />
</template>

<script setup>
import PopType from '../components/PopType.vue';
import PopTime from '../components/PopTime.vue';
import formateDate from '@/utils/date.js'
import CardItem from '../components/CardItem.vue';
import { ref } from 'vue';
import axios from '@/api'
// 选择类型
const currentType = ref({});
// 类型弹出框
const popTypeRef = ref(null);
// 时间弹出框
const popTimeRef = ref(null);
// 选择时间
const currentTime = ref(formateDate(new Date()));
// 控制下拉刷新展示
const refreshLoading = ref(false);
// 上拉加载更多展示
const loadingMore = ref(false);
// 存储请求回来的数据，每天的账单
let bill = ref({})

// list 列表加载时
const onLoad = () => {
  getBillList()
}

// 请求账单数据
const getBillList = async () => {
  const { data } = await axios.get(`/api/bill/list?date=${currentTime.value.join('-')}&type_id=${currentType.value.id || 'all'}&page=1&size=5`)
  console.log(data);
  // 正确的渲染页面
  bill.value = data
  console.log(bill.value);
  // 实现下拉刷新
  // 实现上拉加载更多
  // 收入和支出在页面上的颜色不同
}

const onRefresh = async () => {
  refreshLoading.value = true;  // 加载中

  // 重新获取数据
  onLoad()
  // 假设数据加载完成后，停止下拉刷新的加载状态
  setTimeout(() => {
    refreshLoading.value = false;
  }, 1000);
  // 请求当前页面的数据

}




const selectTime = (time) => {
  currentTime.value = time;
}

const changeTime = () => {
  console.log('changeTime');
  popTimeRef.value.show = true;
}

const selectType = (type) => {
  // console.log(type);
  currentType.value = type;
}

const changType = () => {
  popTypeRef.value.show = true;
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
      background-color: rgb(70, 177, 113);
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

  .content {
    height: calc(100vh - 170px);
    overflow-y: scroll;
    padding: 10px;
    background-color: rgb(232, 232, 232);

    .card-item {
      margin-top: 10px;
      border-radius: 10px;
      overflow: hidden;

      &:first-child {
        margin-top: 0;
      }
    }
  }

  .save {
    position: fixed;
    width: 80px;
    height: 40px;
    bottom: 80px;
    right: 20px;
    background-color: #fff;
    border-radius: 100px;
    box-shadow: 0 0 10px rgba(0, 0, 0, .5);
    color: #37a762;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>