<template>
  <div class="title">
    <div class="name">
      红烧排骨
    </div>
    <div class="time">
      <i class="iconfont icon-shijian1"></i>总时长 35分钟
    </div>
  </div>
  <div class="pic">
    <img src="@/assets/IMG.png" alt="">
  </div>
  <div class="ingredient">
    <div class="ingredient-title">
      食材准备
    </div>
    <div class="sort">
      <div class="ingredient-main">
        <p>主料</p>
        <div class="item">
          <div class="name">排骨</div>
          <div class="amount">300克</div>
        </div>
      </div>
      <div class="ingredient-taste">
        <p>调味料</p>
        <div class="item">
          <div class="name">生抽</div>
          <div class="amount">15ml</div>
        </div>
        <div class="item">
          <div class="name">料酒</div>
          <div class="amount">10ml</div>
        </div>
      </div>
    </div>

  </div>
  <div class="step">
    <div class="step-title">烹饪步骤</div>
    <div class="step-container">
      <div class="step-item">
        <div class="step-number">1</div>
        <div class="step-content">
          <div class="picture">
            <img src="@/assets/steps.png" alt="">
          </div>
          <p>清洗排骨</p>
          <div class="desc">将排骨用清水冲洗干净，沥干水分, 将排骨用清水冲洗干净，沥干水分</div>
          <div class="time-temp">
            <div class="mount">
              <i class="iconfont icon-shijian1"></i>5分钟
            </div>
            <div class="temp">
              <i class="iconfont icon-wendu"></i>常温
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="tips">
    <div class="tips-title">
      烹饪小贴士
    </div>
    <div class="tips-container">
      <p><i class="iconfont icon-weibiaoti-"></i>焯水时加入适量姜片可以去腥</p>
      <p><i class="iconfont icon-weibiaoti-"></i>炖煮时火候要控制得当，火太大容易煮散</p>
      <p><i class="iconfont icon-weibiaoti-"></i>最后收汁时可以加入适量白糖提鲜</p>
    </div>
  </div>
</template>

<script setup>

</script>

<style lang="less" scoped>
.title {
  background-color: #FFFFFF;
  height: 2.4rem;
  width: 100%;
  padding: 16px;
  box-sizing: border-box;

  .name {
    font-weight: 600;
    font-size: 0.54rem;
    color: #000000;
    line-height: 28px;
  }

  .time {
    display: flex;
    align-items: center;
    margin-top: 13px;
    font-weight: 400;
    font-size: 0.373rem;
    color: #6B7280;

    i {
      margin-right: 5px;
    }
  }
}

.pic {
  padding: 16px;
  width: 9.15rem;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  overflow: hidden;

  img {
    width: 100%;
    height: auto;

    border-radius: 8px;
  }
}

.ingredient {
  margin: 16px;
  padding: 16px;
  box-sizing: border-box;
  width: 9.15rem;
  background-color: #fff;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  border-radius: 8px;

  .ingredient-title {
    font-weight: 500;
    font-size: 0.48rem;
    color: #000000;
    line-height: 28px;
  }

  .sort {
    display: flex;
    justify-content: space-between;

    font-weight: 500;
    font-size: 0.373rem;
    color: #000000;
    line-height: 21px;

    p {
      display: block;
    }

    .item {
      display: flex;
      justify-content: space-between;
      font-weight: 400;
      color: #4B5563;
      margin-top: 8px;
    }

    .ingredient-main {
      padding: 12px;
      box-sizing: border-box;
      width: 3.8rem;
    }

    .ingredient-taste {
      padding: 12px;
      box-sizing: border-box;
      width: 3.8rem;
    }
  }
}

.step {
  margin: 16px;
  padding: 16px;
  box-sizing: border-box;
  background: #FFFFFF;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  border-radius: 8px;

  .step-title {
    font-weight: 500;
    font-size: 0.48rem;
    color: #000000;
    line-height: 28px;
  }

  .step-container {
    .step-item {
      margin-top: 28px;
      display: flex;
      justify-content: space-between;

      &:first-child {
        margin-top: 16px;
      }
    }

    .step-number {
      height: 32px;
      width: 32px;
      background-color: #E5E7EB;
      text-align: center;
      line-height: 32px;
      font-weight: 400;
      font-size: 0.373rem;
      color: #4B5563;
      border-radius: 50%;
    }

    .step-content {
      width: 7rem;

      .picture {
        width: 100%;

        img {
          width: 100%;
        }
      }
    }

    p {
      margin-top: 12px;
      font-weight: 500;
      font-size: 0.44rem;
      color: #000000;
    }

    .desc {
      font-family: Roboto, Roboto;
      margin-top: 8px;
      font-weight: 400;
      font-size: 0.35rem;
      color: #4B5563;
      line-height: 20px;
    }

    .time-temp {
      margin-top: 8px;
      display: flex;
      color: #6B7280;
      font-size: 0.373rem;

      .mount,
      .temp {
        display: flex;
        align-items: center;
        margin-right: 15px;

        i {
          margin-right: 3px;
        }
      }
    }
  }
}

.tips {
  margin: 16px;
  padding: 16px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);

  .tips-title {
    font-weight: 500;
    font-size: 18px;
    color: #000000;
    margin-bottom: 14px;
  }

  .tips-container {
    font-size: 14px;
    color: #4B5563;

    p {
      margin-bottom: 8px;

      i {
        margin-right: 5px;
      }
    }
  }
}
</style>