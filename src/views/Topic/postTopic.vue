<template>
    <div class="postTopic">

      <div class="post-topic-form">
        <div class="bread">
          <el-breadcrumb :separator-icon="ArrowRight" style="font-size:18px;">
            <el-breadcrumb-item :to="{ path: '/qa' }">问答交流</el-breadcrumb-item>
            <el-breadcrumb-item>发布话题</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <h2 style="margin-bottom: 30px;">发布新话题</h2>
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label >标题</label>
            <el-input
                id="title"
                v-model="title"
                maxlength="50"
                placeholder="请输入标题"
                show-word-limit
                type="text"
                style="height:40px"
            />

          </div>

          <div class="form-group">
            <label>内容</label>
            <QuillEditor id="content" v-model="content" style="height:600px"/>
          </div>

          <div class="form-group options">
            <div>
              <label>
                置顶：
                <input type="radio" v-model="isTop" value="true" name="isTop" /> 是
                <input type="radio" v-model="isTop" value="false" name="isTop" /> 否
              </label>
            </div>
            <div>
              <label>
                热门：
                <input type="radio" v-model="isHot" value="true" name="isHot" /> 是
                <input type="radio" v-model="isHot" value="false" name="isHot" /> 否
              </label>
            </div>
          </div>

          <button type="submit" class="submit-btn">发布话题</button>
        </form>
      </div>
    </div>
</template>

<script setup>
import {onMounted, ref, watch} from 'vue';
import { ArrowRight } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';
import {postQuestion} from "../../api/front/questions";
import {ElMessage} from "element-plus"; // 如果需要在提交后导航
import QuillEditor from '../../components/QuillEditor.vue';
const router = useRouter();

// 定义响应式数据
const title = ref('');
const content = ref('');
const isTop = ref(false);
const isHot = ref(false);
// 假设 userId 和 userType 是从当前登录用户获取的
const userId = ref('');// 或者从其他地方获取
const userType = ref('学生'); // 默认值，也可以根据实际情况更改
// 定义一个函数来根据 userId 设置 userType
const setUserTypeById = (id) => {
  switch (id) {
    case 1:
      return '管理员';
    case 2:
      return '教师';
    case 3:
      return '学生';
    default:
      return '学生'; // 默认值
  }
};
// 当组件挂载时设置 userId 和 userType
onMounted(() => {
  userId.value = localStorage.getItem(userId); // 或者从其他地方获取
  userType.value = setUserTypeById(userId.value);
});

// 监听 userId 的变化并更新 userType
watch(userId, (newId) => {
  userType.value = setUserTypeById(newId);
});
//获取当前用户信息
const users=ref({
  id:localStorage.getItem("id"),
  roleId:localStorage.getItem("userRole"),
  name:localStorage.getItem("username"),
  imageUrl:localStorage.getItem("userAvater"),
})
// 提交处理函数
const handleSubmit = () => {
    const data=JSON.stringify({
      title: title.value,
      content: content.value,
      isTop: isTop.value,
      isHot: isHot.value,
      likeCount: 0,
      replyCount: 0,
      userId:localStorage.getItem("id")
    })
    postQuestion(data).then(res=>{
      console.log(res);
      // console.log(res.data);
      if (res.code==200) {
        // 清空表单
        title.value = '';
        content.value = '';
        isTop.value = false;
        isHot.value = false;
        ElMessage.success("发布话题成功！");
      }else if(res.code==9999) {
        ElMessage.error(res.message);
      }else{
        ElMessage.error("话题发布失败！");
        // 清空表单
        title.value = '';
        content.value = '';
        isTop.value = false;
        isHot.value = false;
      }

    }).catch(err=>{
      console.log(err);
      ElMessage.error("话题发布失败！")
    })
};
</script>

<style scoped>
.postTopic{
  padding:20px;
}
.postTopic {
  max-width: 960px;
  margin: 0 auto;
  padding: 20px;
}

.bread {
 margin:30px 0px;
  margin-top:20px;
}

.post-topic-form {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.post-topic-form h2 {
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #555;
}

.form-group input[type="text"],
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

.form-group .options {
  display: flex;
  gap: 20px;
}

.form-group .options div {
  display: flex;
  align-items: center;
}

.form-group .options label {
  margin-left: 8px;
}

.submit-btn {
  margin-left:400px;
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  transition: background-color 0.3s ease;
}

.submit-btn:hover {
  background-color: #45a049;
}
</style>