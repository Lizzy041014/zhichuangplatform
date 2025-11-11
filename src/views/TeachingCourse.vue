<template>
  <div class="teaching">
    <div class="header">
      <div class="header_left">
        <h2>教学课堂</h2> <span>Teaching Classroom</span>
      </div>
      <div class="header_right">
        <img src="/src/assets/picture/classes.png" width="258px">
      </div>
    </div>
    <div class="content">
      <div class="btns">
        <button
            :class="['btn', { 'active': selectItem=== 'all' }]"
            @click="selectStatus('all')">
          全部
        </button>
        <button
            :class="['btn', { 'active': selectItem === 'ongoing' }]"
            @click="selectStatus('ongoing')">
          进行中
        </button>
        <button
            :class="['btn', { 'active': selectItem === 'ended' }]"
            @click="selectStatus('ended')">
          已结束
        </button>
        <div class="search">
          <el-input v-model="classRoom" @keyup.enter="searchData" style="width: 240px" placeholder="请输入查找课堂" />
        </div>
      </div>
      <div class="lists">
        <ul class="course-list">
          <li v-for="(item, index) in CourseList" :key="item.id || index" class="course-item">
            <router-link :to="{name:'Course',params:{id:item.courseId}}" >
              <div class="cnt">
                <h3>{{ item.name }}</h3>
                <img :src="item.imageUrl" alt="课程图片">
                <p>{{ item.username }}</p>
              </div>
            </router-link>
              <div class="options">
                <el-button :disabled="item.status !== 1"  @click="enrollClassroom(item.invitationCode,item.id)">加入课堂</el-button>
                <span>{{ item.status === 1 ? '进行中' : '已结束' }}</span>
              </div>
          </li>
        </ul>
      </div>
    </div>
    <!-- 分页按钮 -->
    <div class="pagination-buttons">
      <button :disabled="currentPage === 1" @click="prevPage()">上一页</button>
      <button :disabled="currentPage === totalPages" @click="nextPage()">下一页</button>
    </div>
  </div>

  <!-- 加入课堂的弹窗-->
  <el-dialog v-model="dialogFormVisible" title="加入课堂" width="300">
    <el-form :model="Classroom" v-if="Code !== null">
      <el-form-item label="请输入课堂码" >
        <el-input v-model="Classroom.code" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirm">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import {reactive, ref} from "vue";
import {getByClassroom, getClassroomByStatus, getClassroomList} from "../api/front/classroom";
import {ElMessage} from "element-plus";
import {addClassroom} from "../api/front/enrollClass";
const CourseList =ref([]);
//分页按钮
const currentPage=ref(1);
const totalPages=ref(0); // 总页数，这里假设为10页
const itemsPerPage=ref(12); // 每页显示的项目数量
const selectItem=ref('all');
const selectStatus=(name)=>{
  selectItem.value=name;
  currentPage.value=1;
  getData(selectItem.value);
}

const getData=(name)=>{
  CourseList.value=[];
  if(name=='all'){
    getClassroomList(currentPage.value,itemsPerPage.value).then(res=>{
      CourseList.value=res.classrooms;
      totalPages.value=res.total;
      console.log(CourseList.value);
    })
  } else if(name=='ongoing'){
    getClassroomByStatus(1,currentPage.value,itemsPerPage.value).then(res=>{
      totalPages.value=res.total;
      CourseList.value=res.classrooms;
    })
  }else if(name=='ended'){
    getClassroomByStatus(0,currentPage.value,itemsPerPage.value).then(res=>{
      totalPages.value=res.total;
      CourseList.value=res.classrooms;
    })
  }

}
getData();


//模糊查找操作
const classRoom=ref('');
const searchData=()=>{
 if(classRoom.value===""){
   selectStatus("all");
 }else{
   getByClassroom(classRoom.value).then(res=>{
     CourseList.value=res.data;
     classRoom.value="";
   })
 }
}

const prevPage=()=> {
  if (currentPage.value > 1) {
    currentPage.value--;
    getData(selectItem.value);
  }
}
prevPage();
const nextPage=()=> {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    getData(selectItem.value);
  }
}
nextPage();

selectStatus("all");

//加入课堂
const addClassroomForm=ref({
  classroomId:'',
  studentId:''
})
const dialogFormVisible = ref(false);
const Classroom = reactive({
  code:''
})
//当前课程的邀请码
const Code=ref('');
// 显示对话框并设置当前课程的邀请码
const enrollClassroom = (code,id) => {
  dialogFormVisible.value = true;
  Code.value = code;
  Classroom.code = ''; // 清空输入框
  addClassroomForm.value.classroomId=id;
};

// 确认按钮点击事件处理函数
const handleConfirm = () => {
  if (Code.value === null || Code.value === Classroom.code) {
    // 获取当前学生id
    addClassroomForm.value.studentId=localStorage.getItem('id');
    joinClassroom();
  } else {
    // 如果邀请码不匹配，提示用户
    ElMessage.error('课堂码不正确，请重新输入');
  }
  dialogFormVisible.value = false; // 关闭对话框
};

// 加入课堂的逻辑
const joinClassroom = async () => {
  try {
    addClassroom( addClassroomForm.value).then(res=>{
      console.log(res);
      if(res.code==200){
        // 实现加入课堂的具体逻辑
        ElMessage.success('加入课堂成功！');
      }
    })
  } catch (error) {
    ElMessage.error('加入课堂失败,请重试');
    console.log(err);
  }
};



</script>

<style scoped>
/*头部制作*/
.header {
  border-radius: 8px;
  width:75%;
  display: flex;
  margin:10px auto;
  justify-content: space-between; /* 左右对齐 */
  align-items: center; /* 垂直居中对齐 */
  padding: 20px;
}

.header_left {
  max-width: 50%; /* 确保文本不会过长 */
}

.header_left h2 {
  font-size: 1.6rem; /* 大标题字体大小 */
  color: #343a40; /* 深色文本 */
  margin: 0;
  font-weight: bold;
}

.header_left span {
  display: block;
  font-size: 1rem; /* 副标题字体大小 */
  color: #6c757d; /* 较浅的灰色 */
  margin-top: 8px;
  font-style: italic;
}

.header_right img {
  max-width: 100%; /* 确保图片适应容器 */
  height: auto;
  border-radius: 8px; /* 图片圆角 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
}


/* 整体容器 */
.content {
  width:75%;
  margin:60px auto;
}

.btns {
  display: flex;
  /*justify-content: center; !* 水平居中 *!*/
  gap: 10px; /* 按钮之间的间距 */
  margin-bottom: 20px;
}

.btns .btn {
  padding: 12px 24px; /* 增加内边距以提供更多的点击区域 */
  background-color: #94bd98; /* 更柔和的背景颜色 */
  color: white;
  border: none;
  border-radius: 8px; /* 添加圆角 */
  cursor: pointer;
  font-size: 1rem; /* 调整字体大小 */
  transition: background-color 0.3s, box-shadow 0.3s, transform 0.2s; /* 添加更多过渡效果 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* 默认阴影 */
  text-align: center;
  white-space: nowrap;
}

.btns .btn:hover {
  background-color: #7f8c93; /* 悬停时稍微变浅 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15); /* 加强阴影 */
  transform: translateY(-2px); /* 稍微上移模拟按下效果 */
}

/* 设置 ul 容器的样式 */
.course-list {
  display: flex;
  flex-wrap: wrap; /* 允许换行 */
  gap: 30px; /* 设置 li 之间的间距 */
  padding: 0;
  margin: 0;
  list-style: none;
}

/* 设置 li 元素的样式 */
.course-item {
  background-color: #ffffff;
  box-shadow: 0 0 6px 4px rgba(0, 0, 0, 0.1); /* 四周添加阴影 */
  border-radius: 8px; /* 可选：圆角 */
  width: calc(280px - 20px); /* 每一行显示三个项目，减去gap */
  box-sizing: border-box;
  overflow: hidden;
  gap:30px;
  text-decoration: none; /* 移除 router-link 默认下划线 */
  color: inherit; /* 继承文本颜色 */
  transition: 0.3s ease-in-out;
}
a{
  text-decoration: none;
}
/* 如果你还想要在鼠标悬停时有更强的阴影效果，可以添加以下样式 */
.course-item:hover {
  box-shadow: 0 0 6px 6px rgba(0, 0, 0, 0.15); /* 更强的四周阴影 */
}
.cnt {
  padding: 16px;
  display: flex;
  align-items: center;
  flex-direction: column
}
.cnt h3{
  color:#333;
  list-style: none;
  text-decoration: none;
}

.cnt img {
  width:50px;
  border-radius: 50%;
  border:1px solid #c76262;
  height: auto;
  display: block;
}
.cnt p{
  color:#333;
}
.options {
  border-top: 1px solid #ddd; /* 上边框 */
  padding: 8px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.options span{
  color:#84b289;
  font-weight: normal;
}

.btn {
  background-color: white; /* 默认背景色 */
  border: 1px solid #ccc;
}

.btn.active {
  background-color: #7f8c93; /* 悬停时稍微变浅 */
  color: white; /* 改变文字颜色以确保可读性 */
}
.search {
  margin-left:650px;

}

/* 操作选项 */
.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-top: 1px solid #ddd;
}

.options button {
  background-color: #6cb07e;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.options button:hover {
  background-color: #557e60;
}

.options span {
  font-weight: bold;
}


.pagination-buttons {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  margin-bottom: 40px;
}

.pagination-buttons button {
  padding: 8px 16px;
  margin: 0 4px;
  background-color:   #99cb9f;
  color: white;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
}

.pagination-buttons button:hover:not(:disabled) {
  background-color: #90b694;
}

.pagination-buttons button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

</style>