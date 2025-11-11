<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/paper (2).png" alt="Paper Icon" class="paper-icon">
      <h2>在线考试</h2>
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
        <li v-for="(item, index) in paperList" :key="index" class="paper-item">
          <div class="info">
            <div class="title">
              <span :class="{ 'ongoing': item.state === 1 }">{{ item.state === 1 ? '考试中' : '已截至' }}</span>
              <span>{{ item.name }}</span>
            </div>
            <div class="time">
              <span>满分：{{ item.score }}</span>
              <span>小题数：{{ item.items.length }}</span>
              <span>考试时长：{{ item.paperLimittime }}</span>
            </div>
          </div>
          <div class="functions">
            <div @click="showPaper(item)" class="function-item">
              <img src="/src/assets/picture/详情.png" alt="Details Icon">
              <span>详情</span>
            </div>
            <div v-if="item.state === 1">
              <router-link
                  :to="{ name: 'ExamPage', params: { id: item.id }}"
                  class="function-item"
              >
                <img src="/src/assets/picture/考试_考试.png" alt="Start Exam Icon">
                <span style="color:#2c3e50;font-weight: 500">开始考试</span>
              </router-link>
            </div>
            <div v-else>
              <a @click="ViewScore(item.id)"
                  :to="{ name: 'ExamPage', params: { id: item.id }}"
                  class="function-item"
              >
                <img src="/src/assets/picture/完成.png" alt="Start Exam Icon">
                <span style="color:#2c3e50;font-weight: 500">查看成绩</span>
              </a>
            </div>
          </div>
        </li>
      </ul>
    </div>
<!--    详情的表单-->
    <el-dialog v-model="showVisibe" :title=detailForm.name width="500" center>
      <div class="dialog-content">
        <div class="info-item">
          <span>满分:</span>
          <p>{{ detailForm.score }}</p>
        </div>
        <div class="info-item">
          <span>小题数:</span>
          <p>{{ detailForm.questionNum }}</p>
        </div>
        <div class="info-item">
          <span>答题人数:</span>
          <p>{{ detailForm.paperNum }}</p>
        </div>
        <div class="info-item">
          <span>考试时长:</span>
          <p>{{ detailForm.paperLimittime }}</p> <!-- 假设 duration 是考试时长 -->
        </div>
        <div class="info-item">
          <span>创建者:</span>
          <p>{{ name }}</p>
        </div>
      </div>
    </el-dialog>
<!--    查看成绩-->
    <el-dialog v-model="View" title="查看成绩" width="500">
        <p style="font-size: 18px;">姓名：<span>{{username}}</span></p>
        <p style="font-size: 18px;">成绩：<span style="color: #e34343;">{{score.score}}</span></p>
    </el-dialog>
  </div>
</template>

<script setup>
import {ref} from "vue";
import {getListByState, getListPaper} from "../../../api/front/paper";
import {getByUsers} from "../../../api/front/users";
import {findScoresByPaperId} from "../../../api/admin/score";
const username=localStorage.getItem("username");
const selectedStatus=ref('all'); // 默认选中的状态
const statuses=ref([
  { label: '状态', value: '' }, // 这个不会被选择，仅作为标签
  { label: '全部', value: 'all' },
  { label: '正在进行', value: 'ongoing' },
  { label: '已结束', value: 'ended' }
]) ;
const selectStatus = (value) => {
  if (value) { // 确保不改变 "状态" 的选中状态
    selectedStatus.value = value;
    paperList.value=[];
    if (value === 'all') {
      getList();
    } else if(value=='ongoing'){
      getByStatusList(1);
    }else if(value=='ended'){
      getByStatusList(0);
    }
  }
};

const getList=()=>{
  getListPaper().then(res=>{
    paperList.value=res.data.content;
    console.log(paperList.value);
  })
}
getList();

const showVisibe=ref(false);
const detailForm=ref({});
const name=ref('');
const showPaper=(item)=>{
  showVisibe.value=true;
  getByUsers(item.userId).then(res=>{
    name.value=res.data.name;
  })
  detailForm.value=item;
  console.log(detailForm);
}

//根据状态获取数据
const getByStatusList=(id)=>{
  getListByState(id).then(res=>{
    paperList.value=res.data.content;
  })
}


const paperList=ref([]);

//查看试卷
const View=ref(false);
const score=ref({});
const ViewScore=(id)=>{
  View.value=ref(true);
  findScoresByPaperId(id).then(res=>{
    // console.log(res.data.content.studentId);
    res.data.content.forEach(item=>{
     if(item.studentId==localStorage.getItem('id')){
        score.value=item;
     }
    })
  })
  console.log(id);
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
  /*background-color: #f9f9f9; !* 默认背景色 *!*/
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
}
.time span{
  margin-right: 20px;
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

/* 对话框整体样式 */
.el-dialog {
  border-radius: 12px;
}

.el-dialog__header {
  background-color: #f8f9fa;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}

.el-dialog__title {
  font-size: 1.25rem;
  font-weight: bold;
}

.el-dialog__body {
  padding: 20px;
}

.dialog-content {
  display: flex;
  flex-direction: column;
  gap: 10px; /* 信息项之间的间距 */
}

.dialog-content h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
  color: #343a40;
}

.info-item {
  display: flex;
  align-items: center;
  /*justify-content: space-between;*/
  padding: 8px 0;
  gap: 20px;
  border-bottom: 1px solid #e9ecef;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item span {
  font-size: 0.9rem;
  color: #6c757d;
}

.info-item strong {
  font-size: 1rem;
  color: #343a40;
}


</style>