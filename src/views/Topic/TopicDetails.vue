<template>
  <div class="detail">
    <div class="detail-cnt">
      <div class="top">
        <el-breadcrumb :separator-icon="ArrowRight" >
          <el-breadcrumb-item style="font-size:18px;" :to="{ path: '/qa' }">互动问答</el-breadcrumb-item>
          <el-breadcrumb-item style="font-size:18px;">话题详情</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div class="content">
        <div class="topicContent">
          <h3 class="title">{{post_title}}</h3>
          <div class="content">{{post_content}}</div>

        </div>
        <div class="replyNumber">
          <div style="margin-top:30px;border-bottom: 1.5px solid #e0e0e0; height:2px;"></div>
          <div class="reply_list" v-for="(item, index) in commentList" :key="index">
            <div class="reply_container">
              <!-- 回复人的头像 -->
              <img :src="item.imgUrl" alt="用户" class="avatar">

              <!-- 回复内容 -->
              <div class="reply_details">
                <div class="reply_header">
                  <p class="username">{{ item.name }}</p>
                </div>
                <div class="reply_content">
                  <p class="comment_content" v-html="item.content"></p>
                </div>
                <div class="meta_info">
                  <label class="update_time">{{ item.createdTime }}</label>
                  <span class="like_info">
          <a href="#" class="like_link">
            {{ item.likeCount }}
            <img src="/src/assets/picture/like.png" alt="Like" width="20px" style="margin-left: 5px;" />
          </a>
        </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="demo-pagination-block">
          <!-- 分页组件 -->
          <el-pagination
              background
              :current-page="currentPage"
              :page-size="pageSize"
              :total="total"
              layout="total, sizes, prev, pager, next, jumper"
              :page-sizes="[5, 10, 20, 50]"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
          />
        </div>
        <div class="reply">
          <!--回复消息-->
        </div>
      </div>
      <div class="reply">
        <QuillEditor id="content" v-model="Replycontent" style="height:200px;margin-top:30px;"/>
        <button @click="ReplyTopic()">回复</button>
      </div>
    </div>
    <div class="public">
      <img :src="imgUrl">
      <p>发帖人</p>
      <p>
        <span>{{username}}</span>
        <span>{{userType}}</span>
      </p>
    </div>

  </div>
</template>

<script setup>

import {onMounted, ref} from "vue";
// import {ComponentSize} from "element-plus";
import { ArrowRight } from '@element-plus/icons-vue'
import {getQuestion} from "../../api/front/questions";
import {useRoute} from "vue-router";
import {getListReplies, getReplyAll, postReply} from "../../api/front/reply";
import {getByUsers} from "../../api/front/users";
import QuillEditor from '../../components/QuillEditor.vue';
import {ElMessage} from "element-plus";
// 获取当前路由对象
const route = useRoute();
// 使用路径参数中的 id
const postId = ref(route.params.id);
const imgUrl=ref('');
const username=ref('');
const userType=ref('');
const questionId=ref(null);
//获取发布的标题和内容
const post_title=ref('');
const post_content=ref('');
//获取发布者的数据
getQuestion(postId.value).then(res=>{
  console.log(res.data);
    imgUrl.value=res.data.user.imageUrl;
    username.value=res.data.user.name;
    userType.value=getRoleText(res.data.user.roleId);
    post_title.value=res.data.title;
    post_content.value=res.data.content;
    questionId.value=res.data.id;
})

const getRoleText=(roleId)=> {
  const roleMap = {
    1: '机构',
    2: '老师',
    3: '学生'
  };
  return roleMap[roleId] || '未知角色';
}

const commentList = ref([]);
//话题回复页码
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0); // 新增：用于存储总记录数
const background = ref(false);
const disabled = ref(false);


// 页码改变
const handleCurrentChange = async (val) => {
  currentPage.value = val;
  await fetchCommentList(postId.value);
};

// 每页显示条数改变
const handleSizeChange = async (val) => {
  pageSize.value = val;
  currentPage.value = 1; // 切换每页条数时重置到第一页
  await fetchCommentList(postId.value);
};


// 获取回复者的消息列表并处理
async function fetchCommentList(postId) {
  try {
    const res = await getReplyAll(postId, currentPage.value, pageSize.value);
    const comments = res.data.content;

    // 创建一个映射来存储 userId 和对应的 {imgUrl, name}
    const userMap = new Map();

    // 收集所有需要查询的 userId
    const userIds = [...new Set(comments.map(comment => comment.userId))]; // 使用Set去重

    // 批量获取用户信息
    for (const userId of userIds) {
      const userInfoRes = await getByUsers(userId);

      userMap.set(userId, {
        imgUrl: userInfoRes.data.imageUrl,
        name: userInfoRes.data.name
      });
    }

    // 更新 commentList，包含回复内容、回复者的 imgUrls 和名字
    commentList.value = comments.map(comment => {
      const commentWithUserInfo = {
        ...comment,
        ...userMap.get(comment.userId)
      };

      return commentWithUserInfo;
    });

  } catch (error) {
    console.error('Error fetching comments or user info:', error);
  }
}

// 调用函数，传入postId
fetchCommentList(postId.value);

const Replycontent=ref('');

//对话题进行回复
const ReplyTopic =()=>{
  const data={
    questionId:questionId.value,
    content:Replycontent.value,
    userId:localStorage.getItem('id'),
    userType:getRoleText(localStorage.getItem('userRole')),
    likeCount:0
  }
  postReply(data).then(res=>{
    console.log(res);
    if(res.code==200){
      ElMessage.success("回复成功！");
      Replycontent.value='';
      fetchCommentList(postId.value);
    }else if(res.code=9999){
      Replycontent.value='';
      fetchCommentList(postId.value);
      ElMessage.warning(res.message);
    }else{
      ElMessage.error("发布话题失败！");
    }
  }).catch(err=>{
    console.log(err);
    ElMessage.error("回复失败！");
  })
}



</script>

<style scoped>
.detail{
  width:100%;
  background: rgba(242, 242, 242);
  height:auto;
  display: flex;
  justify-content: center;
  gap:20px;
  padding-bottom: 30px;
  margin-bottom: 30px;
}
.detail-cnt{
  width:60%;
  /*padding:20px;*/
  margin-top:30px;
  background: #FFFFFF;
  border-radius: 10px;
}
.top{
  padding:30px;
  margin-bottom: 30px;
  font-size:20px;
}

.topicContent {
  border: 1px solid #CACCC7;
  background: #f8f8f8;
  height: auto;
  max-width: 90%;
  margin: 0 auto;
  border-radius: 10px;
  box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.1);
}

.topicContent .title {
  padding: 15px;
  margin-left: 20px;
  font-weight: normal;
  font-size: 18px;
}

.topicContent .content {
  /*padding: 15px;*/
  padding-bottom: 15px;
  padding-left: 15px;
  margin-left: 20px;
  font-size: 15px;
}

.replyNumber {
  width: 100%;
  max-width: 87%;
  margin: 0 auto;
}

.reply_list {
  border-bottom: 1.5px solid #e0e0e0;
  padding: 10px 0;
}

.reply_header {
  display: flex;
  align-items: center;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 10px;
}

.username {
  font-weight: bold;
  font-size: 18px;
}

.reply_content {
  margin-top: 5px;
}

.comment_content {
  font-size: 16px;
  color: #333;
  line-height: 1.5;
  padding-left:20px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* 限制显示两行 */
  -webkit-box-orient: vertical;
}

.update_time {
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}
.reply_header {
  display: flex;
  align-items: center;
}

.avatar {
  margin-right: 8px; /* 调整头像与用户名之间的间距 */
}

.reply_content {
  display: flex;
  flex-direction: column;
}

.meta_info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px; /* 根据需要调整上下间距 */
}

.update_time {
  font-size: 0.9em; /* 可选：调整字体大小 */
  color: #777;      /* 可选：调整颜色 */
}

.number1 a {
  text-decoration: none;
  color: inherit; /* 继承父元素的颜色 */
}

.reply_list {
  margin-bottom: 16px;
}

.reply_container {
  display: flex;
  align-items: flex-start;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: 16px;
}

.reply_details {
  flex-grow: 1;
}

.reply_header {
  margin-bottom: 8px;
}

.username {
  font-weight: bold;
  font-size: 1rem;
  margin: 0;
}

.reply_content {
  margin-bottom: 8px;
}

.comment_content {
  margin: 0;
  line-height: 1.5;
}

.meta_info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #777;
}

.update_time {
  margin: 0;
}

.like_info {
  display: flex;
  align-items: center;
}

.like_link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
}

.like_link:hover {
  text-decoration: underline;
}

.demo-pagination-block{
  padding:20px 0px;
}



.public{
  width:300px;
  height:180px;
  margin-top:30px;
  background: #FFFFFF;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding:10px;
  padding-bottom: 20px;

}
.public img{
  border-radius: 50%;
  width:80px;
  height: 80px;
  border:1px solid #FED218;

}
.public p{
  font-size:16px;
  font-weight: bold;
}
.public p span{
  color: rgb(102, 102, 102);
}
.public p span:nth-child(2){
  width:30px;
  padding:4px 7px;
  margin-left:10px;
  color:#fff;
  border-radius: 5px;
  background: #0B57D0;
}

.demo-pagination-block{
  margin-left:50px;
}

.reply {
  display: flex;
  flex-direction: column; /* 默认情况下，子元素垂直排列 */
  /*align-items: flex-start; !* 子元素默认靠左对齐 *!*/
}

.reply button {
  margin:20px;
  /*margin-top: auto; !* 将按钮推到父容器的最底部 *!*/
  align-self: flex-end; /* 将按钮自身对齐到右侧 */
  background-color: #6b9b71; /* 背景颜色 */
  color: white; /* 文本颜色 */
  border: none; /* 移除边框 */
  padding: 10px 20px; /* 内边距 */
  font-size: 16px; /* 字体大小 */
  cursor: pointer; /* 鼠标悬停时显示手型光标 */
  transition: background-color 0.3s ease; /* 添加过渡效果 */
  border-radius: 4px; /* 圆角 */
  transition: 0.3s ease-in-out;
}

.reply button:hover {
  background-color: #555a7f; /* 悬停时的背景颜色 */
}
</style>
