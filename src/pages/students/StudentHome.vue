<template >
  <div class="student">
    <div class="header">
      <div class="person">
        <img :src="imageUrl" width="100px">
        <h2>你好！{{userName}}</h2>
      </div>
      <div class="functions">
        <ul>
          <li v-for="(item,index) in functions" :key="index">
            <RouterLink :to="{path:item.url}">
              <img :src="item.src" width="80px">
              <h3>{{item.name}}</h3>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
    <div class="classroom">
      <div class="selected">
        <span v-for="(status, index) in statuses" :key="index"
              :class="{ 'selected-status': selectedStatus === status.value }"
              @click="selectStatus(status.value)">
          {{ status.label }}
        </span>
      </div>
      <div class="addClassroom">
        <div class="btns">
      <span @click="toggleView('double')">
        <img src="/src/assets/picture/double.png" width="40px" height="40px" alt="Double View">
      </span>
          <span @click="toggleView('list')">
        <img src="/src/assets/picture/list.png" width="40px" height="40px" alt="List View">
      </span>
        </div>
        <div class="add">
          <button class="addBtns" @click="enrollClassroom()">加入教学课堂</button>
        </div>
      </div>
      <div class="content">
        <div v-if="currentView === 'double'" class="double">
          <!-- 双视图内容 -->
          <ul>
            <li v-for="(item, index) in classrooms" :key="item.id">
              <router-link :to="{name:'Course',params:{id:item.courseId}}">
                  <h3>{{item.name}}</h3>
                  <img alt="老师头像" :src="item.imageUrl">
                  <p>{{item.teacherName}}</p>
                  <div class="detail">
                    <span>{{item.number}}</span>
                    <span style="color: #88bb8d;font-weight: bold">{{item.status==1?'进行中':'已截至'}}</span>
                  </div>
              </router-link>
            </li>
          </ul>
        </div>
        <!-- 列表视图 -->
        <div v-if="currentView === 'list'" class="list">
          <table class="classList">
            <thead>
            <tr>
              <th>序号</th>
              <th>课堂名称</th>
              <th>管理员</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in classrooms" :key="item.id">
              <td>{{ index + 1 }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.teacherName }}</td>
              <td>{{item.status==1?'进行中':'已结束'}}</td>
              <td>
                <router-link :to="{name:'Course',params:{id:item.courseId}}">详情</router-link>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
<!--        没有数据-->
        <div v-if="!classrooms || classrooms.length === 0" style="width:100%;height:100px;display: flex;flex-direction: column;justify-content: center;align-items: center;">
          <img src="/src/assets/picture/noneData.png" width="200px">
          <p style="color: #686f9a;margin-top: 10px;font-size: 18px;margin-top:10px;">没有数据!</p>
        </div>
        <!--      页码-->
        <div class="demo-pagination-block">
          <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :background="background"
              layout=" prev, pager, next, jumper"
              :total="10"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
          />
        </div>
    </div>
    </div>
  </div>
  <!-- 加入课堂的弹窗-->
  <el-dialog v-model="dialogFormVisible" center title="加入教学课堂" width="300">
    <el-form :model="Classroom" >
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
import {addClassroom, getStudentByStudent} from "../../api/front/enrollClass";
import {getByCourseId} from "../../api/front/course";
import {ElMessage} from "element-plus";
import {getByInvitationCode} from "../../api/front/classroom";
import {getClassroomByTeacherId} from "../../api/admin/classroom";
//获取当前用户的信息
const imageUrl=ref("");
const userName=ref('');
const studentId=ref('');
const getPersonData=()=>{
  imageUrl.value=localStorage.getItem('userAvatar');
  userName.value=localStorage.getItem("username");
  studentId.value=localStorage.getItem("id");
}
getPersonData();
//功能选项
const functions=ref([
  {src:'/src/assets/picture/notice.png',name:'系统通知',url:'/studentNotice'},
  {src:'/src/assets/picture/homework.png',name:'我的作业',url:'/studentHomework'},
  {src:'/src/assets/picture/paper (2).png',name:'我的考试',url:'/studentExam'},
  {src:'/src/assets/picture/data.png',name:'我的报告',url:'/studentData'}
])

const selectedStatus=ref('all'); // 默认选中的状态
const statuses=ref([
  { label: '状态', value: '' }, // 这个不会被选择，仅作为标签
  { label: '全部', value: 'all' },
  { label: '正在进行', value: 'ongoing' },
  { label: '已结束', value: 'ended' }
]) ;


//页码
const currentPage=ref(1);
const pageSize=ref(10);
const background=ref(null);
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
};


//对应学生的课堂信息
const classrooms=ref([]);
//
const getClassroom= async (studentId)=>{
  try {
    const res = await  getStudentByStudent(studentId);
    classrooms.value = res.data;

  }catch (error) {
    console.error("Failed to fetch classrooms", error);
  }
}

getClassroom(studentId.value);



// 选择状态并根据状态筛选课堂
const selectStatus = async (value) => {
  if (value && value !== '') { // 确保不改变 "状态" 的选中状态
    currentPage.value = 1;
    selectedStatus.value = value;

    if (value === 'all') {
      await getClassroom(studentId.value);
    } else {
      await filterClassroomsByStatus(value);
    }
  }
};

// 根据状态筛选课堂
const filterClassroomsByStatus = async (status) => {
  // 首先获取所有课堂
  await getClassroom(studentId.value);
  console.log(classrooms.value);
  // 然后根据状态筛选课堂
  classrooms.value = classrooms.value.filter(classroom1 => {
    return classroom1.status === (status === 'ongoing' ? 1 : 0);
  });
};





//布局
const currentView=ref('double');
const toggleView=(view)=> {
  currentView.value = view;
}


const dialogFormVisible = ref(false);
const Classroom = reactive({
  code:''
})
// 显示对话框并设置当前课程的邀请码
const addClassroomForm=ref({
  classroomId:'',
  studentId:''
})
const enrollClassroom = () => {
  dialogFormVisible.value = true;
};


// 确认按钮点击事件处理函数
const handleConfirm = () => {
  if (Classroom.code) {
    getByInvitationCode(Classroom.code).then(res=>{
      console.log(res);
        if(res.data){
          addClassroomForm.value.classroomId=res.data.id;
          addClassroomForm.value.studentId=localStorage.getItem("id");
          joinClassroom();
          Classroom.code='';
        }else{
          ElMessage("课堂码不存在，请联系管理员");
          Classroom.code='';
        }
    })
  } else {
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
        getClassroom(studentId.value);
      }
    })
  } catch (error) {
    ElMessage.error('加入课堂失败,请重试');
    console.log(err);
  }
};







</script>

<style scoped>
a{
  text-decoration: none;
  color: #464343;
}
.student{
  width:80%;
  margin:0 auto;
  padding:20px;
}
.header{
  border-radius: 10px;
  height:200px;
  background-color: #FFFFFF;
  box-shadow: 0px 0px 2px 2px #eae9e9;
  display:flex;
  justify-content: space-between;
}
.person {
  padding-left:20px;
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  gap: 10px; /* 可选：给图片和文本之间添加间距 */
}

.person img {
  width:100px;
}
.person h2{
  color: #464343;
  padding-left:20px;
}

.person img{
  border-radius: 50%;
  width:80px;
}

.functions{
  margin-left:100px;
}
.functions ul li{
  display: inline-block;
  padding:20px;
  margin-right:40px;
  text-decoration: none;
}

.classroom{
  /*background-color: #FFFFFF;*/
  margin:20px auto;
  /*padding:20px;*/
  border-radius: 10px;
  /*height: 400px;*/
  background-color: #FFFFFF;
  box-shadow: 0px 0px 2px 2px #eae9e9;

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

.addClassroom{
  display: flex;
  justify-content: space-between;
  /*justify-content: center;*/
  align-items: center;
}
.btns{
  margin-left:30px;
}
.btns span{
  margin-right: 10px;
}
.add{
  padding-right:60px;
}
.addBtns{
  height:40px;
  padding:10px 10px;
  border:none;
  border-radius: 10px;
  color:#FFFFFF;

  background-color: #84b289;
  transition: 0.3s ease-in-out;
  cursor: pointer;
}
.addBtns:hover{
  background-color: #686f9a;
  box-shadow: 0px 0px 8px 4px #989696;
}

.double, .list {
  padding: 20px;
  /*width: 80%;*/
  margin:0 auto;
  text-align: center;
}



.btns span {
  cursor: pointer;
  margin-right: 10px;
}

.add {
  margin-top: 20px;
}

.addBtns {
  padding: 10px 20px;
  font-size: 16px;
}

.classList {
  width: 95%;
  border-collapse: collapse;
  margin:20px auto;
  /*margin-top: 20px;*/
  border-spacing: 0; /* 移除单元格之间的间距 */
}

.classList th {
  padding: 15px 10px;
  /*text-align: left;*/
}
.classList td{
  padding: 10px 10px;
}

.classList th {
  background-color: #90c295;
  font-weight: bold;
  color:#FFFFFF;
}

.classList tr{
  /*padding:20px 0;*/
  transition: 0.3s ease-in-out;
  /*background-color: #f9f9f9; !* 保留交替行颜色以提高可读性 *!*/
}

.classList tr:hover {
  background-color: rgba(236, 236, 236, 0.71);
}

.classList a {
  padding: 10px 10px;
  font-size: 16px;
  font-weight: bold;
  color: #8c84b2;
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


.demo-pagination-block{
  margin:100px;
  margin-left:1000px;
  padding:20px;
  font-size:18px;
  /*float: right;*/
}
</style>