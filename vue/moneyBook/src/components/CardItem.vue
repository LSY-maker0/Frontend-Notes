<template>
  <van-cell-group>
    <div class="head">
      <div class="date">{{ month }} 月 {{ day }} 日</div>
      <div class="money">
        <span><i>出</i>{{ expense }}</span>
        <span><i>入</i>{{ income }}</span>
      </div>
    </div>
    <van-cell ref="dayRef" v-for="(item, index) in list.slice().reverse()" :title=item.type_name
      :value="item.pay_type === 1 ? '-' + item.amount : '+' + item.amount" :label="item.remark"
      :style="{ '--van-cell-value-color': item.pay_type === 1 ? 'rgb(22,22,22)' : 'rgb(233,172,72)' }">
      <template #icon>
        <div class="icon" :style="{
          'background-color': item.pay_type === 1 ? 'rgb(55,167,98)' : 'rgb(233,172,72)'
        }">
          <i class="iconfont icon-shouye"></i>
        </div>
      </template>
    </van-cell>

  </van-cell-group>

</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({
  msg: {
    type: Object,
    default: () => { }
  }
})
let listDay = ref({})
listDay.value = props.msg

console.log('子组件');
console.log(listDay.value);   //传进来一个对象，遍历这个对象

// 获取月份和日
let date = ref('')
let month = ref('')
let day = ref('')
date.value = listDay.value.date
month = date.value[5] === '0' ? date.value[6] : `${date.value[5] + date.value[6]}`
day = date.value[8] === '0' ? date.value[9] : `${date.value[8] + date.value[9]}`
console.log(date.value[5]);

// 渲染每天的全部数据
const list = ref([])
list.value = listDay.value.bills
console.log(list.value);

// 计算出每天的支出和收入
let expense = ref(0)
let income = ref(0)
for (let i = 0; i < list.value.length; i++) {
  if (list.value[i].pay_type === 1) {
    expense.value += Number(list.value[i].amount)
  } else {
    income.value += Number(list.value[i].amount)
  }
}





</script>

<style lang="less" scoped>
.head {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  background-color: #f9f9f9;

  .date {
    font-size: 16px;
  }

  .money {
    font-size: 14px;

    span {
      margin-left: 15px;

      i {
        display: inline-block;
        margin-right: 5px;
        font-weight: 200;
        width: 20px;
        height: 20px;
        text-align: center;
        line-height: 20px;
        background-color: rgb(240, 240, 240);
      }
    }
  }
}

.icon {
  width: 30px;
  height: 30px;
  background-color: #37a762;
  border-radius: 50%;
  margin: auto 0;
  margin-right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;

  .icon-shouye {
    color: #fff;
  }
}
</style>