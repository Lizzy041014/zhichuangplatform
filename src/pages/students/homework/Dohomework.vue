<template>
<div class="homeworkDetail">
  <div class="bread">
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item style='font-size:20px;'  :to="{ path: '/studentHomework' }">我的作业</el-breadcrumb-item>
      <el-breadcrumb-item style='font-size:20px;' >{{ homeworkList.title}}</el-breadcrumb-item>
      <el-breadcrumb-item style='font-size:20px;' >提交作品</el-breadcrumb-item>
    </el-breadcrumb>
  </div>
  <div class="homework">
    <div class="detail">
      <h2>{{ homeworkList.title}}</h2>
      <div>
        <span>状态：{{homeworkList.state==1?"进行中":"已截至"}}</span>
        <span>发布者：{{homeworkList.user.name}}</span>
      </div>
    </div>
    <div class="description">
      <span style="font-size:18px;">作业描述：</span>
      <p v-html=homeworkList.content style="font-size:18px;" ></p>
    </div>
  </div>
  <div class="dohomework">
    <QuillEditor id="content" v-model="content" style="height:200px"/>
    <button class="submit" @click="submitHomeWork">提交作品</button>
  </div>
<!--  作业提交成功的对话框-->
  <el-dialog v-model="dialogFormVisible" title="提示" width="350">
    <h2 style="font-size:18px;color:#4e5b8f;padding:10px">{{homeworkList.title}}</h2>
    <span style="font-size:18px;color:#4e5b8f; padding:10px;">提交成功</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="closeHomework">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</div>
</template>

<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import {useRoute} from "vue-router/dist/vue-router";
import {ref} from "vue";
import {getHomeworkById, submitHomework} from "../../../api/front/homework";
import QuillEditor from '@/components/QuillEditor.vue';
import {useRouter} from "vue-router";
import {ElMessage} from "element-plus";
const route = useRoute();
const router=useRouter();
// 获取homeworkId<!--根据id查看作业-->
const homeworkId = ref(route.params.id);
const homeworkList=ref({});
const getHomeWorkById=(homeworkId)=>{
  getHomeworkById(homeworkId).then(res=>{
    console.log(res.data);
    homeworkList.value=res.data;
  })
}
getHomeWorkById(homeworkId.value);

const dialogFormVisible=ref(false);


//做作业
const content=ref('');
const submission=ref({
  homeworkId:'',
  userId:'',
  submitStatus:2,
  content:'',
  gradeStatus:0,
  score:0
})
const submitHomeWork=()=>{
  if(!content.value){
    ElMessage.warning("作业内容不能为空！");
  }else{
    dialogFormVisible.value=true;
    submission.value.homeworkId=homeworkId.value;
    submission.value.userId=localStorage.getItem("id");
    submission.value.content=content.value;
    //添加提交记录
    submitHomework(submission.value).then(res=>{
      console.log(res.data);
    })
  //
  }
}

const closeHomework=()=>{
  dialogFormVisible.value = false;
  router.push('/studentHomework');
}


</script>



<style scoped>

/* 整体页面背景 */
.homeworkDetail {
  width:80%;
  background-color: #f4f4f9;
  margin:0 auto;
  /*margin: 0;*/
  font-family: Arial, sans-serif;
  padding: 20px;
}


/* 面包屑导航 */
.bread {
  margin-bottom: 20px;
  padding:20px;
}
.homework{
  background-color: #ffffff;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 作业详情框 */
.detail {
  background-color: #ffffff;
  padding: 15px;
  border-radius: 8px;
  /*margin-bottom: 20px;*/
  /*box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);*/
}

.detail h2 {
  margin-top: 0;
  color: #333333;
}
.detail div{
  display:flex;
}

.detail span {
  display: block;
  margin-bottom: 5px;
  color: #333333;
  margin-right:20px;
}

/* 作业描述 */
.description {
  margin-bottom: 20px;
  padding:20px;
  display: flex;
  align-items: center;
}

.description span {
  margin-right:20px;
  font-weight: bold;
  color: #333333;
}

.description p {
  white-space: pre-line; /* 确保v-html渲染的内容中的换行符被保留 */
  word-break: break-word; /* 防止长单词溢出 */
  color: #666666;
}

/* Quill编辑器样式 */
.dohomework {
  margin-top: 20px;
}

#content {
  border: 3px solid #dcdfe6;
  border-radius: 4px;
  height: 300px;
  transition: border-color 0.3s;
}

#content:focus {
  border-color: #1890ff;
  outline: none;
}

/* 提交按钮（假设存在） */
.submit-button {
  display: block;
  width: 100%;
  height: 40px;
  margin-top: 20px;
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.submit-button:hover {
  background-color: #40a9ff;
}

/* 活动状态和链接颜色 */
a,
.el-breadcrumb__inner.is-link {
  color: #1890ff;
}

/* 提交按钮基本样式 */
.submit {
  display: inline-block;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  background-color: #7aa97f;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  margin:20px;
  margin-left:1200px;

}

/* 悬停时的样式 */
.submit:hover {
  background-color: #48884f;

}

/* 激活（点击）时的样式 */
.submit:active {
  background-color: #6e9a72;
  transform: translateY(0); /* 恢复原始位置 */
}

/* 禁用状态下的样式 */
.submit:disabled {
  background-color: #d9d9d9;
  cursor: not-allowed;
  color: #777;
}

/* 聚焦时的样式（例如通过键盘导航） */
.submit:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.5);
}

</style>