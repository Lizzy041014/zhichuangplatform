<template>
  <div id="app">
    <!-- 条件性渲染 NavBar -->
    <NavBar
        v-if="shouldShowNav"
    />

    <!-- 主要内容区域 -->
    <RouterView />

    <!-- 条件性渲染 AppFooter -->
    <AppFooter v-if="shouldShowNav"/>
  </div>
</template>

<script setup>
import { provide, ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import NavBar from './components/NavBar.vue';
import AppFooter from "./components/AppFooter.vue";

const route = useRoute();
const user = ref({
  isLogin: false,
  username: '',
  userAvatar: '',
  RoleId: 0
});


// 计算属性：决定是否显示导航栏和底部组件
const shouldShowNav = computed(() => {
  // 列出不需要显示导航栏和底部组件的路径
  const hiddenPaths = ['/AdminHome','/user','/checkCourse','/studyResource',
    '/question','/classroom','/classList','/exam','/courseOutline',
    '/reply','/homework',"/submission","/discussion",'/courseList','/score','/notice']; // 根据实际情况调整
  return !hiddenPaths.includes(route.path);
});


onMounted(() => {
  // 检查是否有存储的用户信息并在页面加载时设置
  if (localStorage.getItem('isLogin') === 'true') {
    user.value.isLogin = true;
    user.value.username = localStorage.getItem('username') || '';
    user.value.userAvatar = localStorage.getItem('userAvatar') || '';
    user.value.RoleId = parseInt(localStorage.getItem('userRole')) || 0;
  }
});

</script>
<style scoped>
body{
  margin: 0!important;
  padding: 0;
}
</style>
