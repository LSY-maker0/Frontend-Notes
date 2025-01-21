<template>
  <div class="article_detail">
    <div class="detail">
      <div class="title">{{ articleDetail.title }}</div>
      <div class="user">
        <div class="avatar">
          <img src="@/assets/avatar.png" alt="">
        </div>
        <div class="author after">作者：{{ articleDetail.author }}</div>
        <div class="time after">发布于：{{ formateDate(articleDetail.create_time) }}</div>
        <div class="read">阅读：{{ articleDetail.read }}</div>
      </div>
      <article>
        <div class="banner">
          <img :src="articleDetail.article_cover_pic" alt="">
        </div>
        <div class="article-content" v-html="articleDetail.content"></div>
      </article>
      <div class="share">
        <div class="left">
          <div class="share-item">
            <i class="iconfont icon-weixin"></i>
          </div>
          <div class="share-item">
            <i class="iconfont icon-QQ"></i>
          </div>
        </div>
        <div class="right">
          <el-button color="#8E6FF7">
            <i class="iconfont icon-dianzan"></i>
            点赞文章
          </el-button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getArticleDetailById } from '@/api';
import { formateDate } from '@/utils/formateDate';

const route = useRoute()
// console.log(route.query.id);

const articleDetail = ref({})

onMounted(async () => {
  const res = await getArticleDetailById(route.query.id)
  console.log(res);
  articleDetail.value = res.data;
})

</script>

<style lang="less" scoped>
.article_detail {
  width: 100%;
  background-color: #F9FAFB;
  min-height: calc(100vh - 140px);
  padding: 32px 0;
  box-sizing: border-box;

  .detail {
    width: 60%;
    margin: 0 auto;
    background-color: pink;
    border-radius: 16px;
    padding: 32px 24px;

    .title {
      font-weight: 700;
      font-size: 30px;
      color: #111827;
      line-height: 36px;
      margin-bottom: 16px;
    }

    .user {
      display: flex;
      align-items: center;
      font-weight: 400;
      font-size: 14px;
      color: #6B7280;
      line-height: 20px;

      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 12px;

        img {
          width: 100%;
        }
      }

      .after {
        margin-right: 8px;
        padding-right: 8px;
        position: relative;

        &::after {
          content: '';
          width: 1px;
          height: 12px;
          background-color: #6B7280;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }
      }
    }

    article {
      padding: 32px 0 56px;

      .banner {
        width: 100%;
        height: 256px;
        margin-bottom: 32px;
        overflow: hidden;
        border-radius: 16px;

        img {
          width: 100%;
        }
      }
    }

    .share {
      width: 100%;
      height: 68px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .left {
        display: flex;

        .share-item {
          margin-right: 6px;
          width: 32px;
          height: 32px;
        }
      }
    }
  }


}
</style>