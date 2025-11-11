<template>
  <div class="practicalCourse">
    <div class="header">
      <div class="header_left">
        <h2>在线学习资源</h2> <span>Online Learning Resources</span>
      </div>
      <div class="header_right">
        <img src="/src/assets/picture/resource.png" width="345px">
      </div>
    </div>

    <!-- 方向 -->
    <div class="container">
      <div class="section">
        <span>方向:</span>
        <ul class="flex-list">
          <li :class="{ active: selectedState.category === 'all' }"
              @click="selectCategory('all')">全部</li>
          <li v-for="(item, index) in category" :key="index"
              :class="{ active: selectedState.category === item.id }"
              @click="selectCategory(item.id)">
            {{ item.name }}
          </li>
        </ul>
      </div>

      <!-- 子类 -->
      <div class="section">
        <span>子类:</span>
        <ul class="flex-list">
          <li :class="{ active: selectedState.subcategory === 'all' }"
              @click="selectSubcategory('all')">全部</li>
          <li v-for="(item, index) in subcategory" :key="index"
              :class="{ active: selectedState.subcategory === item.id }"
              @click="selectSubcategory(item.id)">
            {{ item.name }}
          </li>
        </ul>
      </div>
    </div>

    <div>
      <input v-model="courseName" @keyup="searchData" style="width: 100px;height:30px;" />
    </div>
    <!-- 推荐自学 -->
    <div class="self">
      <div class="selfImg">
        <img src="/src/assets/picture/self.png" width="100px">
      </div>

      <ul>
        <li v-for="(item, index) in isSelfList" :key="index" class="swiper-slide carousel-item">
          <RouterLink :to="{name:'Course',params:{id:item.id}}">
            <div class="image-container">
              <img src="https://www.educoder.net/images/sw_tjzx.png" class="overlay-image" alt="">
              <img :src="item.photo" class="main-image" width="250px" height="200px" alt="">
            </div>
            <h3 style="color:rgba(102,102,102);">{{ item.name }}</h3>
          </RouterLink>
        </li>
      </ul>
    </div>

    <!-- 最新、最热 -->
    <div class="newHot">
      <div class="btns">
        <button @click="selectCourses('all')" :class="{ 'connected-btn': true, 'active': selected === 'all' }">全部</button>
        <button @click="selectCourses('hottest')" :class="{ 'connected-btn': true, 'active': selected === 'hottest' }">最热</button>
      </div>
      <ul>
        <li v-for="(item, index) in CourseList" :key="index" class="swiper-slide carousel-item">
          <router-link :to="{name:'Course',params:{id:item.id}}">
            <div class="image-container">
              <img :src="item.photo" class="main-image" width="250px" height="200px" alt="">
            </div>
            <h3 style="color:rgba(102,102,102);">{{ item.name }}</h3>
          </router-link>
        </li>
      </ul>
    </div>

    <!-- 分页按钮 -->
    <div class="pagination-buttons">
      <button :disabled="currentPage === 1" @click="prevPage()">上一页</button>
      <button :disabled="currentPage === totalPages" @click="nextPage()">下一页</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, watch } from "vue";
import { getListBycate } from "../api/front/category";
import { ElMessage } from "element-plus";
import { useRoute } from "vue-router";
import {getByAllByCId, getPId} from "../api/front/StuCourse";
import {bycourseName} from "../api/front/course";

const courseName=ref('');
const route = useRoute();
const isSelfList = ref([]);
const CourseList = ref([]);
const selected = ref('all');
const allCourses = ref([]);
const hottestCourses = ref([]);

// 状态管理
const selectedState = reactive({
  category: 'all',
  subcategory: 'all'
});

//模糊搜索
const searchData=()=>{
  if(courseName.value==""){
    getAllPid(1);
  }else{
    bycourseName(courseName.value).then(res=>{
      CourseList.value=res.data;
    })
  }
}

// 获取一级菜单
const category = ref([]);
const getCategory = async () => {
  try {
    const res = await getListBycate(1, 7);
    category.value = res.data.map(item => ({ name: item.name, id: item.id }));
  } catch (err) {
    console.log(err);
    ElMessage.error("课程方向获取失败！");
  }
};

// 获取子类（二级菜单）
const subcategory = ref([]);
const getSubcategories = async (parentId) => {
  try {
    const res = await getByPId(parentId);
    subcategory.value = res.data.map(item => ({ id: item.id, name: item.name, categoryId: item.categoryId }));
  } catch (err) {
    console.log(err);
    ElMessage.error("获取子类失败！");
  }
};

// 根据分类ID获取课程列表
const fetchCourses = async (categoryId, subCategoryId) => {
  CourseList.value = [];
  isSelfList.value = [];

  if (subCategoryId === 'all') {
    await getAllPid(categoryId);
  } else {
    await getByCoursesId(subCategoryId);
  }
};

// 通过父级ID获取推荐自学课程
const getAllPid = async (parentId) => {
  try {
    const res = await getPId(parentId);
    res.data.forEach(item => {
      if (item.isSelf == 1) {
        isSelfList.value.push({ name: item.name, photo: item.photo, categoryId: item.categoryId, id: item.id });
      }
      CourseList.value.push({ name: item.name, photo: item.photo, categoryId: item.categoryId, id: item.id });
    });
  } catch (err) {
    console.log(err);
  }
};

// 通过子类ID获取课程
const getByCoursesId = async (subCategoryId) => {
  try {
    const res = await getByAllByCId(subCategoryId);
    res.data.forEach(item => {
      if (item.isSelf == 1) {
        isSelfList.value.push({ name: item.name, photo: item.photo, categoryId: item.categoryId, id: item.id });
      }
      CourseList.value.push({ name: item.name, photo: item.photo, categoryId: item.categoryId, id: item.id });
    });
  } catch (err) {
    console.log(err);
  }
};

// 切换方向
const selectCategory = async (categoryId) => {
  selectedState.category = categoryId;
  selectedState.subcategory = 'all';
  subcategory.value = [];
  if (categoryId === 'all') {
    await getSubcategories(1);
    await fetchCourses(1, 'all');
  } else {
    await getSubcategories(categoryId);
    await fetchCourses(categoryId, 'all');
  }
};

// 切换子类
const selectSubcategory = async (subCategoryId) => {
  selectedState.subcategory = subCategoryId;
  await fetchCourses(selectedState.category, subCategoryId);
};

// 页面加载时自动查询数据
onMounted(async () => {
  await getCategory();
  await selectCategory('all'); // 默认选择全部
});

// 监听路由变化
watch(() => route.query, async (newQuery) => {
  if (newQuery.id) {
    await selectCategory(newQuery.id);
  }
  if (newQuery.subId) {
    await selectSubcategory(newQuery.subId);
  }
}, { immediate: true });

// 分页逻辑保持不变
const currentPage = ref(1);
const totalPages = ref(40); // 总页数，这里假设为10页
const itemsPerPage = ref(12); // 每页显示的项目数量

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchCourses(selectedState.category, selectedState.subcategory);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchCourses(selectedState.category, selectedState.subcategory);
  }
};
</script>


<style scoped>
/*头部制作*/
.header {
  border-radius: 8px;
  width:90%;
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


/*方向和子类*/
.container {
  width:75%;
  display: flex;
  flex-direction: column;
  margin:0 auto;
}

.section {
  /*display: flex;*/
  /*flex-wrap: wrap; !* 允许换行 *!*/
  margin-bottom: 20px; /* 根据需要调整间距 */
  align-items: center; /* 垂直居中对齐 */
  background-color: #f8f9fa; /* 背景颜色 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
  padding: 16px;
  border-radius: 8px 0 8px 8px; /* 左上、右上、右下、左下的圆角 */
}

.section span {
  float:left;
  font-weight: bold;
  font-size:20px;
  margin-top:10px;
  margin-right: 8px; /* 标签与列表项之间的间距 */
  flex: 0 0 auto; /* 确保标签不被拉伸 */
}

.flex-list {
  display: flex;
  flex-wrap: wrap; /* 允许换行 */
  padding-left: 0; /* 移除默认的ul内边距 */
  margin: 0;
  list-style-type: none;
  flex: 1 1 auto; /* 占据剩余空间并允许收缩 */
  /*background-color: #fff;*/
}

.flex-list li {
  cursor: pointer;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
}
.flex-list li:hover{
  background-color: #e3e0e0;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
}
.active {
  background-color: #e3e0e0;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
}


/*推荐自学*/
.self,.newHot{
  width:75%;
  margin:50px auto;
}
.selfImg{
  margin-left:25px;
}
.self ul,
.newHot ul{
  display: flex;
  flex-wrap: wrap; /* 允许换行 */
  gap: 20px; /* 项目之间的间距 */
  padding: 0; /* 移除默认内边距 */
}

.self ul li ,
.newHot ul li{
  list-style: none;
  background-color: #FFFFFF; /* 白色背景 */
  border-radius: 6px; /* 圆角 */
  border: 1px solid #D3D3D3; /* 边框 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* 阴影效果 */
  margin-bottom: 20px; /* 每个列表项之间有间距 */
  flex: 1 1 calc(25% - 20px); /* 每个项目占据25%的宽度，减去gap值 */
  max-width: calc(25% - 20px); /* 确保每个项目不超过25%的宽度 */
  min-width: 250px; /* 设置最小宽度以确保图片不被压缩得过小 */
}

.carousel-item {
  overflow: hidden; /* 确保超出的内容被隐藏 */
  position: relative; /* 确保 .carousel-item 是定位上下文 */
}

.image-container {
  position: relative;
  width: 100%; /* 占据整个 li 的宽度 */
  height: 200px; /* 固定高度 */
  overflow: hidden; /* 确保超出的内容被隐藏 */
}

.main-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持宽高比并裁剪图片以适应容器 */
  transition: transform 0.3s ease-in-out;
}

.carousel-item:hover .main-image {
  transform: scale(1.1);
}

.overlay-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 52px;
  height: auto;
}

.self h3,
.newHot h3{
  text-align: center;
  margin-top: 10px; /* 根据需要添加顶部间距 */
}




/*最新和最热*/
.newHot {
  width: 75%;
  margin:0px auto;
}
.btns {
  display: flex;
  gap: 0; /* 移除按钮之间的间距 */
}

.connected-btn {
  background-color: #95d39c; /* 按钮背景颜色 */
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;
}

.connected-btn:nth-child(1) {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  border-right: 2px solid #c4bebe; /* 右边框颜色，与背景色稍有区别 */
}

.hottest {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
  margin-left: -1px; /* 移除左边的间隙，使按钮连在一起 */
}

.connected-btn:hover {
  background-color: #a1c5a5; /* 按钮背景颜色 */
  color: #2c3e50;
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