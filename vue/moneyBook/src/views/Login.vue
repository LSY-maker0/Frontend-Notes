<template>
  <div class="login-register">
    <div class="logo">
      <img src="@/assets/logo.png" alt="">
    </div>

    <div class="tab">
      <span @click="login" :class="{ active: flag }">登录</span>
      <span @click="resgister" :class="{ active: !flag }">注册</span>
    </div>

    <div v-if="flag" class="login">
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

    <div v-else class="register">
      <van-form @submit="onRegister">
        <van-cell-group inset>
          <van-field v-model="username" name="username" label="用户名" placeholder="用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" />
          <van-field v-model="password" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" />
          <van-field v-model="verifyCode" name="verifyCode" label="验证码" placeholder="验证码"
            :rules="[{ required: true, message: '请填写验证码' }]">
            <template #button>
              <verifyImg ref="verifyImgRef"></verifyImg>
            </template>
          </van-field>
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit">
            注册
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import verifyImg from "@/components/verifyCode.vue";

const username = ref('');
const password = ref('');
const verifyCode = ref('');
const verifyImgRef = ref('');

const flag = ref(true); // true: 登录，false: 注册
const onRegister = (values) => {
  console.log('submit', values);
  console.log(verifyImgRef.value.verifyCode);  // 拿到生成的验证码
  // 发注册的接口请求
  if (verifyCode ===verifyImgRef.value.verifyCode) {
    // 将账号密码发送给后端
    
  }
};

const login = () => {
  flag.value = true;
};

const resgister = () => {
  flag.value = false;
};
</script>

<style lang="less" scoped>
.logo {
  img {
    display: block;
    margin: 0 auto;
  }
}

.tab {
  display: flex;
  padding: 0.5rem 0.7rem;
  color: rgb(54, 169, 58);
  font-size: 0.5rem;
  font-weight: bold;

  span {
    margin-right: 0.6rem;
    padding: 5px 0;

    &.active {
      border-bottom: 3px solid rgb(54, 169, 58);
      font-size: 0.55rem;
    }
  }
}
</style>