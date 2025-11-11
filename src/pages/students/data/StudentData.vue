<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/data.png" alt="Paper Icon" class="paper-icon">
      <h2>我的报告</h2>
    </div>
    <div class="right">
      <router-link to="/student" class="return-link">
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
import Score from "./Score.vue";
import SubmissionChart from "./SubmissionChart.vue";
import HomeworkAnalysisChart from './HomeworkAnalysisChart.vue'; // 引入作业图表组件
import ExamScoreAnalysisChart from "./ExamScoreAnalysisChart.vue";
import {nextTick, onMounted, reactive, ref, watch} from 'vue';
import {getScoreByStudentId} from "../../../api/front/scores";
import {getPaperById} from "../../../api/front/paper";
import {getHomeworkById, submitHomeworkDetail, submitHomeworkStudent} from "../../../api/front/homework";
import * as echarts from "echarts";
const name=ref(localStorage.getItem('username'));
// 当前选中的索引
const selectedIndex = ref(0);
// 选择标签的方法
const selectTab = (index) => {
  selectedIndex.value = index;
};
//获取课程成绩
// const chartData = ref({ submitted: 0, notSubmitted: 0 });
const submissionData = ref({ submitted: 0, notSubmitted: 0 });
const homeworkList=ref([]);
const getStudnetGrade=()=>{
  submitHomeworkStudent(localStorage.getItem('id')).then(res=> {
    res.data.forEach(item1 => {
      getHomeworkById(item1.homeworkId).then(res => {
        homeworkList.value.push({
          name: res.data.title,
          score: item1.score,//得分
          submitStatus: item1.submitStatus,//作业提交状态
          gradeStatus: item1.gradeStatus,
          submitTime: item1.submitTime,
          username:localStorage.getItem("username")
        })
        // 更新提交情况数据
        item1.submitStatus === 1 ? submissionData.value.submitted++ : submissionData.value.notSubmitted++;
      })
    })
  })
}
getStudnetGrade();
//获取考试成绩
const paperList=ref([]);
const getStudentScore=()=> {
  getScoreByStudentId(localStorage.getItem('id')).then(res => {
    const data = res.data.content;
    data.forEach(item1 => {
      getPaperById(item1.paperId).then(res => {
        paperList.value.push({
          name: res.data.name,
          score: res.data.score,
          questionNum: res.data.questionNum,
          totalScore: item1.score,//得分
          username:localStorage.getItem("username"),

        })
      })
    })
  })
}
getStudentScore();

//获取考试的作态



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