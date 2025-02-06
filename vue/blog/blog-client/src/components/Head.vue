<template>
  <div class="blog-header">
    <div class="nav">
      <div class="logo">
        <img src="@/assets/logo.png" alt="">
      </div>
      <div class="link">
        <router-link to="/home"> 首页 </router-link>
        <router-link to="/article"> 文章 </router-link>
        <router-link to="conclude"> 归档 </router-link>
        <router-link to="about"> 关于 </router-link>
      </div>
    </div>
    <div class="contorl">
      <el-input size="large" :prefix-icon="Search" v-model="inputSearch" style="width: 240px" placeholder="搜索文章..." />
      <div class="user" v-if="!isLogin()">
        <router-link class="btn active" to="/login"> 登录 </router-link>
        <router-link class="btn" to="/register"> 注册 </router-link>
      </div>
      <div class="user" v-else>
        <div class="avatar">
          <img :src="userInfo.avatar ? userInfo.avatar : baseAvatar" alt="">
        </div>
      </div>
    </div>
  </div>
  <div class="box">
  </div>
</template>

<script setup>
import { Search } from '@element-plus/icons-vue'
import { ref, onMounted } from 'vue'
import { isLogin } from '@/utils/isLogin.js'
import baseAvatar from '@/assets/default-avatar.png'

const inputSearch = ref('')
const userInfo = ref({ avatar: baseAvatar }); // 设置默认头像
// const userInfo = JSON.parse(localStorage.getItem('userInfo'))

onMounted(() => {
  const storedUserInfo = localStorage.getItem('userInfo');
  if (storedUserInfo) {
    try {
      const parsedUserInfo = JSON.parse(storedUserInfo);
      userInfo.value = { ...parsedUserInfo, avatar: parsedUserInfo.avatar || baseAvatar };
    } catch (error) {
      console.error('Failed to parse userInfo:', error);
      // 如果解析失败，使用默认值或处理异常
    }
  }
});

</script>

<style lang="less" scoped>
.blog-header {
  display: flex;
  height: 70px;
  justify-content: space-between;
  padding: 0 104px;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  width: 100%;
  box-sizing: border-box;
  background-color: #fff;
  z-index: 100;

  .nav {
    display: flex;
    align-items: center;

    .logo {
      width: 180px;

      img {
        width: 100%;
      }
    }

    .link {
      margin-left: 32px;

      a {
        font-size: 16px;
        color: #374151;
        margin-right: 24px;

        &.router-link-exact-active {
          color: #8E6FF7;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }



  .contorl {
    display: flex;
    align-items: center;

    :deep(.el-input__wrapper) {
      border-radius: 8px;
      box-shadow: 0 0 0 1px #9CA3AF;
    }

    .user {
      .btn {
        display: inline-block;
        width: 64px;
        height: 40px;
        background: #E5E7EB;
        text-align: center;
        line-height: 40px;
        color: #374151;
        margin-left: 16px;
        border-radius: 8px;
      }

      .active {
        background: #8E6FF7;
        color: #FFF;
      }

      .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        overflow: hidden;
        margin-left: 16px;

        img {
          width: 100%;
        }
      }
    }
  }
}

.box {
  height: 70px;
}
</style>