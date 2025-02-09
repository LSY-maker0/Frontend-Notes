<template>
  <div class="title">
    <div class="name">西红柿</div>
    <div class="match">
      <div class="progress">
        <div class="bar" style="width: 90%;"></div>
      </div>
      <div class="match-info">
        90% 匹配度
      </div>
    </div>
    <div class="other">
      <div class="first">
        番茄
      </div>
      <div class="second">
        圣女果
      </div>
    </div>
  </div>

  <div class="card">
    <ul class="select">
      <li @click="change('nutrition')" :class="{ active: flag === 'nutrition' }">营养成分</li>
      <li @click="change('tips')" :class="{ active: flag === 'tips' }">健康提示</li>
      <li @click="change('storage')" :class="{ active: flag === 'storage' }">存储方法</li>
    </ul>
    <div class="content">
      <div v-if="flag === 'nutrition'" class="content-part">
        <ul>
          <li>
            <div class="part">蛋白质</div>
            <div class="value">1.2g</div>
          </li>
          <li>
            <div class="part">脂肪</div>
            <div class="value">0.2g</div>
          </li>
          <li>
            <div class="part">碳水化合物</div>
            <div class="value">4.3g</div>
          </li>
          <li>
            <div class="part">热量</div>
            <div class="value">18kcal/100g</div>
          </li>
        </ul>
      </div>
      <div v-if="flag === 'tips'" class="content-tips">
        西红柿富含维生素C、番茄红素和纤维，有助于增强免疫、保护心脏和皮肤健康，促进消化，适合日常食用，但胃酸过多者应适量。
      </div>
      <div v-if="flag === 'storage'" class="content-store">
        西红柿宜存放在阴凉通风处，避免阳光直射。成熟度高的可冷藏于冰箱，但不宜久存，最佳食用期为3-5天内，以保持新鲜和营养。
      </div>
    </div>

  </div>

  <div class="recommend">
    <div class="topic">推荐菜谱</div>
    <div class="content">
      <food-card />
      <food-card />
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import foodCard from '@/components/foodCard.vue';
const flag = ref('nutrition'); // 默认显示营养成分

const change = (item) => {
  flag.value = item
}

</script>

<style lang="less" scoped>
.title {
  margin: 24px 16px;
  padding: 16px;
  background: #FFFFFF;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  border-radius: 12px;

  .name {
    font-weight: 500;
    font-size: 24px;
    color: #1F2937;
    margin-bottom: 14px;
  }

  .match {
    display: flex;
    align-items: center;

    .progress {
      height: 8px;
      background-color: #E5E7EB;
      border-radius: 4px;
      width: 6rem;
      overflow: hidden;

      .bar {
        background-color: #4CAF50;
        height: 100%;
      }
    }

    .match-info {
      font-weight: 400;
      font-size: 14px;
      color: #4B5563;
      margin-left: 16px;
    }
  }

  .other {
    display: flex;
    align-items: center;
    margin-top: 16px;

    div {
      padding: 8px 13px;
      background: rgba(249, 115, 22, 0.1);
      border-radius: 4px;
      border: 1px solid #E5E7EB;
      font-weight: 400;
      font-size: 14px;
      color: #F97316;
      margin-right: 8px;
    }
  }

}

.card {
  background-color: #FFF;
  margin: 0 16px;
  border-bottom: 1px solid #E5E7EB;


  .select {
    display: flex;
    justify-content: space-between;

    li {
      padding: 15px 29px;
      font-weight: 400;
      font-size: 14px;
      color: #4B5563;
    }

    .active {
      color: #4CAF50;
      border-bottom: 3px solid #4CAF50;
    }
  }

  .content {
    height: 4rem;


    .content-part {
      height: 4rem;

      ul {
        padding: 16px;

        li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          font-weight: 400;
          font-size: 14px;
          color: #4B5563;
        }
      }
    }

    .content-tips {
      padding: 16px;
      height: 4rem;
      font-weight: 400;
      font-size: 14px;
      color: #4B5563;
      line-height: 22px;
      box-sizing: border-box;
    }

    .content-store {
      padding: 16px;
      height: 4rem;
      font-weight: 400;
      font-size: 14px;
      color: #4B5563;
      line-height: 22px;
      box-sizing: border-box;
    }
  }
}

.recommend {
  margin: 16px;

  .topic {
    margin-bottom: 16px;
    font-weight: 500;
    font-size: 18px;
    color: #1F2937;
  }

  .content {
    display: flex;
  }
}
</style>