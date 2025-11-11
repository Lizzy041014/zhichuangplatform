<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/homework.png" alt="我的作业" class="paper-icon">
      <h2>我的作业</h2>
    </div>
    <div class="right">
      <router-link to="/student" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>
  <div class="exam">
    <div class="selected">
          <span v-for="(status, index) in statuses" :key="index"
                :class="{ 'selected-status': selectedStatus === status.value }"
                @click="selectStatus(status.value)">
            {{ status.label }}
          </span>
    </div>
    <div class="content">
      <ul>
        <li v-for="(item, index) in homeworkList" :key="index" class="paper-item">
          <div class="info">
            <div class="title">
              <span :class="{ 'ongoing': item.state === 1 }">{{ item.state === 1 ? '提交中' : '已截至' }}</span>
              <span style="font-size:18px;">{{ item.title }}</span>
            </div>
            <div class="time">
              <span><img src="/src/assets/picture/时间.png" width="22px"></span>
              <span>{{ item.createdTime }}</span>
              <span>至</span>
              <span>{{ item.endTime }}</span>
            </div>
          </div>
          <div class="functions">
            <router-link v-if="item.state === 1"
                :to="{ name: 'Dohomework', params: { id: item.id }}"
                class="function-item"
            >
              <img src="/src/assets/picture/submitHomework.png" alt="提交作业">
              <span style="color:#2c3e50;font-weight: 500">提交作业</span>
            </router-link>
            <a v-else
                          @click="viewHomework(item)"
                         class="function-item"
            >
              <img src="/src/assets/picture/查看作品.png" alt="查看作品">
              <span style="color:#2c3e50;font-weight: 500">查看作品</span>
            </a>
          </div>
        </li>
      </ul>
    </div>
<!--    作业详情的弹框-->
    <!-- 作业详情的弹框 -->
    <el-dialog v-model="ViewDialog" title="作业详情">
      <div class="dialog-content">
        <!-- 作业标题 -->
        <div class="section">
          <h3>{{ homeworkDetail.title }}</h3>
        </div>
        <!-- 作业描述 -->
        <div class="section" style="display: flex;align-items: center;">
          <div class="label">作业描述：</div>
          <div class="content" v-html="homeworkDetail.content"></div>
        </div>
        <!-- 学生回答 -->
        <div class="section" style="display: flex;align-items: center;">
          <div style="margin-right:5px;font-weight: bold;">{{homeworkDetail.username}} </div>
          <div>学生 回答：</div>
          <div class="content" v-html="homeworkDetail.response"></div>
        </div>
        <!-- 教师反馈 -->
        <div style="margin-top:20px; display: flex;gap:10px;align-items: center;" v-if="homeworkDetail.teacherFeedback" class="section feedback-section">
          <div class="label">教师反馈：</div>
          <div class="feedback" >{{ homeworkDetail.teacherFeedback }}</div>
        </div>
      </div>
      <!-- 状态以及分数 -->
      <div class="section status-section">
        <div class="status" style="padding: 20px;">
          <div style="margin-top:-20px;margin-bottom:20px;" class="score" v-if="homeworkDetail.gradeStatus==1">
            <span>分数：{{homeworkDetail.score}}</span>
          </div>
          <span>提交状态：</span>
          <span style="color:#0B57D0;margin-right:15px;" >{{ homeworkDetail.submitStatus==1?'已提交':'未提交' }}</span>
          <span>批阅状态：</span>
          <span  style="color:#0B57D0;">{{homeworkDetail.gradeStatus==1?"已批阅":'未批阅'}}</span>

        </div>
      </div>
    </el-dialog>

  </div>
</template>

<script setup>
import {computed, ref} from "vue";
import {getListByStatusHomework, getListHomework, submitHomeworkDetail} from "../../../api/front/homework";

const selectedStatus=ref('all'); // 默认选中的状态
const statuses=ref([
  { label: '状态', value: '' }, // 这个不会被选择，仅作为标签
  { label: '全部', value: 'all' },
  { label: '正在进行', value: 'ongoing' },
  { label: '已截至', value: 'ended' }
]) ;

//作业
const homeworkList=ref([]);
const selectStatus = (value) => {
  if (value) { // 确保不改变 "状态" 的选中状态
    selectedStatus.value = value;
    homeworkList.value=[];
    if (value === 'all') {
      getList();
    } else if(value=='ongoing'){
      getByStatusListHomework(1);
    }else if(value=='ended'){
      getByStatusListHomework(0);
    }
  }
};

const getByStatusListHomework=(id)=>{
  getListByStatusHomework(id).then(res=>{
    homeworkList.value=res.data.content;
  })
}

const getList=()=>{
  getListHomework().then(res=>{
    homeworkList.value=res.data.content;
  })
}
getList();

//查看作业
const ViewDialog=ref(false);
const homeworkDetail=ref({
  title:'',
  content:'',
  username:'',
  response:'',
  score:0,
  submitStatus:1,
  gradeStatus:0,
  teacherFeedback:'',
});

const viewHomework=(item)=>{
  ViewDialog.value=true;
  homeworkDetail.value.title=item.title;
  homeworkDetail.value.content=item.content;
  homeworkDetail.value.username=localStorage.getItem("username");
  submitHomeworkDetail(item.id).then(res=>{
    console.log(res.data);
      homeworkDetail.value.response=res.data[0].content;
      homeworkDetail.value.score=res.data[0].score;
      homeworkDetail.value.submitStatus=res.data[0].submitStatus;
      homeworkDetail.value.gradeStatus=res.data[0].gradeStatus;
      homeworkDetail.value.teacherFeedback=res.data[0].teacherFeedback;

    // console.log();
  }).catch(err=>{
    homeworkDetail.value.response=null;
    homeworkDetail.value.score=null;
    homeworkDetail.value.submitStatus=null;
    homeworkDetail.value.gradeStatus=null;
    homeworkDetail.value.teacherFeedback=null;
  })
}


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
.exam{
  width:80%;
  margin-left:150px;
}

.selected {
  padding:20px;
  display: flex;
  gap: 10px; /* 元素之间的间距 */
}
.selected span:nth-child(1){
  /*font-size:22px;*/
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
.dialog-content {
  padding: 20px;
}

.section {
  margin-bottom: 20px;
}

.section h3 {
  margin-top: 0;
  font-size: 1.2em;
  color:#2c3e50;
}

.label {
  font-weight: bold;
  color: #666;
  margin-bottom: 8px;
  display: block;
  font-size:16px;
}

.content {
  background-color: #f9f9f9;
  padding: 10px;
  border-radius: 4px;
  word-break: break-word;
}

.status-section {
  display: flex;
  align-items: center;
}

.status {
  margin-right: 20px;
  font-weight: normal;
  color: #333;
}

.score-label {
  margin-left: auto;
}

.score {
  font-weight: bold;
  color: #dc0000;
}

.feedback-section .feedback {
  background-color: #f9f9f9;
  /*padding: 10px;*/
  border-radius: 4px;
  word-break: break-word;
  font-size:16px;
  color: #1890ff;
}
</style>