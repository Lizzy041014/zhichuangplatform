<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/notice.png" alt="添加通知" class="paper-icon">
      <h2>添加通知</h2>
    </div>
    <div class="right">
      <router-link to="/TeacherNotice" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>


  <div class="addhomework">
    <div class="m-4">
      <p>课堂名称:</p>
      <div class="item">
        <el-select v-model="classroomId" placeholder="请选择课堂" size="large" style="width: 180px">
          <el-option v-for="item in classrooms" :key="item.id" :label="item.name" :value="item.id"/>
        </el-select>
      </div>

      <p>提醒列表:</p>
      <div class="item">
        <el-input v-model="userId" placeholder="请输入用户ID" size="large" style="width: 200px;"></el-input>
      </div>

      <!-- 通知类型 -->
      <p>通知类型:</p>
      <div class="item">
        <el-radio-group v-model="type">
          <el-radio :label="0">系统通知</el-radio>
          <el-radio :label="1">课程更新</el-radio>
          <el-radio :label="2">考试提醒</el-radio>
          <el-radio :label="3">作业提示</el-radio>
        </el-radio-group>
      </div>

      <p>通知标题:</p>
      <div class="item">
        <el-input v-model="title" placeholder="请输入通知内容" size="large" style="width: 200px;"></el-input>
      </div>

      <!-- 输入的具体内容 -->
<!--      <p style="text-align: left; margin-left: 20px; margin-top: 10px; margin-bottom: 10px;">通知内容:</p>-->
      <div class="text-center">
        <div class="item full-width">
          <quill-editor v-model="message" contentType="html" />
        </div>
      </div>


    </div>

    <!-- 提交按钮 -->
    <div class="button-container">
      <el-button type="primary" @click="handleSubmit" style="padding:20px;font-size:20px;margin-bottom: 20px;margin-left: 1300px;">
        提交
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import QuillEditor from '../../components/QuillEditor.vue';
import {getList} from '../../api/admin/course';
import {getAllClassrooms} from "../../api/admin/classroom";
import {addNotice} from "../../api/admin/notice";
// import {addNotice} from "../../api/teacher/work";

// 表单数据
const title = ref('');
const classroomId = ref('');
const userId = ref(localStorage.getItem('id'));
const type = ref('');
const message = ref('');
const status = ref('0'); // 默认设置为进行中

// 下拉菜单数据
const courses = ref([]); // 存储课程列表
const classrooms = ref([]); // 存储课堂列表

// 初始化数据
onMounted(async () => {
  try {
    const coursesRes = await getList();
    courses.value = coursesRes.data;
    const classroomsRes = await getAllClassrooms();
    console.log(classroomsRes)
    classrooms.value = classroomsRes.data;
  } catch (error) {
    ElMessage.error("加载通知失败！");
  }
});

const handleSubmit = async () => {
  try {
    // 确保所有必填字段都有值
    // if (!classroomId.value || !userId.value || !type.value || title.value === null || message.value === null) {
    //   ElMessage.warning("请填写所有必填项！");
    //   return;
    // }

    const noticeData = {
      classroomId: classroomId.value,
      userId: userId.value,
      title: title.value,
      createId: localStorage.getItem("id"),
      type: type.value,
      message: message.value,
      readStatus: 0, // 确保状态是一个整数
    };

    await addNotice(noticeData);
    ElMessage.success("通知添加成功");
    resetForm();
  } catch (error) {
    console.error(error); // 记录错误信息以便调试
    ElMessage.error("通知添加失败：" + error.message);
  }
};
// 定义重置表单的方法
const resetForm = () => {
  title.value = '';
  userId.value = '';
  message.value = '';
  type.value = '';
  classroomId.value = '';
  status.value = '0'; // 默认设置为进行中
};
</script>

<style scoped>
.bread {
  /*width:75%;*/
  margin:0 auto;
  display: flex;
  justify-content: space-between; /* 将子元素分隔在容器的两端 */
  align-items: center; /* 垂直居中对齐 */
  padding: 10px 30px; /* 根据需要调整内边距 */
  background-color: #f8f9fa; /* 背景色 */
  border-bottom: 1px solid #e9ecef; /* 底部边框 */
}

.left, .right {
  display: flex;
  align-items: center; /* 垂直居中对齐 */
}
.left h2{
  margin-left: 20px;
}
.right{
  margin-right: 50px;
}
.left img.paper-icon {
  margin-right: 10px; /* 图片与标题之间的间距 */
  width: 60px; /* 设置图片宽度 */
  height: auto; /* 保持图片比例 */
}

.right img.return-icon {
  margin-right: 5px; /* 返回图标与文本之间的间距 */
  width: 30px; /* 设置返回图标宽度 */
  height: auto; /* 保持图片比例 */
}
h2,a{
  text-decoration: none;
  color:#464343;
}
.right .return-link {
  text-decoration: none; /* 移除默认下划线 */
  color:#464343;
  font-weight: bolder;
  display: flex;
  align-items: center;
}

.right .return-link:hover {
  color: #55965c;
}

.right span {
  font-size: 1rem; /* 文字大小 */
  margin-left: 0px; /* 返回文字与图标的间距 */
}

a{
  text-decoration: none;
  color: #464343;
}
.addclassroom{
  width:100%;
  margin:0 ;
  margin-left: -200px;
  padding:20px;
  text-align: center;
}

.addclassroom {
  width: 100%;
  margin: 0;
  padding: 20px;
  text-align: center;
}

.m-4 {
  margin-top: 30px;
  margin-left: 100px;
  margin-right: 100px;
  display: flex; /* 使用 Flexbox */
  justify-content: center; /* 子项居中排列 */
  align-items: flex-start; /* 对齐到顶部 */
  flex-wrap: wrap; /* 允许换行 */
  gap: 10px; /* 减少 item 之间的间距 */
}

.item {
  flex: 1; /* 每个 item 占据相等的空间 */
  max-width: 20%; /* 控制每个 item 的最大宽度 */
  margin: 5px; /* 减少 item 之间的间距 */
  box-sizing: border-box; /* 确保 padding 和 border 包含在元素的宽度和高度之内 */
}

.item.full-width {
  flex: 1;
  width: 80%; /* 让富文本编辑器占据全部宽度 */
  max-width: 80%;
  margin-top: 5px; /* 给富文本编辑器添加一些顶部间距 */
}

.text-center {
  display: flex;
  justify-content: center;
  width: 100%;
}

.button-container {
  display: flex;
  justify-content: center; /* 让按钮水平居中 */
  margin-top: 20px; /* 与富文本编辑器保持一定距离 */
}

/* 容器样式 */
.double ul {
  color: #464343;
  list-style: none;
  padding: 0;
  margin: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 30px; /* 控制卡片之间的间距 */
  justify-content: left; /* 居中对齐 */
}

/* 卡片样式 */
.double ul li {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 250px;
  height:250px;
  text-align: center;
  padding: 16px;
  box-sizing: border-box;
  /*flex-grow: 1;*/
}

/* 链接样式 */
.double ul li a {
  color: #464343;
  color: inherit;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /*height: 100%;*/
}

/* 标题样式 */
.double ul li h3 {
  margin: 0 0 8px;
  font-size: 1.2em;
}

/* 图片样式 */
.double ul li img {
  width: 100px;
  height: 100px;
  margin: 8px 0;
  border-radius: 50%;
  border:1px solid #686f9a;
  box-shadow: 0px 0px 1px 1px #d2d2d2;
  transition: 0.4s ease-in-out;
}
.double ul li img:hover{
  box-shadow: 0px 0px 3px 3px #686f9a;
}

/* 教师名字样式 */
.double ul li p {
  margin: 8px 0;
  font-size: 1.1em;

}

/* 详细信息样式 */
.double ul li .detail {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 8px;
}

/* 状态和人数样式 */
.double ul li .detail span {
  font-size: 0.9em;
}

</style>