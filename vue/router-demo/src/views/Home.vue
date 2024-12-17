
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
<template>
  <div class="home">
    <div class="head">
      <div class="logo">旅梦的后台管理系统</div>
      <div class="user">
        <span>Welcome, {{route.params.name}}</span>
      </div>
    </div>
    <div class="main">
      <div class="menu">
        <ul>
          <li>
            <router-link to="/home/user">用户管理</router-link>
          </li>
          <li>
            <router-link to="/article">文章管理</router-link>
          </li>
          <li>
            <router-link to="/catgory">分类管理</router-link>
          </li>
        </ul>
      </div>
      <div class="content">
        <!-- xxxxxx -->
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();

console.log(route);

</script>

<style lang="css" scoped>
.head{
  height: 60px;
  display: flex;
  justify-content: space-between;
  padding: 0 30px;
  align-items: center;
  background-color: #79388f;
  color: #fff;
}
.main{
  display: flex;
  height: calc(100vh - 60px);
}
.menu{
  flex: 0 0 200px;
  height: 100%;
  background-color: #9b52b4;
}
.menu ul{
  list-style: none;
  text-align: center;
}
.menu ul li a{
  display: block;
  padding: 15px 0;
  color: #fff;
  cursor: pointer;
}
.content{
  flex: 1;
}
</style>