<template>
<!--头部的轮播图-->
  <div class="home">
      <div class="part1">
<!--        二级菜单侧边栏-->
        <div class="aside">
            <ul>
              <li v-for="(item,index) in category" :key="index"
                  @mouseenter="showSubMenu(index)"
                  @mouseleave="hideSubMenu">
                  <!--一级菜单：-->
                <router-link :to="{ name: 'CourseDisplay', query: { id: item.id, subCategoryId: 'all' } }">{{item.name}}</router-link>
                <!-- 子菜单 -->
                <ul class="submenu" :class="{ 'show': activeIndex === index }">
                  <li v-for="(subItem, subIndex) in SubItems" :key="subIndex">
                    <router-link :to="{ name: 'CourseDisplay', query: { id: item.id, subCategoryId: subItem.id } }">{{ subItem.name }}</router-link>
                  </li>
                </ul>
              </li>
              <li><router-link :to="{ name: 'CourseDisplay', query: { id: 'all', subCategoryId: 'all' } }" style="padding: 3px 12px;">更多</router-link></li>
            </ul>
        </div>
<!--        轮播图-->
        <div class="" style=" width:1000px;border-radius: 10px; ">
          <div class="block text-center" m="t-4">
            <el-carousel trigger="click" height="300px" style="border-radius: 0 10px 10px 0;">
              <el-carousel-item v-for="item in imgs" :key="item">
                <h3 class="small justify-center" text="2xl">
                  <img :src="item.src" width="1000px" height="300px">
                </h3>
              </el-carousel-item>
            </el-carousel>
          </div>
        </div>
      </div>
      <div class="part3">
        <h2>
          <h3>程序设计与软件工程课程方向</h3>
          <span> Computer Programming and Software Engineering Courses</span>
        </h2>
        <div class="part3Cnt">
<!--          程序设计与软件工程课程方向-->
          <div class="courseList">
            <ul>
              <li v-for="(item, index) in course" :key="index" class="course-item">
                <router-link :to="{name:'Course',params:{id:item.id}}" style="color:#2c3e50;">
                  {{ item.name }}
                </router-link>
              </li>
            </ul>
          </div>
          <div class="courseImg">
              <img src="https://public.educoder.net/HomeDiscipline/1" width="600px">
          </div>
        </div>
      </div>
    <!--          热门学习资源-->
    <div class="part4">
      <h2>
        <h3>热门学习资源</h3>
        <span> Popular Learning Resources</span>
      </h2>
      <div class="part4Cnt">
        <ul class="course-list">
          <li v-for="(item, index) in courseHot" :key="index" class="items">
            <router-link :to="{name:'Course',params:{id:item.id}}">
              <img :src="item.photo" alt="Course Image" width="250px" height="200px">
              <h3>{{ item.name }}</h3>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<!--      <div class="part2">-->
<!--&lt;!&ndash;        新闻咨询&ndash;&gt;-->
<!--          <div class="newsList">-->

<!--          </div>-->

<!--      </div>-->
<!--https://public.educoder.net/HomeDiscipline/4-->


<script setup>

import {reactive,ref} from "vue";
import {getByisHot, getList} from "../api/front/course";
import {getByPId, getListByCourses} from "../api/front/courses";
import {ElMessage} from "element-plus";
import {getListBycate} from "../api/front/category";


//轮播图
const imgs=reactive([
  {src:'https://public.educoder.net/PortalImage/330'},
  {src:'https://public.educoder.net/PortalImage/96'},
  {src:'https://public.educoder.net/PortalImage/356'},
  {src:'https://data.educoder.net//images/avatars/PortalImage/347?t=1704878181'},
  {src:'https://public.educoder.net/PortalImage/330'},
  {src:'https://public.educoder.net/PortalImage/295'},
]);
//获取一级菜单
const category = reactive([]);
const getCategory=()=>{
  getListBycate(1,7).then(res=>{
    const data=res.data;
    // 更新 category 数组
    data.slice(0, 6).forEach(item=>{
      category.push({
        name:item.name,
        id:item.id
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("课程方向获取失败！");
  })
}

//获取二级菜单
const activeIndex = ref(null); // 使用 null 表示没有选中的菜单项
const SubItems = ref([]);
const showSubMenu = (index) => {
  console.log('Setting activeIndex to:', index); // 调试信息
  activeIndex.value = index;
  SubItems.value=[];
  getByPId(index+1).then(res=>{
    const data=res.data;
    data.forEach(item=>{
      SubItems.value.push({
        id:item.id,
        name:item.name,
        categoryId:item.categoryId
      })
    })
    console.log(SubItems.value);
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取子类失败！");
    SubItems.value=[];
  })
};

const hideSubMenu = () => {
  activeIndex.value = null; // 鼠标移开后重置激活状态
};

//获取一级菜单对应第一个表
const course=reactive([]);

const getCourses=()=>{
  getList().then(res=>{
    const data=res.data;
    data.slice(0,6).forEach(item=>{
      course.push({
        name:item.name,
        photo:item.photo,
        id:item.id
      })
    })
  })
}



//获取热门数据
const courseHot=ref([]);
const getHotData=()=>{
  getByisHot(1,1,8).then(res=>{
    const data=res.data;
    console.log(data);
    // 更新 category 数组
    data.slice(0, 8).forEach(item=>{
      courseHot.value.push({
        name:item.name,
        id:item.id,
        photo:item.photo
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("课程方向获取失败！");
  })
}
getHotData();



getCategory();



getCourses();

</script>

<style scoped>
a{
  text-decoration: none;
}
.part1{
  margin:20px auto;
  width:75%;
  height:300px;
  display:flex;
}
.aside{
  width:200px;
  background: #8edc97 ;
  border-radius: 10px 0px 0px 10px;
}
.demonstration {
  color: var(--el-text-color-secondary);
}

.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
.aside {
  width: 200px;
  background-color: #84b289;
  border-radius: 8px 0 0 8px;
}

.aside ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.aside li {
  position: relative;
  padding: 7.5px 6px;
  border-bottom: 1px solid #8b9eb7;; /* 下边框线 */
  transition: background-color 0.3s ease;
}

.aside li:last-child {
  border-bottom: none;
}

.aside li a {
  display: block;
  text-decoration: none;
  padding: 3px 12px;
  color:#FFFFFF;
}

.aside li:hover  {
  background-color: #a6b5d0; /* 鼠标悬停时的背景颜色 */
}

.aside li:nth-child(1):hover{
  border-radius: 8px 0 0 0px;
}

.aside li:nth-child(7):hover{
  border-radius: 0px 0 0 8px;
}
/* 子菜单样式 */
.submenu {
  display: none;
  position: fixed; /* 修改为固定定位 */
  top:104px;
  left:392px;
  /*background: #84b289;*/
  background-color: #69966e;
  /*border-radius: 0 8px 8px 0;*/
  /*padding: 8px 0;*/
  padding: 5px 2px;
  min-width: 200px;
  z-index: 1000;
  height:300px;
  max-height: 300px; /* 设置最大高度 */
  overflow-y: scroll; /* 允许滚动 */
}


/* 隐藏滚动条 */
.submenu::-webkit-scrollbar {
  display: none; /* Chrome, Safari and Opera */
}

.submenu.show {
  display: block;
}

.submenu li {
  padding: 8px 16px;
}

.submenu li a {
  color: #fff;
  text-decoration: none;
  display: block;
  padding: 8px 16px;
  transition: background-color 0.3s ease-in-out;
}

.submenu li:hover a {
  /*background-color: #668c6c;*/
}




.part3{
  margin:80px auto;
  width:75%;
  /*display:flex;*/
}
.part3 h2{
  text-align: center;
}
.part3 h2 h3{
  color:#34495e;
  font-weight: 400;
}
.part3 h2 span{
  color: #686f9a;
  font-weight: 200;
  font-size:18px;
}
.part3Cnt{
  display:flex;

}

.courseList {
  width: 600px;
  padding: 24px;
}

.courseList ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 每行显示三个项目 */
  gap: 16px; /* 项目之间的间距 */
}

.course-item {
  background-color: #f0f0f0; /* 背景颜色 */
  color:rgba(102,102,102);
  padding: 30px;
  margin-top:20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* 默认阴影 */
  transition: box-shadow 0.3s ease-in-out, background-color 0.3s ease-in-out; /* 过渡效果 */
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px; /* 设置固定高度以确保垂直居中 */
  font-weight: bold;
  text-align: center;
  transition: 0.3s ease-in-out;
}
.course-item:nth-child(1){
  background: #cce8cf;
  margin-top:0px;
}

.course-item:nth-child(2){
  margin-top:0px;
}

.course-item:nth-child(3){
  background: #cce8cf;
  margin-top:0px;
}

.course-item:nth-child(5){
  background: #cce8cf;
}
.course-item:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3); /* 鼠标移入时的阴影 */
  /*background-color: #f7fafc; !* 鼠标移入时的背景颜色变化 *!*/
}

/* 确保文本在不同屏幕尺寸下都能很好地适应 */
@media (max-width: 600px) {
  .courseList ul {
    grid-template-columns: 1fr; /* 在小屏幕上每行只显示一个项目 */
  }
}

/*热门学习资源*/

.part4{
  margin:80px auto;
  width:75%;
}
.part4 h2{
  text-align: center;
}
.part4 h2 h3{
  color:#34495e;
  font-weight: 400;
}
.part4 h2 span{
  color: #686f9a;
  font-weight: 200;
  font-size:18px;
}


.course-list {
  justify-content: center;
  list-style-type: none;
  padding: 0;
  margin: 0;
  margin-top:50px;
  display: flex;
  flex-wrap: wrap; /* 允许换行 */
  gap: 30px; /* 项目之间的间距 */
}

.items {
  background-color: #ffffff; /* 背景颜色 */
  border-radius: 8px;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1); /* 默认阴影 */
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out; /* 过渡效果 */
  width: calc(33.333% - 16px); /* 每行显示三个项目，考虑间距 */
  max-width: 250px; /* 最小宽度 */
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  align-items: center;
  text-align: center;
  overflow: hidden;
  gap: 5px;
}

.items img {
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.items h3 {
  margin: 12px 0;
  font-size: 1.2em;
  color:rgba(102,102,102);
  font-weight: normal;
}

.items:hover {
  transform: translateY(-14px); /* 鼠标移入时上移 */
  box-shadow: 0 8px 16px #686f9a; /* 鼠标移入时的阴影 */
}

/* 确保文本在不同屏幕尺寸下都能很好地适应 */
@media (max-width: 768px) {
  .items {
    width: calc(50% - 16px); /* 在中等屏幕上每行显示两个项目 */
  }
}

@media (max-width: 576px) {
  .course-item {
    width: 100%; /* 在小屏幕上每行只显示一个项目 */
  }
}
</style>