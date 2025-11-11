<template>
  <!--  互动问答-->
  <div class="page">
    <div class="page_content">
      <div class="page_cnt">
        <div class="header">
          <div class="tit">
              <span v-for="(item, index) in tabs" :key="index"  @click="handleClick(index)" :class="{ blue: activeIndex === index }">
                {{ item }}
              </span>
          </div>
          <div class="search">
            <el-input
                v-model="topic"
                style="width: 240px;border-radius: 20px;"
                placeholder="搜索话题"
                :suffix-icon="Search"
                @keyup.enter="handleSearch"
            />
          </div>
        </div>

        <div class="content">
          <div class="items">
            <div class="item" v-for="(item, index) in content" :key="index">
              <router-link  :to="{name:'TopicDetails',params:{id:item.id}}">
                <h3>
                  {{ item.title }}
                  <span v-if="item.isTop">置顶</span>
                  <span style="background: rgba(68,103,182);">{{ getRoleText(item.user.roleId)}}</span>
                </h3>
                <div class="item_info">
                    <span class="info">
                      <img :src="item.user.imageUrl">
                      <div class="info_type">
<!--                        姓名-->
                        <a>{{ item.user.name }}</a>
                      </div>
                    </span>
                  <span class="number1" style="display: flex; align-items: center;">
                    <a style="display: flex; align-items: center;">
                      {{ item.likeCount }}
                      <img src="/src/assets/picture/like.png" alt="Like" width="20px" style="margin-left: 5px;" />
                    </a>
                    <a style="display: flex; align-items: center; margin-left: 10px;">
                      {{ item.replyCount }}<span style="margin-left: 5px;">回复</span>
                    </a>
                  </span>
                </div>
              </router-link>
            </div>
          </div>
          <div class="demo-pagination-block">
            <el-pagination
                v-model:current-page="currentPage"
                :page-size="pageSize"
                :disabled="disabled"
                :background="background"
                layout="total,prev, pager, next, jumper"
                :total="dataCnt"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
            />

          </div>
        </div>
      </div>
      <div class="page_topic">
        <div class="post_topic">
          <h2>
            <RouterLink :to="{path:'/postTopic'}">
              <button style="letter-spacing: 2px;">发布话题</button>
            </RouterLink>
          </h2>
        </div>
        <div class="hot_topic">
          <h2>热门标签</h2>
          <div class="topics">
            <RouterLink :to="{path:'/'}" v-for="(item,index) in hotTopics" :key="index">
              {{item.name}}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>



<script setup>
import {ref, reactive, computed} from 'vue'
import { Search } from '@element-plus/icons-vue'
import { inject } from 'vue';
import { useRouter } from 'vue-router';
import {getBytitle, getQuestionHotList, getQuestionList} from "../api/front/questions";
import {ElMessage} from "element-plus";


    const router = useRouter();

    //获取用户Id
    const userId = localStorage.getItem("id");
    // 定义标签数组
    const tabs = ['最新回复', '热门话题'];
    // 当前激活的索引
    const activeIndex = ref(0);

    //搜索的话题
    const topic=ref('');

    //互动问答的内容以及分页
    const content = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const background = ref(false);
    const dataCnt = ref(0);
    const disabled = ref(false);
// 处理搜索框回车事件
const handleSearch = () => {
  currentPage.value = 1; // 搜索时重置当前页为第一页
  getBytitle(currentPage.value, pageSize.value,topic.value).then(res=>{
    content.value = sortContentByIsTop(res.data.content);
    dataCnt.value = res.data.totalElements;
    console.log(content.value.id);
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取数据失败！");
  })
};

// 处理每页显示条数变化
const handleSizeChange = (val) => {
  pageSize.value = val;
  // 切换页面大小时重置当前页为第一页
  currentPage.value = 1;
  content.value=[];

};

// 处理当前页码变化
const handleCurrentChange = (val) => {
  currentPage.value = val;
  fetchData();
};

// 统一的数据获取方法
const fetchData = () => {
  if (activeIndex.value === 1) {
    getQuestionHot(currentPage.value, pageSize.value);
  } else {
    getTopicList(currentPage.value, pageSize.value);
  }
};
// 处理标签点击事件
const handleClick = (index) => {
  activeIndex.value = index;
  if(index==0){
    getTopicList();
  }else if(index==1){
    getQuestionHot();
  }
};

    const hotTopics=ref([
      {name:'SpringBoot',url:'/'},
      {name:'SpringBoot',url:'/'},
      {name:'SpringBoot',url:'/'},
      {name:'JavaScript',url:'/'}
    ])


// 获取话题列表并排序
const getTopicList = async (page,size) => {
  content.value=[];
  try {
    const res = await getQuestionList(page,size);
    content.value = sortContentByIsTop(res.data.content);
    dataCnt.value = res.data.totalElements;
    console.log(res.data.content);
  } catch (error) {
    console.error('Failed to fetch topic list:', error);
    ElMessage.error("获取数据失败！");
  }
};
// 获取话题列表并排序
const getQuestionHot=(page,size)=>{
  content.value=[];
   getQuestionHotList(page,size).then(res=>{
     content.value = sortContentByIsTop(res.data.content);
     dataCnt.value = res.data.totalElements;
   }).catch(err=>{
     console.log(err);
     ElMessage.error("获取数据失败！");
   })
}

// 根据 isTop 排序内容
const sortContentByIsTop = (items) => {
  return [...items].sort((a, b) => (b.isTop - a.isTop));
};
getTopicList();
const getRoleText=(roleId)=> {
  const roleMap = {
    1: '机构',
    2: '老师',
    3: '学生'
  };
  return roleMap[roleId] || '未知角色';
}
</script>

<style scoped>
a{
  text-decoration: none;
}
.blue{
  color:rgba(68,103,182);
  font-weight: bold;
}


/*这里是互动问答的CSS*/

.page{
  padding:10px;
  background: rgba(242,242,242);

}
.page_content{
  width:100%;
  display: flex;
  margin-top:40px;
  justify-content: center;
}
.page_cnt{
  width:60%;
  height: auto;
  background: #ffffff;
  border-radius: 10px;
  /*margin:0 auto;*/
}
.header{
  display: flex;
  justify-content: space-between;
  padding:30px;
}
.tit{
  width: 60%;
  padding-bottom: 20px;
  border-bottom: 1px solid #CACCC7;
}
.tit span{
  padding-right:40px;
  color:rgba(102,102,102);
  cursor: pointer;
  transition:all 0.5s ease-in-out;
}
.tit span:hover{
  color:rgba(68,103,182);
  font-weight: bold;
}

.el-input{
  border-radius: 20px !important;
}
.content{
  width:100%;
  margin-top:-20px;
}
.item{
  padding-left:30px;
  padding-bottom: 10px;
  border-bottom: 1px solid #CACCC7;
}

.item h3{
  font-size:20px;
  font-weight: normal;
  color:rgba(102,102,102);
}
.item h3 span{
  width:30px;
  height:30px;
  color:#fff;
  font-weight: normal;
  font-size:16px;
  background: rgba(199,147,47);
  padding:5px 10px;
  margin-left:20px;
  border:1px solid #CACCC7;
}
.item_info{
  padding:5px;
  display: flex;
  justify-content: space-between;
}
.info{
  display: flex;
  /*flex-direction: column;*/
}
.info img{
  margin-left:20px;
  width:60px;
  height: 60px;
  border:2px solid #CACCC7;
  border-radius: 50%;
}
.info_type {
  height: 60px;
  line-height: 60px;
}

.info_type a{
  /*font-weight: bold;*/
  font-size:18px;
  font-weight: normal;
  padding-left:20px;
  color:rgba(102,102,102);
  text-align: center;
}
.info_type label{
  margin-left:70px;
  padding:5px 10px;
  background: rgba(68,103,182);
  border:1px solid #CACCC7;
  color:#fff;
}

/* 在你的CSS文件中 */
.number1 {
  display: flex;
  align-items: center;
}

.number1 a {
  display: flex;
  align-items: center;
}

.number1 img {
  margin-left: 5px;
}

.number1 a + a {
  margin-left: 10px;
}

.number1 span {
  margin-left: 5px;
}

.time{
  width:50%;
  float: left;
  margin-left:25%;
}
.time a{
  padding-right:30px;
  color: #acafac;
}
.time a:nth-child(2){
  letter-spacing: 2px;
}
.number1{
  width:22%;
  float: right;
  margin-top:40px;
}
.number1 a{
  padding-left:10px;
  color: #acafac;
  padding-bottom: 5px;
}

.page_topic{
  width:300px;
  margin-left:50px;
}
.post_topic{
  background: #FFFFFF;
  width: 300px;
  height: 150px;
  border-radius: 8px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
}
.post_topic h2 button{
  font-weight:normal;
  text-align: center;
  background: rgb(115, 159, 119);
  color: #ffff;
  width:200px;
  padding: 20px;
  border-radius: 8px;
  font-size:18px;
  border:none;
  letter-spacing: 1px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
  animation: 0.5s ease-in-out;
}
.post_topic h2 button:hover{
  background: rgb(137, 185, 141);

}
.hot_topic{
  margin-top:40px;
  background: #FFFFFF;
  height:300px;

}
.hot_topic h2{
  padding:20px;
  padding-bottom: 0px;
  font-weight: normal;
  color:rgba(102,102,102);
  font-family: '楷体';
  font-size:35px;
}

.topics{
  margin-top:-10px;
  margin-left:20px;
  height:200px;
}
.topics a{
  text-decoration: none;
  display: inline-block;
  height:30px;
  line-height: 30px;
  color:#fff;
  background: rgb(115, 159, 119);
  border-radius: 10px;
  padding:10px;
  margin:10px;
  margin-bottom: 10px;

}
.topics a:hover{
  background: rgb(137, 185, 141);
}

/*分页操作*/
.demo-pagination-block{
  margin:0 auto;
  padding:40px;
}

</style>
