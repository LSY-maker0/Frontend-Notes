<template>
  <div class="detail">

    <Head title="账单详情"></Head>
    <div class="card">
      <div class="title"><i class="iconfont"
          :class="[icons[state.name], state.amount[0] === '-' ? 'isActive' : '']">&&</i>{{
            state.name }} ></div>
      <div class="amount">{{ state.amount }}</div>
      <div><span>记录时间</span><span>{{ formateHourMinutes(state.time) }}</span></div>
      <div><span>来源</span><span>自动同步</span></div>
      <div><span>备注</span><span>{{ state.remark }}</span></div>
      <div class="opertor">
        <div class="delete" @click="isDelete">删除</div>
        <div class="edit" @click="editBill">编辑</div>
      </div>
    </div>
  </div>
  <PopEdit ref="popEditRef" :billDetail="item"></PopEdit>
</template>

<script setup>
import Head from '@/components/Head.vue'
import axios from '@/api/index.js'
import { onMounted, reactive, ref } from 'vue';
import { formateHourMinutes } from '@/utils/date.js'
import { showConfirmDialog, showToast } from 'vant';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router'
import icons from '@/utils/icons.js'
import PopEdit from '@/components/PopAdd.vue'

const route = useRoute()
const id = route.query.id

const state = reactive({
  name: '',
  amount: '',
  time: '',
  remark: ''
})
let item = reactive({})
console.log(id); // 输出: 2105

// 获取账单详情 get  /api/bill/detail?id=xxx

onMounted(async () => {
  const res = await axios.get(`/api/bill/detail?id=${id}`)
  item = await axios.get(`/api/bill/detail?id=${id}`)
  item = item.data
  console.log(item);

  // console.log(res);
  state.name = res.data.type_name
  state.amount = res.data.pay_type === 1 ? '-' + res.data.amount : '+' + res.data.amount
  state.time = res.data.date
  state.remark = res.data.remark
})

const router = new useRouter()
const isDelete = () => {
  showConfirmDialog({
    message: '删除后无法恢复，是否删除?',
  })
    .then(async () => {
      // on confirm
      await axios.post('/api/bill/delete', {
        id: id
      });
      showToast('删除成功');
      setTimeout(async () => {
        router.push('./home');
      }, 1000);
    })
    .catch(() => {
      // on cancel
    });
};


const popEditRef = ref(null)
const editBill = () => {
  popEditRef.value.show = true;
};


// 点击删除，弹出确认框，点击确认，删除该订单   post  /api/bill/delete id:xxx

</script>

<style lang="less" scoped>
.card {
  font-size: 20px;

  .iconfont {
    color: yellow;
  }

  div {
    margin-top: 20px;

    span {
      margin-right: 20px;
    }
  }

  .opertor {
    padding: 0 50px;
    display: flex;
    justify-content: space-between;
  }
}

.isActive {
  color: green !important;
}
</style>