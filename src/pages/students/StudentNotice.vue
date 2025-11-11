<!--<template>-->
<!--  <div class="bread">-->
<!--    <div class="left">-->
<!--      <img src="/src/assets/picture/notice.png" alt="Paper Icon" class="paper-icon">-->
<!--      <h2>系统通知</h2>-->
<!--    </div>-->
<!--    <div class="right">-->
<!--      <router-link to="/student" class="return-link">-->
<!--        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">-->
<!--        <span>返回</span>-->
<!--      </router-link>-->
<!--    </div>-->
<!--  </div>-->
<!--  &lt;!&ndash; 消息列表 &ndash;&gt;-->
<!--  <div class="noticeList">-->
<!--    <div class="header">-->
<!--      &lt;!&ndash; 全选的选择框 &ndash;&gt;-->
<!--      <label class="select-all-checkbox" @click="toggleSelectAll">-->
<!--        <input type="checkbox" v-model="selectAll" style="width: 20px;height:20px;">-->
<!--      </label>-->
<!--      &lt;!&ndash; 删除按钮 &ndash;&gt;-->
<!--      <button class="action-button delete">删除</button>-->
<!--      &lt;!&ndash; 全部标记为已读按钮 &ndash;&gt;-->
<!--      <button class="action-button mark-read">标记为已读</button>-->
<!--    </div>-->
<!--    <ul>-->
<!--      <li v-for="(item, index) in noticeData" :key="index" @mouseover="hoveredIndex = index" @mouseleave="hoveredIndex = -1" :class="{ 'hovered': hoveredIndex === index }">-->
<!--        &lt;!&ndash; 左边的选择框 &ndash;&gt;-->
<!--        <label class="checkbox-container" style="margin-top: -25px;">-->
<!--          <input type="checkbox" v-model="selectedNotices" :value="item.id" @change="updateSelectAll(item)">-->
<!--          <span class="checkmark"></span>-->
<!--        </label>-->

<!--        &lt;!&ndash; 通知类型、标题 &ndash;&gt;-->
<!--        <div class="notice-content" @click="showNoticeDetail(item)">-->
<!--          <span class="notice-type">{{getNoticeType(item.type) }}</span>-->
<!--          <span class="notice-title">{{ item.title }}</span>-->
<!--        </div>-->

<!--        &lt;!&ndash; 右边的时间 &ndash;&gt;-->
<!--        <span class="notice-time">{{ item.createdTime }}</span>-->
<!--        &lt;!&ndash;        小红圈（标记没有读消息）&ndash;&gt;-->
<!--        <span v-if="item.readStatus === false" class="unread-dot"></span>-->
<!--        <span v-else class="unread-dot1"></span>-->
<!--      </li>-->
<!--    </ul>-->
<!--  </div>-->

<!--  &lt;!&ndash; 弹框组件用于显示通知详情 &ndash;&gt;-->
<!--  <el-dialog v-model="dialogVisible" title="通知详情" width="500px">-->
<!--    <p v-html="detail" style="font-size:16px;"></p>-->
<!--  </el-dialog>-->
<!--</template>-->
<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/picture/notice.png" alt="Paper Icon" class="paper-icon">
      <h2>系统通知</h2>
    </div>
    <div class="right">
      <router-link to="/student" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>
  <!-- 消息列表 -->
  <div class="noticeList">
    <div class="header">
      <!-- 全选的选择框 -->
      <label class="select-all-checkbox" @click="toggleSelectAll">
        <input type="checkbox" v-model="selectAll" style="width: 20px;height:20px;">
      </label>
      <!-- 删除按钮 -->
      <button class="action-button delete" @click="deleteSelectedNotices">删除</button>
      <!-- 全部标记为已读按钮 -->
      <button class="action-button mark-read" @click="markSelectedAsRead">标记为已读</button>
    </div>
    <ul>
      <li v-for="(item, index) in noticeData" :key="index" @mouseover="hoveredIndex = index" @mouseleave="hoveredIndex = -1" :class="{ 'hovered': hoveredIndex === index }">
        <!-- 左边的选择框 -->
        <label class="checkbox-container" style="margin-top: -25px;">
          <input type="checkbox" v-model="selectedNotices" :value="item.id" @change="updateSelectAll()">
          <span class="checkmark"></span>
        </label>

        <!-- 通知类型、标题 -->
        <div class="notice-content" @click="showNoticeDetail(item)">
          <span class="notice-type">{{ getNoticeType(item.type) }}</span>
          <span class="notice-title">{{ item.title }}</span>
        </div>

        <!-- 右边的时间 -->
        <span class="notice-time">{{ item.createdTime }}</span>
        <!-- 小红圈（标记没有读消息） -->
        <span v-if="item.readStatus === false" class="unread-dot"></span>
        <span v-else class="unread-dot1"></span>

      </li>
    </ul>
  </div>

  <!-- 弹框组件用于显示通知详情 -->
  <el-dialog v-model="dialogVisible" title="通知详情" width="500px">
    <p v-html="detail" style="font-size:16px;"></p>
  </el-dialog>
</template>
<script setup>
import { ref, computed, watch } from 'vue';
import { ElMessage } from 'element-plus'; // 假设使用 Element Plus 的消息提示
import { deleteNotice, getListNotice, updateReadStatus } from "../../api/front/notice";

// 控制哪些通知被选中
const selectedNotices = ref([]);

// 当前鼠标悬停的索引
const hoveredIndex = ref(-1);

// 控制全选状态
const selectAll = ref(false);

// 获取通知内容
const noticeData = ref([]);
const getList = () => {
  noticeData.value = [];
  getListNotice().then(res => {
    noticeData.value = res.data.content;
    console.log(noticeData.value);
  });
};
getList();

// 更新全选状态
const updateSelectAll = () => {
  if (selectedNotices.value.length === noticeData.value.length) {
    selectAll.value = true;
  } else {
    selectAll.value = false;
  }
};

// 切换全选/取消全选
const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedNotices.value = [];
  } else {
    selectedNotices.value = noticeData.value.map(item => item.id);
  }
  updateSelectAll();
};

// 转化type为文本
const getNoticeType = computed(() => (type) => {
  const typeMap = {
    0: '系统通知',
    1: '课程更新提醒',
    2: '考试提醒',
    3: '作业提示'
  };
  return typeMap[type] || '未知类型';
});

// 点击li显示详情
const detail = ref("");
const dialogVisible = ref(false);
const showNoticeDetail = (item) => {
  dialogVisible.value = true;
  detail.value = item.message;
  updateReadStatus(item.id, true).then(res => {
    console.log(res.data);
    getList();
  });
};

// 删除选中的通知
const deleteSelectedNotices = () => {
  Promise.all(selectedNotices.value.map(id => deleteNotice(id)))
      .then(responses => {
        responses.forEach(res => {
          if (res.code === 200) {
            ElMessage.success("删除成功！");
          }
        });
        selectedNotices.value = []; // 清空选中状态
        getList(); // 刷新列表
      })
      .catch(error => {
        console.error('删除失败:', error);
        ElMessage.error("删除失败，请重试。");
      });
};

// 标记选中的通知为已读
const markSelectedAsRead = () => {
  Promise.all(selectedNotices.value.map(id => updateReadStatus(id, true)))
      .then(responses => {
        responses.forEach(res => {
          console.log(res.data);
          getList();
        });
        selectedNotices.value = []; // 清空选中状态
        getList(); // 刷新列表
      })
      .catch(error => {
        console.error('标记为已读失败:', error);
        ElMessage.error("标记为已读失败，请重试。");
      });
};

</script>

<!--<script setup>-->
<!--import { ref, computed, watch } from 'vue';-->
<!--import {deleteNotice, getListNotice, updatereadStatus} from "../../api/front/notice";-->

<!--// 控制哪些通知被选中-->
<!--const selectedNotices = ref([]);-->

<!--// 当前鼠标悬停的索引-->
<!--const hoveredIndex = ref(-1);-->

<!--// 控制全选状态-->
<!--const selectAll = ref(false);-->

<!--// 监听selectedNotices的变化，以更新selectAll的状态-->
<!--watch(selectedNotices, () => {-->
<!--  updateSelectAll();-->
<!--});-->

<!--// 更新全选状态-->
<!--const updateSelectAll = (item) => {-->
<!--  if (selectedNotices.value.length === noticeData.value.length) {-->
<!--    selectAll.value = true;-->
<!--    updatereadStatus(item.id,true).then(res=>{-->
<!--      console.log(res.data);-->
<!--      getList();-->
<!--    })-->
<!--  } else {-->
<!--    selectAll.value = false;-->
<!--  }-->
<!--};-->

<!--// 切换全选/取消全选-->
<!--const toggleSelectAll = () => {-->
<!--  if (selectAll.value) {-->
<!--    selectedNotices.value = [];-->
<!--  } else {-->
<!--    selectedNotices.value = noticeData.value.map(item => item.id);-->

<!--  }-->
<!--};-->

<!--//获取通知内容-->
<!--const noticeData=ref([]);-->
<!--const getList=()=>{-->
<!--  noticeData.value=[];-->
<!--  getListNotice().then(res=>{-->
<!--      noticeData.value=res.data.content;-->
<!--    console.log(noticeData.value);-->
<!--  })-->
<!--}-->
<!--getList();-->
<!--///帮我转化成文本，type为数字转化为文本，使用computer-->
<!--const getNoticeType = computed(() => (type) => {-->
<!--  const typeMap = {-->
<!--    0: '系统通知',-->
<!--    1: '课程更新提醒',-->
<!--    2: '考试提醒',-->
<!--    3: '作业提示'-->
<!--  };-->
<!--  return typeMap[type] || '未知类型';-->
<!--});-->

<!--// 点击li显示详情-->
<!--const detail=ref("");-->
<!--const showNoticeDetail = (item) => {-->
<!--  dialogVisible.value=true;-->
<!--  // console.log('显示通知详情:', item.message);-->
<!--  detail.value=item.message;-->
<!--//  进行修改-->
<!--//   console.log(item.id);-->
<!--  updatereadStatus(item.id,true).then(res=>{-->
<!--    console.log(res.data);-->
<!--    getList();-->
<!--  })-->
<!--};-->
<!--const dialogVisible=ref(false);-->
<!--//通过id进行删除-->
<!--const deleteByID=(id)=>{-->
<!--  deleteNotice(id).then(res=>{-->
<!--    if(res.code==200){-->
<!--      ElMessage.success("删除成功！");-->
<!--    }-->
<!--  })-->
<!--}-->
<!--</script>-->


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


.noticeList{
  width:80%;
  margin:20px auto;
  border-radius: 10px;
  padding:20px;
  box-shadow: 0px 0px 1px 2px #CACCC7;
}
.header {
  display: flex;
  align-items: center; /* 垂直居中（如果需要） */
  padding: 10px 0;
  gap: 20px;

}



.select-all-checkbox .checkmark {
  display: inline-block;
  width: 40px;
  height: 40px;
  border: 2px solid #ccc;
  border-radius: 4px;
  background-color: white;
  transition: border-color 0.3s, background-color 0.3s;
}

.select-all-checkbox input:checked + .checkmark {
  border-color: #1890ff;
  background-color: #1890ff;
}

.select-all-checkbox .checkmark:after {
  content: '';
  position: absolute;
  display: none;
  top: 5px;
  left: 7px;
  width: 6px;
  height: 12px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.select-all-checkbox input:checked + .checkmark:after {
  display: block;
}

.action-button {
  padding: 8px 16px;
  font-size: 14px;
  color: white;
  background-color: #1890ff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.action-button.delete {
  background-color: #dc3545; /* 删除按钮的背景颜色 */
}

.action-button:hover {
  background-color: darken(#1890ff, 10%); /* 悬停时稍微加深背景色 */
}

.action-button.delete:hover {
  background-color: darken(#dc3545, 10%);
}

.noticeList ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.noticeList li {
  display: flex;
  /*list-style: url("/src/assets/picture/");*/
  align-items: center;
  justify-content: space-between;
  padding: 18px;
  border-bottom: 1px solid #e0e0e0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.noticeList li:last-child {
  border-bottom: none;
}

.noticeList li.hovered,
.noticeList li:hover {
  background-color: #f5f5f5;
}

.checkbox-container {
  display: inline-block;
  position: relative;
  padding-left: 25px;
  margin-right: 20px;
  cursor: pointer;
  font-size: 18px;
  user-select: none;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  background-color: #eee;
  border-radius: 4px;
}

.checkbox-container input:checked ~ .checkmark {
  background-color: #1890ff;
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
}

.checkbox-container input:checked ~ .checkmark:after {
  display: block;
}

.checkbox-container .checkmark:after {
  left: 7px;
  top: 3px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.notice-content {
  flex-grow: 1;
  text-align: left;
}

.notice-type {
  color: #7c7979;
  font-size: 18px;
  margin-left:20px;
  margin-right: 30px;
}

.notice-title {
  font-size: 18px;
  color: #333;
}

.notice-time {
  color: #999;
  font-size: 14px;
  margin-left: 20px;
}

.unread-dot {
  /*display: inline-block;*/
  width: 8px;
  height: 8px;
  background-color: red;
  border-radius: 50%;
  margin-left: 20px;
  margin-top:-6px;
}
.unread-dot1{
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-left: 20px;
  margin-top:-6px;
}
</style>