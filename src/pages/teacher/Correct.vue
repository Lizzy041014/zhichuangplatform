<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/photo/pi.png" alt="作业列表" class="paper-icon">
      <h2>作业列表</h2>
    </div>
    <div class="right">
      <router-link to="/TeacherHomework" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>

  <div class="exam">
    <div class="content">
      <ul>
        <li v-for="(item, index) in studentList" :key="index" class="paper-item">
          <div class="info">
            <div class="title">
              <span :class="{ 'ongoing': item.gradeStatus === 1 }">{{ item.gradeStatus === 1 ? '已批改' : '未批改' }}</span>
              <span style="font-size:18px;">{{ item.username }}</span>
              <span v-if="item.score !== null && item.score !== undefined&& item.score !== 0" style="font-size:18px;margin-left:20px;">分数：{{item.score}}</span>
            </div>
            <div class="time">
              <span><img src="/src/assets/picture/时间.png" width="22px"></span>
              <span>提交时间：{{ item.submitTime }}</span>
            </div>
          </div>
          <div class="functions">
            <div @click="handleView(index, item)" class="function-item">
              <img src="/src/assets/photo/det.png" alt="作业详情">
              <span style="color:#2c3e50;font-weight: 500">作业详情</span>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <el-dialog v-model="ViewVisible" title="作业详情"  center width="700" height="600px" draggable>
      <el-form :model="ViewForm">
        <el-form-item label="作业编号" :label-width="'70px'" prop="homeworkIdd" >
          <el-input v-model="ViewForm.homeworkIdd" autocomplete="off" />
        </el-form-item>
        <el-form-item label="学  号" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="ViewForm.userId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="姓  名" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="ViewForm.username" autocomplete="off" />
        </el-form-item>
        <el-form-item label="作业内容" :label-width="'70px'" prop="content" >
          <el-input type="textarea" :rows="4" v-model="ViewForm.content" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
        <el-form-item label="作业分数" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="ViewForm.score" autocomplete="off" />
        </el-form-item>
        <el-form-item label="教师反馈" :label-width="'70px'" prop="teacherFeedback" class="custom-form-item">
          <el-input type="textarea" :rows="4" v-model="ViewForm.teacherFeedback" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="ViewVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUpdate">确定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>

<!--s-->
</template>

<script setup>
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router/dist/vue-router.mjs";
import {ElMessage} from "element-plus";
import {
  getByUsers,
  getSubmissionsByHomeworkId, updateGradeStatus,
  updateStudentScore,
  updateSubmission,
  updateSubmitStatus
} from "../../api/teacher/work";

const route=useRoute();
const homeworkId=ref(route.params.id);
//作业
const studentList=ref([])

// 获取学生姓名
const getStudentName = async (userId) => {
  try {
    const res = await getByUsers(userId);
    return res.data.name || '未知'; // 假设响应中有一个 name 字段
  } catch (err) {
    console.error('获取学生姓名失败', err);
    return '未知';
  }
};

// 获取作业提交列表
const getStudent = async () => {
  try {
    const res = await getSubmissionsByHomeworkId(homeworkId.value);
    // console.log(res.data);
    studentList.value = await Promise.all(
        res.data.map(async (item) => {
          const studentName = await getStudentName(item.userId);
          return {
            id: item.id,
            homeworkId: item.homeworkId,
            username: studentName,
            userId: item.userId, // 使用从 getStudentName 获取的学生姓名
            content: item.content,
            FileUrl: item.FileUrl,
            submitTime: item.submitTime,
            score: item.score,
            teacherFeedback: item.teacherFeedback,
            submitStatus: item.submitStatus,
            gradeStatus: item.gradeStatus,
          };
        })
    );
  } catch (err) {
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  }
};

onMounted(() => {
  getStudent();
});

let ViewVisible=ref(false);

const ViewForm=ref({
  id:'',
  homeworkIdd:homeworkId.value,
  userId:'',
  username:'',
  content:'',
  FileUrl:'',
  score:0,
  teacherFeedback:'',
  submitStatus:1,
  gradeStatus:0,
});

const handleView = (index, item) => {
  ViewVisible.value = true;
  Object.assign(ViewForm.value, {
    id: item.id,
    userId: item.userId,
    content: item.content,
    score: item.score,
    teacherFeedback: item.teacherFeedback,
    submitStatus: item.submitStatus,
    gradeStatus: item.gradeStatus,
  });
  console.log(ViewForm.value.gradeStatus);
  console.log(ViewForm.value.score);
};

const submitUpdate = async () => {
  try {
    // 创建一个包含所有更新操作的 Promise 数组
    const promises = [
      await updateStudentScore(ViewForm.value.id, ViewForm.value.score),
      await updateSubmitStatus(ViewForm.value.id, 1),
      await updateGradeStatus(ViewForm.value.id, 1)
    ];

    // 使用 Promise.all 并行执行这些操作
    const results = await Promise.all(promises);

    // 根据每个请求的结果更新状态
    studentList.value.score = results[0].data;
    studentList.value.submitStatus = 1;
    studentList.value.gradeStatus = 1;
    ViewForm.value.gradeStatus = 1;

    ElMessage.success("批改成功！");
    ViewVisible.value = false;
    await getStudent();
  } catch (error) {
    // 如果有任何一个请求失败，进入这里处理错误
    console.error("提交更新时出错:", error);
    ElMessage.error("批改失败，请稍后再试。");
  }
};

// const submitUpdate=()=>{
//   updateStudentScore(ViewForm.value.id,ViewForm.value.score).then(res=>{
//     studentList.value.score=res.data;
//     console.log(res.data);
//   })
//   updateSubmitStatus(ViewForm.value.id,1).then(res=>{
//     studentList.value.submitStatus=1;
//   })
//   updateGradeStatus(ViewForm.value.id,1).then(res=>{
//     studentList.value.gradeStatus=1;
//     ViewForm.value.gradeStatus=1;
//   })
//     ElMessage.success("批改成功！");
//     ViewVisible.value=false;
//     getStudent();
//     // return;
// }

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

/* 对于小屏幕设备的响应式设计 */
@media (max-width: 768px) {
  .bread {
    flex-direction: column; /* 在小屏幕上堆叠排列 */
    align-items: flex-start; /* 左对齐 */
  }

  .right {
    margin-top: 10px; /* 在小屏幕上增加顶部间距 */
  }
}
.exam {
  width: 80%;
  margin-left: 150px;
}

.selected {
  padding: 20px;
  display: flex;
  justify-content: space-between; /* 子元素之间分配空间 */
  align-items: center; /* 垂直居中对齐 */
  gap: 10px; /* 元素之间的间距 */
  flex-wrap: wrap; /* 如果需要换行 */
}

/* 为包含 span 的 div 设置 flex-grow，使其占用剩余空间 */
.selected > div {
  display: flex;
  flex-grow: 1;
  gap: 10px; /* 继续维持 span 之间的间距 */
}

.selected span:nth-child(1) {
  font-weight: bolder;
}

.selected span {
  padding: 8px 12px;
  color: #464343;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.selected span.selected-status {
  background-color: #78a87e; /* 选中时的背景色 */
  color: white;
}

/* 可以为按钮单独设置样式 */
.selected button {
  margin-top: 10px;
  padding: 20px;
  margin-right: -30px; /* 按钮与右侧边界的距离 */
  background-color: #78a87e;
}
.paper-item {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  width: 100%; /* 占满父容器的宽度 */
  min-height: 100px; /* 最小高度，根据需要调整 */
  /*box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); !* 添加阴影效果 *!*/
  display: flex;
  /*flex-direction: column;*/
  align-items: center;
  justify-content: space-between; /* 确保内容在上下之间均匀分布 */
  transition: 0.3s ease-in-out;
}
.paper-item:hover{
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
}
.info{
  margin-top:10px;
  margin-left:20px;
}
.title {
  font-size: 1.5rem; /* 较大的字体 */
  font-weight: bold;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}
.title span{
  color:#2c3e50;
}

.title span:first-child {
  font-size:16px;
  padding:10px;
  width:60px;
  text-align: center;
  letter-spacing: 1px;
  border-radius: 20px;
  margin-right: 10px;
  background-color: #dc3545;
  color:#FFFFFF; /* 状态颜色（可以自定义） */
}

.title .ongoing {
  font-size:16px;
  padding:10px;
  width:60px;
  text-align: center;
  letter-spacing: 1px;
  border-radius: 20px;
  margin-right: 10px;
  color:#FFFFFF;
  background-color: #28a745 !important;; /* 考试中的状态颜色 */
}


.time {
  font-size: 0.9rem; /* 较小的字体 */
  color: #6c757d; /* 灰色 */
  margin-bottom: 10px;
  margin-top:20px;
  display: flex;
  align-items: center;
}
.time span{
  margin-right:10px;
  /*margin-right: 20px;*/
}

.functions {
  display: flex;
  margin-right: 20px;
  /*justify-content: flex-end; !* 将 functions 部分置于最右边 *!*/
}

.function-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-left: 20px;
}

.function-item img {
  width: 50px; /* 根据需要调整图标大小 */
  height: auto;
  margin-bottom: 5px;
}

.function-item span {
  font-size: 1rem;
}

.dialog-footer {
  text-align: right;
}

</style>