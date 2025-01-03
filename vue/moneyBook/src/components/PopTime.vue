<template>
  <van-popup v-model:show="show" position="bottom" round>
    <van-date-picker v-model="currentDate" title="选择日期" :min-date="minDate" :max-date="maxDate"
      :columns-type="columnsType" @cancel="() => show = false" @confirm="selectDate" />
  </van-popup>
</template>

<script setup>
import { ref } from "vue"
const show = ref(false)
const columnsType = ['year', 'month'];
const minDate = new Date(2020, 0, 1)
const maxDate = new Date(2025, 5, 1)
const currentDate = ref([new Date()])

const emits = defineEmits(['selectDate'])
const selectDate = () => {
  emits('selectDate', currentDate.value); // 触发 selectDate 事件，并将 currentDate 作为参数
  show.value = false; // 关闭弹窗
}

defineExpose({
  show
})
</script>

<style lang="less" scoped></style>