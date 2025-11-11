<template>
  <div class="register-wrapper">
    <!-- 注册页容器 -->
    <div class="register-box">
      <!-- 宣传图片区域 -->
      <div class="promo-image">
        <img src="@/assets/picture/222.png" alt="宣传图" />
      </div>
      <!-- 注册表单区域 -->
      <div class="register-page">
        <h2>秋秋在线学习平台注册</h2>
        <form @submit.prevent="handleRegisterSuccess">
          <div class="form-group">
            <label for="name">真实姓名</label>
            <input type="text" v-model="name" id="name" required />
          </div>
          <div class="form-group">
            <label for="account">账号</label>
            <input type="text" v-model="account" id="account" required />
          </div>
          <div class="form-group">
            <label  for="phone">手机号</label>
            <input  type="text" v-model="phone" id="phone" required />
          </div>
          <div class="form-group">
            <label for="password">密码</label>
            <input type="password" v-model="password" id="password" required />
          </div>
          <div class="form-group">
            <label for="confirmPassword">确认密码</label>
            <input type="password" v-model="confirmPassword" id="confirmPassword" required />
          </div>
          <div style="display:flex">
            <div class="form-group" >
              <label for="roleId" >用户角色</label>
              <select style="margin-left: 16px;"  v-model="roleId" id="roleId" required>
                <option value="3">学生</option>
                <option value="2">教师</option>
                <option value="1">管理员</option>
              </select>
            </div>

          </div>
          <button type="submit">注册</button>
        </form>
        <p>已有账号？<a @click="showLoginModal">去登录</a></p>
      </div>
    </div>
  </div>

</template>

<script setup>

import {ElMessage} from "element-plus";
import {ref} from "vue";
import {useRouter} from "vue-router";
import {createUser} from "../api/front/users";

const emit = defineEmits(['toggleModals']);

const showLoginModal = () => {
  // 发送事件给父组件，请求隐藏注册模态框并显示登录模态框
  emit('toggleModals', { login: true, register: false });
};

    const name = ref('');
    const account = ref('');
    const password = ref('');
    const confirmPassword = ref('');
    const roleId = ref(3); // 默认选择学生
    // const stu_number = ref('');
    const phone=ref("");
    const router = useRouter();

    const handleRegisterSuccess = async () => {
      if (password.value !== confirmPassword.value) {
        ElMessage.warning('密码不匹配');
        return;
      }

      try {
        const data=ref({
          name: name.value,
          password: password.value,
          account: account.value,
          roleId: roleId.value,
          phone:phone.value,
          gender:'女',
          imageUrl:'https://ali-cdn.educoder.net/images/avatars/User/1418264?t=1687761570',
          description:''
        })
        const [response] = await Promise.all([createUser(data.value)]) ;
        console.log(response);
        if (response.code=== 200) {
          ElMessage.success("注册成功，请登录！");
          emit('toggleModals', { login: true, register: false });
        } else {
            ElMessage.error('注册失败，请重试');
        }
      } catch (error) {
        console.error('注册失败:', error);
        ElMessage.error('注册失败，请重试');
      }
    };

</script>

<style scoped>
/* 外层容器，确保页面中央悬挂 */
.register-wrapper {
  max-width: 1000px;
  width: 100%;
  height: 530px;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  /*margin-left:40px;*/
  /*height: 85vh;*/
  background-color: #f5f5f5;

}

/* 注册页的整体盒子，包含图片和表单，确保高度一致 */
.register-box {
  display: flex;
  max-width: 1000px;
  height: 530px;
  width: 100%;
  background-color: #ffffff;
  border-radius: 15px;
  box-shadow: 0 0 12px rgba(66, 185, 131, 0.6); /* 边缘发光效果 */
  overflow: hidden;
  /*animation: floatUpAndDown 3s ease-in-out infinite; !* 上下浮动动画 *!*/
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.register-box:hover {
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
  background-color: #78889d;
  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-image img {
  max-width: 100%;
  height: auto;
}

/* 注册表单区域 */
.register-page {
  flex: 1;
  padding: 20px 40px;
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
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

/* 标签样式 */
.form-group label {
  flex-basis: 80px; /* 固定标签宽度，确保一致 */
  color: #555555;
  font-size: 16px;
  margin-right: 10px;
}

/* 输入框和选择框样式 */
.form-group input,
.form-group select {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #cccccc;
  border-radius: 5px;
  font-size: 16px;
  transition: all 0.3s ease; /* 添加动画过渡 */
}

.form-group input:focus,
.form-group select:focus {
  border-color: #42b983;
  outline: none;
  transform: scale(1.02); /* 获取焦点时的放大效果 */
  box-shadow: 0 0 5px rgba(66, 185, 131, 0.5); /* 阴影效果 */
}

/* 提交按钮样式 */
button {
  width: 100%;
  padding: 12px;
  background-color: #8edc97;
  letter-spacing: 13px;
  color: #FFFFFF;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.3s ease, background-color 0.3s; /* 添加按钮悬停动画 */
}

button:hover {
  background-color: #aadaaf;
}

/* 链接样式 */
.register-page p {
  text-align: center;
  margin-top: 20px;
  color: #666666;
  font-size: 14px;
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
  .register-box {
    flex-direction: column;
    max-width: 90%;
    height: auto; /* 高度改为自适应以适应小屏幕 */
    animation: none; /* 移除浮动动画 */
    box-shadow: 0 0 10px rgba(66, 185, 131, 0.6);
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
    font-size: 18px;
    padding: 10px;
  }
}
a{
  cursor: pointer;
}
</style>