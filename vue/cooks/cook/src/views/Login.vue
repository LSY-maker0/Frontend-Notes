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
      <div :class="{ 'active': currentTag === 'login' }" @click="changeTag('login')">登录</div>
      <div :class="{ 'active': currentTag === 'register' }" @click="changeTag('register')">注册</div>
    </div>
    <div class="login" v-if="currentTag === 'login'">
      <van-form @submit="onLogin">
        <van-cell-group inset>
          <van-field v-model="username" label-width="50px" name="username" label="用户名" placeholder="请输入用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" style="margin-bottom: 8px;" />
          <van-field v-model="password" label-width="50px" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" style="margin-bottom: 8px;" />
        </van-cell-group>
        <div>
          <van-button round block type="primary" native-type="submit" style="background-color: #FF6B35;">
            登录
          </van-button>
        </div>
      </van-form>
    </div>
    <div class="register" v-else>
      <van-form @submit="onRegister">
        <van-cell-group inset>
          <van-field v-model="username" label-width="50px" name="username" label="用户名" placeholder="请输入用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" style="margin-bottom: 8px;" />
          <van-field v-model="password" label-width="50px" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" style="margin-bottom: 8px;" />
          <van-field v-model="verifyCode" type="text" name="verifyCode" placeholder="验证码"
            :rules="[{ required: true, message: '请填写验证码' }]">
            <template #button>
              <verifyImg ref="verifyImgRef" />
            </template>
          </van-field>
        </van-cell-group>

        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit" style="background-color: #FF6B35;">
            注册
          </van-button>
        </div>

      </van-form>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import verifyImg from '@/components/verifyCode.vue';

const currentTag = ref('login')
const changeTag = (tag) => {
  currentTag.value = tag
}

const onRegister = (values) => {
  // console.log('submit', values);
  // console.log(verifyImgRef.value.verifyCode);
  // 发注册的接口请求
  if (values.verifyCode === verifyImgRef.value.verifyCode) {  // 允许注册
    // 将账号和密码发送给后端
    axios.post('/api/register', {
      username: values.username,
      password: values.password
    }).then(res => {
      console.log(res);
      showSuccessToast(res.msg)
      currentTag.value = 'login';
    })

  }
};

const onLogin = async (values) => {
  console.log(values);
  // '/api/user/login'

  const res = await axios.post('/api/login', {
    username: values.username,
    password: values.password
  })
  // 保存 token
  localStorage.setItem('token', res.data.token);
  router.push('/home')

}
</script>

<style lang="less" scoped>
.bg {
  position: relative;
  z-index: -1;
  width: 100%;
  height: auto;

  img {
    width: 100%;
  }
}

.login-register {
  margin: 0 24px;
  margin-top: -80px;
  padding: 32px 24px;
  box-sizing: border-box;
  background: #FFFFFF;
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
  border-radius: 20px;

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

  .login,
  .register {
    margin-top: 12px;

  }

}
</style>
