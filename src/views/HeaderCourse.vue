

<!--<template>-->
<!--  <div class="headerCourse">-->
<!--    <div class="header">-->
<!--      <div class="header_left">-->
<!--        <h2>在线学习资源</h2> <span>Online Learning Resources</span>-->
<!--      </div>-->
<!--      <div class="header_right">-->
<!--        <img src="/src/assets/picture/resource.png" width="345px">-->
<!--      </div>-->
<!--    </div>-->
<!--    &lt;!&ndash; 方向 &ndash;&gt;-->
<!--    <div class="container">-->
<!--      <div class="section">-->
<!--        <span>方向:</span>-->
<!--        <ul class="flex-list">-->
<!--          <li :class="{ active: selectedState.category === 'all' }"-->
<!--              @click="selectCategory('all')">-->
<!--            <router-link :to="{ name: 'CourseDisplay', query: { id: 'all', subCategoryId: 'all' } }">全部</router-link>-->
<!--          </li>-->
<!--          <li v-for="(item, index) in category" :key="index"-->
<!--              :class="{ active: selectedState.category === item.id }"-->
<!--              @click="selectCategory(item.id)">-->
<!--            <router-link :to="{ name: 'CourseDisplay', query: { id: item.id, subCategoryId: 'all' } }">{{ item.name }}</router-link>-->
<!--          </li>-->
<!--        </ul>-->
<!--      </div>-->

<!--      &lt;!&ndash; 子类 &ndash;&gt;-->
<!--      <div class="section">-->
<!--        <span>子类:</span>-->
<!--        <ul class="flex-list">-->
<!--          <li :class="{ active: selectedState.subcategory === 'all' }"-->
<!--              @click="selectSubcategory('all')">-->
<!--            <router-link :to="{ name: 'CourseDisplay', query: { id: selectedState.category, subCategoryId: 'all'} }">全部</router-link>-->
<!--          </li>-->
<!--          <li v-for="(item, index) in subcategory" :key="index"-->
<!--              :class="{ active: selectedState.subcategory === item.id }"-->
<!--              @click="selectSubcategory(item.id)">-->
<!--            <router-link :to="{ name: 'CourseDisplay', query: { id: selectedState.category, subCategoryId: item.id } }">{{ item.name }}</router-link>-->
<!--          </li>-->
<!--        </ul>-->
<!--      </div>-->
<!--    </div>-->

<!--    &lt;!&ndash; 内容展示 &ndash;&gt;-->
<!--    <div class="courseDisplay">-->
<!--      <router-view></router-view>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import { reactive, ref, onMounted, watch } from "vue";-->
<!--import { getListBycate } from "../api/category";-->
<!--import { ElMessage } from "element-plus";-->
<!--import { useRoute } from "vue-router";-->
<!--import { getByPId } from "../api/courses";-->

<!--const route = useRoute();-->
<!--const selectedState = reactive({-->
<!--  category: route.query.id || 'all',-->
<!--  subcategory: route.query.subCategoryId || 'all'-->
<!--});-->

<!--// 获取一级菜单（方向）-->
<!--const category = ref([]);-->
<!--const getCategory = async () => {-->
<!--  try {-->
<!--    const res = await getListBycate(1, 7);-->
<!--    category.value = res.data.map(item => ({ name: item.name, id: item.id }));-->
<!--  } catch (err) {-->
<!--    console.log(err);-->
<!--    ElMessage.error("课程方向获取失败！");-->
<!--  }-->
<!--};-->

<!--// 获取子类（二级菜单）-->
<!--const subcategory = ref([]);-->
<!--const getSubcategories = async (parentId) => {-->
<!--  try {-->
<!--    const res = await getByPId(parentId);-->
<!--    subcategory.value = res.data.map(item => ({ id: item.id, name: item.name, categoryId: item.categoryId }));-->
<!--  } catch (err) {-->
<!--    console.log(err);-->
<!--    ElMessage.error("获取子类失败！");-->
<!--  }-->
<!--};-->

<!--// 切换方向-->
<!--const selectCategory = async (categoryId) => {-->
<!--  selectedState.category = categoryId;-->
<!--  selectedState.subcategory = 'all'; // 当选择一个新的方向时，重置子类为全部-->
<!--  if (categoryId !== 'all') {-->
<!--    await getSubcategories(categoryId); // 获取新的子类列表-->
<!--  } else {-->
<!--    subcategory.value = []; // 如果选择了全部方向，则清空子类列表-->
<!--    await getSubcategories(1);-->
<!--  }-->
<!--};-->

<!--// 切换子类-->
<!--const selectSubcategory = (subCategoryId) => {-->
<!--  selectedState.subcategory = subCategoryId;-->
<!--};-->

<!--// 页面加载时自动查询数据-->
<!--onMounted(async () => {-->
<!--  await getCategory();-->
<!--  await selectCategory(route.query.id || 'all'); // 默认选择全部方向或从路由获取的方向-->
<!--});-->

<!--// 监听路由变化-->
<!--watch(() => route.query, async (newQuery) => {-->
<!--  // 更新方向和子类的选择状态-->
<!--  if (newQuery.id) {-->
<!--    await selectCategory(newQuery.id);-->
<!--  }-->
<!--  if (newQuery.subCategoryId) {-->
<!--    selectedState.subcategory = newQuery.subCategoryId;-->
<!--  }-->

<!--  // 如果只有子类变化而方向不变，则只更新子类-->
<!--  if (newQuery.subCategoryId && newQuery.id === selectedState.category) {-->
<!--    selectSubcategory(newQuery.subCategoryId);-->
<!--  }-->
<!--}, { immediate: true });-->
<!--</script>-->

<template>
  <div class="headerCourse">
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
              @click.prevent="updateSelection('category', 'all')">
            <router-link :to="{ name: 'CourseDisplay', query: { id: 'all', subCategoryId: 'all' } }">全部</router-link>
          </li>
          <li v-for="(item, index) in category" :key="index"
              :class="{ active: selectedState.category === item.id }"
              @click.prevent="updateSelection('category', item.id)">
            <router-link :to="{ name: 'CourseDisplay', query: { id: item.id, subCategoryId: 'all' } }">{{ item.name }}</router-link>
          </li>
        </ul>
      </div>

      <!-- 子类 -->
      <div class="section">
        <span>子类:</span>
        <ul class="flex-list">
          <li :class="{ active: selectedState.subcategory === 'all' }"
              @click.prevent="updateSelection('subcategory', 'all')">
            <router-link :to="{ name: 'CourseDisplay', query: { id: selectedState.category, subCategoryId: 'all'} }">全部</router-link>
          </li>
          <li v-for="(item, index) in subcategory" :key="index"
              :class="{ active: selectedState.subcategory === item.id }"
              @click.prevent="updateSelection('subcategory', item.id)">
            <router-link :to="{ name: 'CourseDisplay', query: { id: selectedState.category, subCategoryId: item.id } }">{{ item.name }}</router-link>
          </li>
        </ul>
      </div>
    </div>

    <!-- 内容展示 -->
    <div class="courseDisplay">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, watch } from "vue";
import { getListBycate } from "../api/front/category";
import { ElMessage } from "element-plus";
import { useRoute, useRouter } from "vue-router";
import { getByPId } from "../api/front/courses";

const route = useRoute();
const router = useRouter();
const selectedState = reactive({
  category: route.query.id || 'all',
  subcategory: route.query.subCategoryId || 'all'
});

// 获取一级菜单（方向）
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

// 更新选择
const updateSelection = async (type, id) => {
  if (type === 'category') {
    selectedState.category = id;
    selectedState.subcategory = 'all'; // 当选择一个新的方向时，重置子类为全部
    if (id !== 'all') {
      await getSubcategories(id); // 获取新的子类列表
    } else {
      subcategory.value = []; // 如果选择了全部方向，则清空子类列表
      await getSubcategories(1);
    }
  } else if (type === 'subcategory') {
    selectedState.subcategory = id;
  }

  // 手动导航以确保 URL 与状态一致
  router.push({ name: 'CourseDisplay', query: { id: selectedState.category, subCategoryId: selectedState.subcategory } });
};

// 页面加载时自动查询数据
onMounted(async () => {
  await getCategory();
  await updateSelection('category', route.query.id || 'all'); // 默认选择全部方向或从路由获取的方向
});

// 监听路由变化
watch(() => route.query, async (newQuery) => {
  if (newQuery.id) {
    await updateSelection('category', newQuery.id);
  }
  if (newQuery.subCategoryId) {
    selectedState.subcategory = newQuery.subCategoryId;
  }
}, { immediate: true });
</script>

<style scoped>
a{
  text-decoration: none;
  color:#2c3e50;
}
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
  background-color: #b5c7b7;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
}
.active {
  background-color: #e3e0e0 !important; /* 使用 !important 确保样式优先级 */
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 4px 4px 4px 0; /* 上右下左间距 */
  flex: 0 0 auto; /* 不允许收缩或拉伸 */
}
</style>