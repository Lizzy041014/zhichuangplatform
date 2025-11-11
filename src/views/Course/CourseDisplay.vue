<template>
  <input v-model="courseName"
         @blur="searchData"
         @keyup.enter="searchData"
         style="width: 200px;height:30px;margin-left:1200px;border-radius: 10px;outline: none;"
         placeholder="搜索课程名称" />
  <div v-if="CourseList.length>0" class="course-display">
    <!-- 推荐自学 -->
    <div v-if="isSelfList.length" class="self">
      <div class="selfImg" >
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
    <div v-if="filteredCourseList.length" class="newHot">
      <div class="btns">
        <button @click="selectCourses('all')" :class="{ 'connected-btn': true, 'active': selected === 'all' }">全部</button>
        <button @click="selectCourses('hottest')" :class="{ 'connected-btn': true, 'active': selected === 'hottest' }">最热</button>
      </div>
      <ul>
        <li v-for="(item, index) in filteredCourseList" :key="index" class="swiper-slide carousel-item">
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
  <div v-else class="noneData">
      <img src="/src/assets/picture/noneData.png" width="300px">
      <p>暂时还没有相关数据</p>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import {bycourseName} from "../../api/front/course";
import {getList, getListAll} from "../../api/admin/course";
import {getByAllByCId, getPId} from "../../api/admin/StuCourse";

const route = useRoute();

const courseName = ref('');
const props = defineProps({
  categoryId: {
    type: [String, Number],
    default: 'all'
  },
  subCategoryId: {
    type: [String, Number],
    default: 'all'
  }
});

const isSelfList = ref([]);
const CourseList = ref([]);
const filteredCourseList = ref([]);
const selected = ref('all');
const currentPage = ref(1);
const totalPages = ref(1); // 初始化为1，因为总页数需要根据数据来计算
const itemsPerPage = ref(12);

// 模糊搜索
const searchData = async () => {
  try {
    if (courseName.value === "") {
      await fetchCourses(props.categoryId, props.subCategoryId);
    } else {
      // 通过课程名称进行查询
      const res = await bycourseName(courseName.value);
      console.log(res.data);
      // 创建一个新的数组，避免直接修改原始数据
      const originalCourses = res.data.map(item => ({
        name: item.name,
        photo: item.photo,
        categoryId: item.categoryId,
        id: item.id,
        isSelf: item.isSelf,
        isHot: item.isHot
      }));

      // 分离推荐自学和常规课程
      isSelfList.value = originalCourses.filter(item => item.isSelf === 1);
      CourseList.value = originalCourses.filter(item => item.isSelf !== 1);

      console.log(CourseList.value);
      console.log(isSelfList.value);

      // 更新过滤后的课程列表并重新计算分页信息
      selectCourses('all');
      updatePagination();
    }
  } catch (error) {
    console.error("Error fetching courses by name:", error);
    ElMessage.warning("搜索课程失败！");
  }
};

// 根据分类ID获取课程列表
const fetchCourses = async (categoryId, subCategoryId) => {
  try {
    let res;
    if (categoryId === 'all') {
      res = await getListAll();
    } else {
      if (subCategoryId === 'all') {
        res = await getPId(categoryId);
      } else {
        res = await getByAllByCId(subCategoryId);
      }
    }

    const data = res.data || [];
    CourseList.value = data.map(item => ({
      name: item.name,
      photo: item.photo,
      categoryId: item.categoryId,
      id: item.id,
      isSelf: item.isSelf,
      isHot: item.isHot
    }));

    // 分离推荐自学和常规课程
    isSelfList.value = CourseList.value.filter(item => item.isSelf == 1);
    CourseList.value = CourseList.value.filter(item => item.isSelf != 1);

    // 更新过滤后的课程列表并重新计算分页信息
    selectCourses(selected.value);
    updatePagination();
  } catch (err) {
    console.log(err);
    // ElMessage.error("获取课程失败！");
  }
};

// 切换最新或最热课程
const selectCourses = (type) => {
  selected.value = type;
  if (type === 'hottest') {
    filteredCourseList.value = CourseList.value.filter(item => item.isHot == 1);
  } else {
    filteredCourseList.value = CourseList.value;
  }

  // 重置当前页码并更新分页信息
  currentPage.value = 1;
  updatePagination();
};

// 更新分页内容
const updatePagination = () => {
  // 计算总页数
  totalPages.value = Math.ceil(filteredCourseList.value.length / itemsPerPage.value);

  // 确保当前页码不超过总页数
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value;
  }

  // 更新显示的分页内容
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  filteredCourseList.value = [...filteredCourseList.value]; // 强制触发响应式更新
  filteredCourseList.value = filteredCourseList.value.slice(start, end);
};

// 监听 props 变化以更新课程列表
watch(() => [props.categoryId, props.subCategoryId], async ([newCategoryId, newSubCategoryId]) => {
  await fetchCourses(newCategoryId, newSubCategoryId);
}, { immediate: true });

// 页面加载时自动查询数据
onMounted(async () => {
  await fetchCourses(props.categoryId, props.subCategoryId);
});
//
// const route = useRoute();
//
// const courseName=ref('');
// //模糊搜索
// const searchData=async  ()=>{
//   if(courseName.value==""){
//     await getListAll();
//   }else{
//     //通过课程名称进行查询
//     bycourseName(courseName.value).then(res=>{
//       CourseList.value = res.data.map(item => ({
//         name: item.name,
//         photo: item.photo,
//         categoryId: item.categoryId,
//         id: item.id,
//         isSelf: item.isSelf,
//         isHot: item.isHot // 确保你的 API 数据包含这个字段
//       }));
//       console.log(CourseList.value);
//     })
//   }
// }
//
// const props = defineProps({
//   categoryId: {
//     type: [String, Number],
//     default: 'all'
//   },
//   subCategoryId: {
//     type: [String, Number],
//     default: 'all'
//   }
// });
//
// const isSelfList = ref([]);
// const CourseList = ref([]);
// const filteredCourseList = ref([]);
// const selected = ref('all');
// const currentPage = ref(1);
// const totalPages = ref(40); // 总页数，这里假设为10页
// const itemsPerPage = ref(12); // 每页显示的项目数量
//
// // 根据分类ID获取课程列表
// const fetchCourses = async (categoryId, subCategoryId) => {
//   try {
//     let res;
//     if(categoryId=='all'){
//       res=await getListAll();
//     }else {
//       if (subCategoryId === 'all') {
//         res = await getPId(categoryId);
//       } else {
//         res = await getByAllByCId(subCategoryId);
//       }
//     }
//
//     const data = res.data || [];
//     CourseList.value = data.map(item => ({
//       name: item.name,
//       photo: item.photo,
//       categoryId: item.categoryId,
//       id: item.id,
//       isSelf: item.isSelf,
//       isHot: item.isHot // 确保你的 API 数据包含这个字段
//     }));
//
//     // 分离推荐自学和常规课程
//     isSelfList.value = CourseList.value.filter(item => item.isSelf == 1);
//     CourseList.value = CourseList.value.filter(item => item.isSelf != 1);
//
//     // 更新过滤后的课程列表
//     selectCourses(selected.value);
//   } catch (err) {
//     console.log(err);
//     ElMessage.error("获取课程失败！");
//   }
// };
//
// // 切换最新或最热课程
// const selectCourses = (type) => {
//   selected.value = type;
//   if (type === 'hottest') {
//     filteredCourseList.value = CourseList.value.filter(item => item.isHot == 1);
//   } else {
//     filteredCourseList.value = CourseList.value;
//   }
// };
//
// // 分页逻辑保持不变
// const prevPage = () => {
//   if (currentPage.value > 1) {
//     currentPage.value--;
//     updatePagination();
//   }
// };
//
// const nextPage = () => {
//   if (currentPage.value < totalPages.value) {
//     currentPage.value++;
//     updatePagination();
//   }
// };
//
// // 更新分页内容
// const updatePagination = () => {
//   const start = (currentPage.value - 1) * itemsPerPage.value;
//   const end = start + itemsPerPage.value;
//   filteredCourseList.value = filteredCourseList.value.slice(start, end);
// };
//
// // 监听 props 变化以更新课程列表
// watch(() => [props.categoryId, props.subCategoryId], async ([newCategoryId, newSubCategoryId]) => {
//   await fetchCourses(newCategoryId, newSubCategoryId);
// }, { immediate: true });
//
// // 页面加载时自动查询数据
// onMounted(async () => {
//   await fetchCourses(props.categoryId, props.subCategoryId);
// });
</script>

<style scoped>
a{
  text-decoration: none;
}
/*方向和子类*/
.container {
  width:75%;
  display: flex;
  flex-direction: column;
  margin:0 auto;
}

.section {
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

.noneData{
  padding:20px;
  width: 75%;
  margin:0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.noneData p{
  color: #c0c2bf;
}

/*推荐自学*/
.self,.newHot{
  width:75%;
  margin:50px auto;
}
.selfImg{
  display: flex;
  justify-content: space-between;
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
  cursor: pointer;
  border-radius: 4px;
  padding: 10px 20px;
  transition: background-color 0.3s ease-in-out;
  margin-left:20px;
}

.connected-btn:hover {
  padding: 10px 20px;
  background-color: #91a4c4; /* 按钮背景颜色 */
  color:#FFFFFF;
}
.active {
  background-color: #91a4c4; /* 按钮背景颜色 */
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
  color:#FFFFFF;
  margin-left:20px;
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