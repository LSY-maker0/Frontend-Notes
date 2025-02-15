<template>
  <div class="bg">
    <img src="@/assets/login-bgc.png" alt="">
  </div>
  <div class="login-register">
    <div class="logo">
      <img src="@/assets/avatar.png" alt="">
    </div>
    <p>发现美味，分享生活</p>
    <div class="tab">
      <div class="active">登录</div>
      <div>注册</div>
    </div>
    <div class="login" v-if="currentTag === 'login'">
      <van-form @submit="onLogin">
        <van-cell-group inset>
          <van-field v-model="username" name="username" label="用户名" placeholder="用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" />
          <van-field v-model="password" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" />
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit">
            登录
          </van-button>
        </div>
      </van-form>

    </div>
  </div>
</template>

<script setup>

</script>

<style lang="less" scoped>
.bg {
  width: 100%;
  height: auto;

  img {
    width: 100%;
  }
}

.login-register {
  margin: 0 24px;
  padding: 32px 24px;
  box-sizing: border-box;

  .logo {
    margin: 0 auto;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    overflow: hidden;

    img {
      width: 100%;
    }
  }


  p {
    text-align: center;
    font-weight: 400;
    font-size: 0.38rem;
    color: #4B5563;
    margin-top: 14px;
  }

  .tab {
    margin-top: 20px;
    width: 100%;
    height: 40px;
    display: flex;
    font-weight: 400;
    font-size: 14px;
    color: #9CA3AF;
    line-height: 30px;

    div {
      width: 50%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .active {
      color: #FF6B35;
      border-bottom: 3px solid #FF6B35;
    }
  }
}
</style>
