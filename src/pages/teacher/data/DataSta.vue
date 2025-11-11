<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/data.png" alt="Paper Icon" class="paper-icon">
      <h2>数据报告</h2>
    </div>
    <div class="right">
      <router-link to="/teacher" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>
  <div class="dataList">
    <div class="header">
      <span  :class="['tab', { 'active': selectedIndex === 0 }]" @click="selectTab(0)">作业情况</span>
      <span style="color:#2c3e50;font-weight: bolder;font-size:20px;">|</span>
      <span :class="['tab', { 'active': selectedIndex ===1 }]" @click="selectTab(1)">考试情况</span>
      <span style="color:#2c3e50;font-weight: bolder;font-size:20px;">|</span>
      <span :class="['tab', { 'active': selectedIndex === 2 }]" @click="selectTab(2)">数据分析</span>
    </div>
    <div class="showContent">
      <div v-if="selectedIndex === 0" class="homework">

        <div style="display: flex; align-items: center;">
          <el-select v-model="homeworkId" placeholder="请选择作业" size="large" style="width: 180px">
            <el-option v-for="item in homeworks" :key="item.id" :label="item.title" :value="item.id"/>
          </el-select>
<!--          <el-input v-model="homeworkId" placeholder="请输入作业编号" size="large" style="width: 180px;"></el-input>-->
          <el-button @click="getStudentGrade" style="padding: 20px;margin-left: 5px;background-color: #c7edcc">查询</el-button>
        </div>

        <table class="custom-table">
          <thead>
          <tr>
            <th>作业名称</th>
            <th>姓名</th>
            <th>提交状态</th>
            <th>批阅状态</th>
            <th>截至时间</th>
            <th>得分</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="(item, index) in homeworkList" :key="index">
            <td>{{ item.name }}</td>
            <td>{{ item.username }}</td>
            <td>{{ item.submitStatus==1?"已提交":"未提交" }}</td>
            <td>{{ item.gradeStatus==1 ?"已批阅":"未批阅"}}</td>
            <td>{{ item.submitTime }}</td>
            <td>{{ item.score }}</td>
          </tr>
          </tbody>
        </table>
      </div>
      <div v-if="selectedIndex === 1" class="exam">

        <div style="display: flex; align-items: center;">
          <el-select v-model="paperId" placeholder="请选择考试" size="large" style="width: 180px">
            <el-option v-for="item in papers" :key="item.id" :label="item.name" :value="item.id"/>
          </el-select>
<!--          <el-input v-model="paperId" placeholder="请输入试卷编号" size="large" style="width: 180px;"></el-input>-->
          <el-button @click="getStudentScore" style="padding: 20px;margin-left: 5px;background-color: #c7edcc">查询</el-button>
          <el-button @click="goData" style="margin-left:850px;background-color: #686f9a;color: #FFFFFF;">导出数据</el-button>
        </div>
        <table class="custom-table">
          <thead>
          <tr>
            <th>考试名称</th>
            <th>姓名</th>
            <th>总分</th>
            <th>小题数</th>
            <th>得分</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="(item, index) in paperList" :key="index">
            <td>{{ item.name }}</td>
            <td>{{ item.username }}</td>
            <td>{{ item.score }}</td>
            <td>{{ item.questionNum }}</td>
            <td>{{ item.totalScore }}</td>
          </tr>
          </tbody>
        </table>
      </div>
      <div v-if="selectedIndex === 2" class="data">
        <SubmissionChart :chartData="submissionData" />
        <!-- 调用作业图表组件，并传递作业数据 -->
        <HomeworkAnalysisChart :data="homeworkList" />
        <ExamScoreAnalysisChart :data="paperList" />
        <!--        <Score :paperList="paperList"></Score>-->
      </div>
    </div>
  </div>
</template>


<script setup>
import Score from "../../students/data/Score.vue";
import SubmissionChart from "./SubmissionChart.vue";
import HomeworkAnalysisChart from './HomeworkAnalysisChart.vue'; // 引入作业图表组件
import ExamScoreAnalysisChart from "./ExamScoreAnalysisChart.vue";
import {getCurrentInstance, nextTick, onMounted, reactive, ref, watch} from 'vue';
import {getListPaper, getPaperById} from "../../../api/front/paper";
import {getHomeworkById} from "../../../api/front/homework";
import * as echarts from "echarts";
import {getSubmissionsByHomeworkId} from "../../../api/teacher/work";
import {getByUsers} from "../../../api/admin/users";
import {findScoresByPaperId} from "../../../api/admin/score";
import {ElMessage} from "element-plus";
import {findAllHomework} from "../../../api/admin/homework";

// 获取全局属性 $xlsx
const { proxy } = getCurrentInstance();
const $xlsx = proxy.$xlsx;
const goData = () => {
  const worksheet = $xlsx.utils.json_to_sheet(paperList.value);
  const workbook = $xlsx.utils.book_new();
  $xlsx.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  // 创建一个 Blob 对象，用于保存文件
  const wbout = $xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });

  // 将二进制字符串转换为 Uint8Array
  function s2ab(s) {
    const buf = new ArrayBuffer(s.length);
    const view = new Uint8Array(buf);
    for (let i = 0; i !== s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
    return buf;
  }

  // 创建一个链接元素用于触发下载
  const blob = new Blob([new Uint8Array(wbout)], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.xlsx";
  a.click();
  URL.revokeObjectURL(url); // 清理内存
};


const name=ref(localStorage.getItem('username'));
// 当前选中的索引
const selectedIndex = ref(0);
// 选择标签的方法
const selectTab = (index) => {
  selectedIndex.value = index;
};

const homeworkId=ref('');
//获取课程成绩
// const chartData = ref({ submitted: 0, notSubmitted: 0 });
const submissionData = ref({ submitted: 0, notSubmitted: 0 });
const homeworkList=ref([]);

const getStudentGrade = async () => {
  try {
    homeworkList.value = [];
    // 获取作业详情
    const homeworkR = await getHomeworkById(homeworkId.value);
    console.log('作业详情:', homeworkR);
    // 根据homeworkId获取所有提交记录
    const homeworkRes = await getSubmissionsByHomeworkId(homeworkId.value);
    console.log('提交记录:', homeworkRes);
    // 遍历所有提交记录
    for (const item of homeworkRes.data) {
      // 获取用户信息
      const users = await getByUsers(item.userId);
      console.log('用户信息:', users);
      // 更新提交状态统计数据
      if (item.submitStatus === 'submitted') {
        submissionData.value.submitted++;
      } else {
        submissionData.value.notSubmitted++;
      }
      // 将每个提交记录的信息添加到homeworkList中
      homeworkList.value.push({
        name: homeworkR.data.title,
        score: item.score || 0, // 如果没有得分则默认为0
        submitStatus: item.submitStatus,
        gradeStatus: item.gradeStatus,
        submitTime: item.submitTime,
        username: users.data.name,
      });
    }
  } catch (error) {
    console.error('获取学生成绩失败:', error);
  }
};

// 调用函数以获取成绩
// getStudentGrade();


const paperId = ref('');
//获取考试成绩
const paperList=ref([]);
const getStudentScore= async () => {
  try {
    paperList.value = [];
    const paperR = await getPaperById(paperId.value);
    console.log(paperR);
    const paperRes = await findScoresByPaperId(paperId.value);
    console.log(paperRes);

    for (const item of paperRes.data.content) {
        const users = await getByUsers(item.studentId);
        paperList.value.push({
        name: paperR.data.name,
        username: users.data.name,
        score:paperR.data.score,
        questionNum: paperR.data.questionNum,
        totalScore: item.score,
      });
    }
  } catch (error) {
    console.error('获取学生成绩失败:', error);
  }
}
// getStudentScore();

//获取考试的作态

const papers = ref([]);
const homeworks = ref([]);

// 初始化数据
onMounted(async () => {
  try {
    const paperRess = await getListPaper();
    papers.value = paperRess.data.content;
    console.log(papers.value);
    const homeworkRes = await  findAllHomework();
    homeworks.value = homeworkRes.data;
    console.log(homeworks.value);
  } catch (error) {
    ElMessage.error("加载课程或课堂失败！");
  }
});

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


/* 设置容器的布局 */
.dataList {
  width: 80%;
  margin: 0 auto;
  height: auto;
}

.header {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #ccc;
}
.header span{
  font-size: 20px;
  color: #333;
  padding: 5px 10px;
}

.tab {
  cursor: pointer;
  font-size: 16px;
  color: #333;
  padding: 5px 10px;

}
.tab:last-child{
  border:none;
}

.tab:not(:last-child) {
  margin-right: 10px; /* 确保前两个span之间有间距 */
}

.tab.active {
  font-size: 22px;
  color: #344d9b;
  font-weight: bold;
}

.showContent {

}


.homework,
.exam,
.data {
  display: none;
}

/* 使用 :nth-child 选择器确保只有特定的 div 显示 */
.showContent > div:nth-child(n+1):nth-child(-n+3) {
  margin:20px 0px;
  display: block;
  background-color: #FFFFFF;
  box-shadow: 0px 0px 1px 1px #CACCC7;
  padding: 20px;
}
/* 定制表格样式 */
.custom-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 18px;
  margin-top: 20px;
}

.custom-table th,
.custom-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.custom-table th {
  background-color: #f5f7fa;
  color: rgba(148, 148, 148, 0.77);
  font-weight: bold;
  font-size:20px;
  height: 40px;
}

.custom-table tr:nth-child(even) {
  background-color: #f9fafc;
}

.custom-table tr:hover {
  background-color: #aab5cb;
  color:#FFFFFF;
}

.custom-table tr{
  color: rgba(148, 148, 148, 0.77);
  /*font-weight: bold;*/
  font-size:18px;
}
.custom-table tr td{
  height: 40px;
  font-weight: normal;
}
.custom-table .cell {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 如果需要调整列宽 */
.custom-table th:first-child,
.custom-table td:first-child {
  width: 280px;
}

.custom-table th:nth-child(2),
.custom-table td:nth-child(2) {
  width: 200px;
}


</style>