<template >
<!--  面包屑导航-->
  <div class="bread">
    <div class="left">
      <img src="/src/assets/photo/classroom.png" alt="添加课堂" class="paper-icon">
      <h2>添加课堂</h2>
    </div>
    <div class="right">
      <router-link to="/teacher" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>
<!--  第一层框-->
  <div class="addclassroom">
    <div class="m-4">
      <p>课程类别:</p>
     <div class="item">
       <el-select
           v-model="categoryId" placeholder="请选择课程方向" size="large" style="width: 240px"
          >
         <el-option v-for="item in category" :key="item.id"
                    :label="item.name" :value="item.id"/>
       </el-select>
     </div>
      <p>课程子类:</p>
      <div class="item">
        <el-select
            v-model="coursesId" placeholder="请选择课程子类" size="large" style="width: 240px">
          <el-option
              v-for="item in courses" :key="item.id"
              :label="item.name" :value="item.id"/>
        </el-select>
      </div>
      <p>课程名称:</p>
      <div class="item">
        <el-select
            v-model="courseId" placeholder="请选择课程名称" size="large" style="width: 240px">
          <el-option
              v-for="item in course" :key="item.id"
              :label="item.name" :value="item.id"/>
        </el-select>
      </div>
    </div>

    <div class="m-4">
      <p>课堂名称:</p>
      <div class="item">
        <el-input v-model="name" placeholder="请输入课堂名称" size="large" style="width: 240px"></el-input>
      </div>
      <p>课堂状态:</p>
      <div class="item">
        <el-input v-model="status" placeholder="进行中" size="large" style="width: 240px"></el-input>
      </div>
      <p>课堂邀请码:</p>
      <div class="item">
          <el-input v-model="invitationCode" placeholder="自动生成" size="large" style="width: 180px;" readonly></el-input>
          <el-button type="primary" @click="refreshInvitationCode" style="margin-left: 10px;">点击刷新</el-button>
      </div>
    </div>

    <p style="text-align: left;margin-left: 150px;margin-top: 30px;">课堂描述:</p>
    <!-- 富文本编辑器 -->
    <div class="text-center">
      <div class="item full-width">
        <quill-editor v-model="description" contentType="html" />
      </div>
    </div>

    <!-- 按钮 -->
    <div class="button-container">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
    </div>

  </div>
</template>

<script setup>
import {onMounted, ref, watch} from "vue";
import {getListBycate} from "../../api/front/category";
import {ElMessage} from "element-plus";
import {getByPId} from "../../api/admin/courses";
import {getByAllByCId} from "../../api/front/StuCourse";
import {postClassroom} from "../../api/front/classroom";
import QuillEditor from '../../components/QuillEditor.vue';
import {getByUsers} from "../../api/front/users";
//获取当前用户的信息
const userName=ref('');
const teacherId=ref('');
const getPersonData=()=>{
  userName.value=localStorage.getItem("username");
  teacherId.value=localStorage.getItem("id");
}
getPersonData();

const categoryId = ref(null);
const coursesId = ref(null);
const courseId=ref();

const category = ref([]); // 存储课程类别的列表
const courses = ref([]);  // 存储课程子类的列表
const course = ref([]);  // 存储课程子类的列表
// 获取所有课程类别
const getCategory = async () => {
  try {
    const res = await getListBycate(1, 7);
    category.value = res.data.map(item => ({ name: item.name, id: item.id }));
  } catch (err) {
    console.error(err);
    ElMessage.error("课程方向获取失败！");
  }
};

// 根据选择的类别ID获取课程子类
const getSubcategories = async (parentId) => {
  if (!parentId) return;
  try {
    const res = await getByPId(parentId);
    courses.value = res.data.map(item => ({ id: item.id, name: item.name, categoryId: item.categoryId }));
  } catch (err) {
    console.error(err);
    ElMessage.error("获取子类失败！");
  }
};

onMounted(() => {
  getCategory();
  invitationCode.value = generateInvitationCode(); // 初始化邀请码
});

// 监听 categoryId 的变化，当其变化时自动调用 getSubcategories
watch(categoryId, async (newId) => {
  if (newId !== null) {
    await getSubcategories(newId);
  }
}, { immediate: true }); // 立即执行一次以处理初始值

// 监听 coursesId 的变化，当其变化时自动调用 getSecond
watch(coursesId, async (newId) => {
  if (newId !== null) {
    await  getByCourse(newId);
  }
}, { immediate: false }); // 不立即执行，等待用户选择

// 通过子类ID获取课程
const getByCourse = async (coursesId) => {
  try {
    const res = await getByAllByCId(coursesId);
    course.value=res.data.map(item => ({ id: item.id, name: item.name, coursesId:item.coursesId,categoryId: item.categoryId }));
  } catch (err) {
    console.log(err);
  }
};

// 输入框和富文本编辑器的数据
const name = ref('');
const status = ref('');
const invitationCode = ref('');
const description = ref('');

const background=ref(null);

//学生用户列表
const classList=ref({
  courseId:'',
  teacherId:'',
  name:'',
  description:'',
  status:'',
  invitationCode:'',
  teacher:{}
});

//查询所有数据
const handleSubmit=()=>{
 getByUsers(localStorage.getItem('id')).then(res=>{
    classList.value.teacher.value=res.data;
  })
  // console.log(courseId.value);
  classList.value.courseId=courseId.value;
  classList.value.teacherId=localStorage.getItem('id');
  classList.value.name=name.value;

  classList.value.description=description.value;
  classList.value.status = status.value === '已截止' ? 0 : 1;
  classList.value.invitationCode=invitationCode.value;
  postClassroom(classList.value).then(res=>{
    // classList.value=res.data;
      if(res.code==200){
        ElMessage.success("课堂已经添加成功！请前往主页查看吧!");
        // 成功后重置表单
        resetForm();
      }
  }).catch(err=>{
    console.log(err);
    ElMessage.error("添加失败");
  })
}

// 随机生成四位大写字母的邀请码
const generateInvitationCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    const index = Math.floor(Math.random() * chars.length);
    code += chars[index];
  }
  return code;
};

// 刷新邀请码
const refreshInvitationCode = () => {
  invitationCode.value = generateInvitationCode();
};

// 定义一个重置表单的方法
const resetForm = () => {
  categoryId.value = null;
  coursesId.value = null;
  courseId.value = null;
  name.value = '';
  status.value = ''; // 或者设置为默认值 "进行中"
  invitationCode.value = generateInvitationCode(); // 重新生成邀请码
  description.value = '';
  course.value = []; // 清除课程子类选项
  courses.value = []; // 清除课程类别选项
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