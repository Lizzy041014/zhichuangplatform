<template>
  <div class="login-wrapper">
    <!-- 登录页容器 -->
    <div class="login-box">
      <!-- 宣传图片区域 -->
      <div class="promo-image">
        <img src="@/assets/picture/111.png" alt="宣传图" />
      </div>
      <!-- 登录表单区域 -->
      <div class="register-page">
        <h2>秋秋在线学习平台登录</h2>
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="phone_num">账号</label>
            <input
                type="text"
                v-model="account"
                id="phone_num"
                placeholder="请输入账号"
                required
            />
          </div>
          <div class="form-group">
            <label for="password">密码</label>
            <input
                type="password"
                v-model="password"
                id="password"
                placeholder="请输入密码"
                required
            />
          </div>
          <div class="form-group remember-me">
            <input
                type="checkbox"
                id="rememberMe"
                v-model="rememberMe"
            />
            <label for="rememberMe">记住我</label>
          </div>
          <button type="submit">登录</button>
          <p>还没有账号？<a @click="showRegisterModal">去注册</a></p>
        </form>
      </div>
    </div>

  </div>
  <!-- 注册模态窗口 -->
<!--  <Modal :show="isRegisterModalVisible" @close="hideRegisterModal">-->
<!--    <Register @registered="handleRegisterSuccess" />-->
<!--  </Modal>-->
</template>
<script setup>


import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from "axios";
import { defineEmits } from 'vue';
import {ElMessage} from "element-plus";

// 定义所有可能触发的事件
const emit = defineEmits(['toggleModals', 'loginSuccess']);

const showRegisterModal = () => {
  // 发送事件给父组件，请求隐藏登录模态框并显示注册模态框
  emit('toggleModals', { login: false, register: true });
};

const account = ref('');
const password = ref('');
const rememberMe = ref(false);
const router = useRouter();


onMounted(() => {
  // 检查是否有存储的用户信息
  const storedRememberMe = localStorage.getItem('rememberMe') === 'true';
  if (storedRememberMe) {
    account.value = localStorage.getItem('account') || '';
    rememberMe.value = storedRememberMe;
  }
});
const handleLogin = async () => {
  try {
    const params = new URLSearchParams({
      account: account.value,
      password: password.value
    });
    const response = await axios.post('http://localhost:9999/users/login', params);
    console.log(response);
    if (response.data.code == 200) {
      // 处理成功响应
      const userData = response.data.data;
      localStorage.setItem('id', userData.id);
      localStorage.setItem('username', userData.name || '');
      localStorage.setItem('userAvatar', userData.imageUrl || '');
      localStorage.setItem('userRole', userData.roleId || '');
      localStorage.setItem('lastLoginTime', new Date().toISOString());
      localStorage.setItem('isLogin',true);

      emit('loginSuccess', userData);

      ElMessage.success("登录成功！");

      if(userData.roleId==1){
        router.push("/AdminHome");
      }else{
        location.reload();
      }
    } else {
      ElMessage.error("登录失败！请检查账号密码");
    }
  } catch (error) {
    ElMessage.error("登录失败！请联系管理员");
  }
};



</script>

<style scoped>
/* 外层容器，确保页面中央悬挂 */
.login-wrapper {
  max-width:800px;
  width: 100%;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left:150px;
  /*height: 85vh;*/
  background-color: #f5f5f5;
}

a{
  cursor: pointer;
}

/* 登录页的整体盒子，包含图片和表单 */
.login-box {
  display: flex;
  max-width: 800px;
  width: 100%;
  border-radius: 15px;
  box-shadow: 0 0 12px rgba(66, 185, 131, 0.6); /* 边缘发光效果 */
  overflow: hidden;
  transition: box-shadow 0.3s ease-in-out, transform 0.3s ease;
  /*animation: floatUpAndDown 3s ease-in-out infinite; !* 上下浮动动画 *!*/
}

.login-box:hover {
  animation-play-state: paused; /* 鼠标悬停时停止动画 */
  box-shadow: 0 0 20px 5px rgba(66, 185, 131, 0.8); /* 鼠标悬停时增加发光效果 */
}


/* 上下浮动动画 */
@keyframes floatUpAndDown {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px); /* 浮动高度 */
  }
}

/* 宣传图片区域 */
.promo-image {
  flex: 1;
  background-color:#78889d; /* 为图片区域添加背景色 */
  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-image img {
  max-width: 100%;
  height: auto;
}

/* 登录表单区域 */
.register-page {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 标题样式 */
.register-page h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333333;
  font-size: 24px;
  font-weight: bold;
}

/* 表单组 */
.form-group {
  margin-bottom: 20px;
}

/* 标签样式 */
.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555555;
  font-size: 18px;
}

/* 输入框和选择框样式 */
.form-group input,
.form-group select {
  width: 90%;
  padding: 10px 12px;
  border: 1px solid #cccccc;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #42b983;
  outline: none;
  transform: scale(1.02); /* 获取焦点时的放大效果 */
  box-shadow: 0 0 5px rgba(66, 185, 131, 0.5); /* 阴影效果 */
}

/* 记住我复选框样式 */
.form-group.remember-me {
  display: flex;
  align-items: center;
}

.form-group.remember-me input {
  width: auto;
  margin-right: 8px;
}

.form-group.remember-me label {
  margin: 0;
  font-size: 16px;
  color: #555555;
}

/* 提交按钮样式 */
button {
  width: 100%;
  padding: 12px;
  background-color: #8edc97;
  letter-spacing: 13px;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s ease-in-out; /* 添加按钮悬停动画 */
}

button:hover {
  background-color: #aadaaf;
}

/* 链接样式 */
.register-page p {
  text-align: center;
  margin-top: 20px;
  color: #666666;
  font-size: 16px;
}

.register-page a {
  color: #2d579c;
  text-decoration: none;
  font-weight: bold;
}

.register-page a:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-box {
    flex-direction: column;
    max-width: 90%;
  }

  .promo-image {
    display: none; /* 隐藏图片区域，保持在小屏幕上表单更简洁 */
  }
}

@media (max-width: 480px) {
  .register-page {
    padding: 20px;
  }

  .register-page h2 {
    font-size: 20px;
  }

  button {
    font-size: 16px;
    padding: 10px;
  }
}
</style>
