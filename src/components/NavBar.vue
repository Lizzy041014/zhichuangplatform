<template>
  <nav class="navbar">
    <div class="left-section">
      <div class="logo">
        <img src="@/assets/logo.svg" alt="网站Logo" />
      </div>
      <ul class="nav-links">
        <li><router-link to="/">首页</router-link></li>
        <li><router-link to="/stuSource">学习资源</router-link></li>
        <li><router-link to="/teaCourse">教学课堂</router-link></li>
        <!-- 根据 userRole 显示不同的链接 -->
        <li v-if=" RoleId === 3"><router-link to="/student">学习中心</router-link></li>
        <li v-if=" RoleId === 2"><router-link to="/teacher">教学中心</router-link></li>
        <li><router-link to="/qa">问答交流</router-link></li>
      </ul>
    </div>
    <div class="right-section search-login">
      <input type="text" placeholder="  请输入搜索内容" class="search-bar" />

      <div v-if="isLogin" class="user-profile" @mouseenter="showDropdown = true" @mouseleave="showDropdown = false">
        <img :src="userAvatar" class="avatar" alt="用户头像" />
        <span class="username">{{ username }}</span>
        <ul v-if="showDropdown" class="dropdown-menu">
          <li v-if="RoleId==1" @click="goBack">后台管理</li>
          <li @click="owner" v-else>个人中心</li>
          <li @click="logout">退出登录</li>
        </ul>
      </div>

      <div v-else>
        <button class="login-button" @click="toggleModal('login')">登录/注册</button>
      </div>

      <!-- 登录模态窗口 -->
      <Modal :show="isLoginModalVisible" @close="toggleModal('none')">
        <Login @toggleModals="handleToggleModals" />
      </Modal>

      <!-- 注册模态窗口 -->
      <Modal :show="isRegisterModalVisible" @close="toggleModal('none')">
        <Register @toggleModals="handleToggleModals" />
      </Modal>

    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Modal from '@/components/Modal.vue';
import Login from '@/components/Login.vue';
import Register from "@/components/Register.vue";
import { useRouter } from 'vue-router';

const username = ref('');
const isLogin = ref(false);
const userAvatar = ref('');
const RoleId = ref(0);
const showDropdown = ref(false);
const isLoginModalVisible = ref(false);
const router = useRouter();

onMounted(() => {
  // 检查用户是否已登录
  isLogin.value = localStorage.getItem('isLogin') === 'true';
  if (isLogin.value) {
    username.value = localStorage.getItem('username') || '';
    userAvatar.value = localStorage.getItem('userAvatar') || '';
    RoleId.value = parseInt(localStorage.getItem('userRole'), 10) || 0;
  }
});

// const toggleLoginModal = () => {
//   isLoginModalVisible.value = !isLoginModalVisible.value;
// };

const handleLoginSuccess = (userData) => {
  username.value = userData.username;
  userAvatar.value = userData.userAvatar;
  RoleId.value = userData.RoleId;
  isLogin.value = true;
  // 存储用户信息
  localStorage.setItem('isLogin', 'true');
  localStorage.setItem('username', userData.username);
  localStorage.setItem('userAvatar', userData.userAvatar);
  localStorage.setItem('userRole', userData.RoleId.toString());
  toggleModal("none");
};

const logout = () => {
  // 清除用户信息
  localStorage.removeItem('isLogin');
  localStorage.removeItem('username');
  localStorage.removeItem('userAvatar');
  localStorage.removeItem('userRole');
  // 重置状态
  username.value = '';
  userAvatar.value = '';
  RoleId.value = 0;
  isLogin.value = false;
  // 关闭模态窗口
  toggleModal("none");
  // 跳转到首页或其他逻辑
  router.push('/');
};

const isRegisterModalVisible = ref(false);

const toggleModal = (type) => {
  if (type === 'login') {
    isLoginModalVisible.value = true;
    isRegisterModalVisible.value = false;
  } else if (type === 'register') {
    isLoginModalVisible.value = false;
    isRegisterModalVisible.value = true;
  } else {
    isLoginModalVisible.value = false;
    isRegisterModalVisible.value = false;
  }
};

const handleToggleModals = (options) => {
  toggleModal(options.login ? 'login' : options.register ? 'register' : 'none');
};

//返回后台主页
const goBack=()=>{
  router.push("/Admin");
}
</script>

<style scoped>
.navbar {
  position: relative;
  z-index: 1000;
  display: flex;
  justify-content: space-between; /* 左右分布 */
  align-items: center;
  padding: 10px 20px;
  background: darkseagreen;
}

.left-section {
  display: flex;
  align-items: center;
  gap: 20px; /* logo 和 nav-links 之间的间距 */
}

.logo img {
  height: 50px;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 5px;
}

.nav-links li {
  display: inline;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  padding: 10px;
  margin-right:20px;
  font-size:18px;
  position: relative; /* 为伪元素或边框定位做准备 */
  transition: 0.3s ease-in-out;
}

/* 当前激活链接显示下划线 */
.nav-links a.router-link-active {
  font-weight: 700;
  color:#2c3e50;
  border-bottom: 4px solid #2c3e50;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-bar {
  padding: 10px;
  border-radius: 20px;
  border: 1px solid #ccc;
}

.user-profile {
  position: relative;
  display: flex; /* 将头像和用户名并排显示 */
  align-items: center; /* 垂直居中 */
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
}

.username {
  margin-left: 10px; /* 添加间距 */
  color: #fff; /* 字体颜色 */
  font-size: 16px; /* 字体大小 */
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: -10px;
  background-color: white;
  border: 1px solid #ccc;
  list-style: none;
  padding: 0;
  width: 110px;
  margin: 0;
  display: none;
}

.user-profile:hover .dropdown-menu {
  display: block;
}

.dropdown-menu li {
  width: 90%;
  padding: 5px;
  text-align: center;
  color: #8d8d8d;
  font-weight: bold;
  /*border-radius: 5px;*/
  font-size: 15px;
}

.dropdown-menu li:hover {
  background-color: #8ec095;
  color: white;
  cursor: pointer;
}

.login-button {
  color: white; /* 字体颜色为白色 */
  border:none;
  background-color: #7ed39e; /* 可选：悬停时稍微调整背景颜色以增强效果 */
  border-radius: 20px; /* 两侧圆角 */
  padding: 9px 16px; /* 内边距，调整按钮大小 */
  text-decoration: none; /* 移除下划线 */
  display: inline-block; /* 使 padding 生效 */
  transition: transform 0.3s ease, background-color 0.3s ease-in-out; /* 添加过渡效果 */
}

.login-button:hover {
  background-color: #cce8cf; /* 背景颜色为 #72DDA5 */
  color:#555;
}


</style>