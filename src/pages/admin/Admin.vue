<template>
  <div class="common-layout">
    <el-container>
      <!--      顶部页面布局-->
      <el-header style=" background: darkseagreen; display: flex; justify-content: space-between; height:120px;align-items: center; padding:0px 20px;"  class="header">
        <div class="header-left" style="display: flex; align-items: center;">
          <img src="@/assets/logo.svg" class="logo" alt="Logo">
          <p style="color: rgb(255, 255, 255); margin: 0; padding-left: 10px; font-weight:bold;font-size:25px; letter-spacing: 1px;">教育后台管理系统</p>
          <h3 style="font-size:20px; color: rgb(236,255,232); ">{{username}}</h3>
          <p style="font-size:20px; ">欢迎您！</p>
        </div>
        <div class="right">
          <div class="icon">
            <img src="/src/assets/picture/home11.jpg"width="40px" height="40px">
            <p>
              <router-link  style="font-size:18px; " to="/AdminHome">后台首页</router-link>
            </p>
          </div>
          <div class="icon">
            <img src="/src/assets/picture/personal11.jpg" width="20px" height="20px">
            <p style="font-size:18px; ">个人信息</p>
          </div>
          <div class="icon">
            <img src="/src/assets/picture/password11.png" width="20px" height="20px">
            <p style="font-size:18px; " >修改密码</p>
          </div>
          <div class="icon">
            <img src="/src/assets/picture/exit11.png" width="20px" height="20px">
            <p >
              <router-link style="font-size:18px; "  to="/">返回主页</router-link>
            </p>
          </div>
        </div>

      </el-header>
      <el-container class="container" >
        <!--        侧边导航栏-->
        <el-aside width="200px" style="font-size:18px;!important;" height="auto" >
          <div class="item" >
            <el-row class="tac">
              <el-col :span="12">
                <el-menu
                    active-text-color="#ffd04b"
                    background-color="darkseagreen"
                    text-color="#fff"
                    default-active="2"
                    class="el-menu-vertical-demo"
                    @open="handleOpen"
                    @close="handleClose"
                    :router="true"
                    style="font-size:18px;!important;"
                >
                  <el-sub-menu index="1">
                    <template #title>
                      <span  style="font-size:18px;!important;" >用户管理</span>
                    </template>
                    <el-menu-item-group>
                      <el-menu-item index="/user"  style="font-size:18px;!important;" >用户信息列表</el-menu-item>
                    </el-menu-item-group>
                  </el-sub-menu>

                  <el-sub-menu index="2">
                    <template #title>
                      <span  style="font-size:18px;!important;" >课程管理</span>
                    </template>
                    <el-menu-item-group>
                      <el-menu-item index="/studyResource"  style="font-size:18px;!important;" >学习资源列表</el-menu-item>
                      <el-menu-item index="/classroom"  style="font-size:18px;!important;" >教学课堂列表</el-menu-item>
                      <el-menu-item index="/courseList"  style="font-size:18px;!important;" >课程信息列表</el-menu-item>
                      <el-menu-item index="/courseOutline"  style="font-size:18px;!important;" >课程大纲列表</el-menu-item>
                      <el-menu-item index="/checkCourse"  style="font-size:18px;!important;" >课程发布审核</el-menu-item>
                    </el-menu-item-group>
                  </el-sub-menu>

                  <el-sub-menu index="6">
                    <template #title>
                      <span  style="font-size:18px;!important;" >作业管理</span>
                    </template>
                    <el-menu-item-group>
                      <el-menu-item index="/homework"  style="font-size:18px;!important;" >作业信息列表</el-menu-item>
                      <el-menu-item index="/submission"  style="font-size:18px;!important;" >作业提交列表</el-menu-item>
                    </el-menu-item-group>
                  </el-sub-menu>

                  <el-sub-menu index="3">
                    <template #title>
                      <span  style="font-size:18px;!important;" >在线讨论</span>
                    </template>
                    <el-menu-item-group>
                      <el-menu-item index="/question"  style="font-size:18px;!important;" >话题发布列表</el-menu-item>
                      <el-menu-item index="/reply"  style="font-size:18px;!important;" >话题回复列表</el-menu-item>
                    </el-menu-item-group>
                  </el-sub-menu>

                  <el-sub-menu index="4">
                    <template #title>

                      <span  style="font-size:18px;!important;" >考试与测评</span>
                    </template>
                    <el-menu-item index="/exam"  style="font-size:18px;!important;" >试卷信息管理</el-menu-item>
                    <el-menu-item index="/score"  style="font-size:18px;!important;" >学生成绩管理</el-menu-item>
                  </el-sub-menu>
                  <el-sub-menu index="5">
                    <template #title>
                      <span  style="font-size:18px;!important;" >学习进度跟踪</span>
                    </template>
<!--                    <el-menu-item index="/progress">进度数据分析</el-menu-item>-->
                    <el-menu-item index="/notice"  style="font-size:18px;!important;" >提醒通知管理</el-menu-item>
                  </el-sub-menu>
                </el-menu>
              </el-col>
            </el-row>
          </div>
        </el-aside>
        <!--          内容展示页面-->
        <el-main>
          <router-view></router-view>
        </el-main>
        <!--          尾部布局页面-->
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import {ElRow, ElCol, ElMenu} from 'element-plus';
//获取登录的用户Id
const username=ref(localStorage.getItem('username'));
const handleOpen = (key, keyPath) => {
  console.log(key, keyPath);
};

const handleClose = (key, keyPath) => {
  console.log(key, keyPath);
};


</script>

<style scoped>

.custom-aside >>> .el-menu-item,
.custom-aside >>> .el-sub-menu__title {
  font-size: 100px !important;
}
.custom-aside :deep(.el-menu-item),
.custom-aside :deep(.el-sub-menu__title) {
  font-size: 200px !important;
}
a {
  color: #fff;
  text-decoration: none;
}

.logo {
  width: 40px;
  height: 40px;
}

.header {
  display: flex;
  justify-content: space-between;
  padding:10px 20px;
}

.exit {
}

.header-left {
  display: flex;
  gap:10px;
  color:#ffffff;
}

.container{
  display: flex;
  height: auto;
}

.item {
  height: 100vh;
  width: 200px;
  font-size:18px;
  background-color:  darkseagreen !important;;
  /*background-color: #545c64 !important; !* 确保背景颜色被应用 *!*/
}

ul {
  width: 200px;
}

.right {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding:10px;
}

.icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px; /* 控制 img 和 p 之间的间距 */
  margin: 0 10px; /* 控制 icon 之间的间距 */
}

.icon img {
  width: 70px;
  height: 70px;
}

.icon p {
  margin: 0; /* 移除 p 标签的默认 margin */
  font-size: 15px; /* 可以根据需要调整字体大小 */
  color:#FFFFFF;
}
.icon p a{
  margin: 0; /* 移除 p 标签的默认 margin */
  font-size: 15px; /* 可以根据需要调整字体大小 */
  color:#FFFFFF;
}


</style>