<template>
  <div class="bread">
    <div class="left">
      <img src="/src/assets/photo/exam.png" alt="添加考试" class="paper-icon">
      <h2>添加考试</h2>
    </div>
    <div class="right">
      <router-link to="/TeacherTest" class="return-link">
        <img src="/src/assets/picture/返回.png" alt="Return Icon" class="return-icon">
        <span>返回</span>
      </router-link>
    </div>
  </div>

  <!-- 第一层框 -->
  <div class="add-exam">
    <div class="m-4">
      <p>试卷名称:</p>
      <el-input v-model="name" placeholder="请输入试卷名称" size="large" style="width: 140px"></el-input>

      <p>总分:</p>
      <el-input v-model="score" :min="0" placeholder="请输入总分" size="large" style="width: 100px"></el-input>

      <p>题数:</p>
      <el-input-number v-model="questionNum" :min="1" placeholder="请输入题数" size="large" style="width: 160px"></el-input-number>

      <p>考试时长 (分钟):</p>
      <el-input v-model="paperLimittime" placeholder="请输入考试时长" size="large" style="width: 140px"></el-input>

      <p>发布班级:</p>
      <el-input v-model="classroomId" placeholder="请输入课堂编号" size="large" style="width: 140px"></el-input>
    </div>

    <p style="text-align: left;margin-left: 150px;margin-top:10px;">题目列表:</p>
    <div v-for="(question, index) in items" :key="index" class="question-item">
      <div class="form-row">
        <p class="form-label">题目 {{ index + 1 }}:</p>
        <el-select v-model="question.type" placeholder="请选择题型" size="large" class="form-field">
          <el-option label="单选题" value="1"/>
          <el-option label="多选题" value="2"/>
        </el-select>
        <el-input v-model="question.title" placeholder="请输入题目" size="large" class="form-field"></el-input>
        <el-input v-model="question.score" placeholder="请输入分值" size="large" class="form-field"></el-input>
        <el-input v-model="question.answer" placeholder="请输入正确答案" size="large" class="form-field"></el-input>
        <el-button type="primary" @click="addOption(index)">添加选项</el-button>
      </div>

      <div v-if="question.type === '1' || question.type === '2'" class="form-row">
        <p class="form-label">选项:</p>
        <div v-for="(option, optIndex) in question.options" :key="optIndex" class="option-item">
          <el-row :gutter="20" type="flex" align="middle">
            <el-col :span="6">
              <el-select v-model="option.optionSort" placeholder="请选择选项编号" size="large" style="width: 100px;margin-left: 5px;">
                <el-option label="A" :value="1"></el-option>
                <el-option label="B" :value="2"></el-option>
                <el-option label="C" :value="3"></el-option>
                <el-option label="D" :value="4"></el-option>
              </el-select>
            </el-col>
            <el-col :span="18">
              <el-input v-model="option.title" placeholder="请输入选项内容" size="large" style="width: 170px;"></el-input>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
    <!-- 按钮 -->
    <div class="button-container">
      <el-button type="primary" @click="addQuestion">添加题目</el-button>
      <el-button type="danger" @click="removeQuestion(index)">删除题目</el-button>
      <el-button type="primary" @click="handleSubmit">提交</el-button>
    </div>
  </div>
</template>

<script>
import {addPaper} from "../../api/front/paper";
import {ref} from "vue";
import {createItem, createOption} from "../../api/front/item";
import {ElMessage} from "element-plus";

export default {
  data() {
    return {
      name: '',
      score: 100,
      questionNum: 5,
      paperLimittime: 120,
      classroomId: null,
      classrooms: [], // 应该从后端获取
      items: [
        // 默认添加一个题目
        { title: '', type: '单选', score: null, answer: '', options: [{ title: '', optionSort: 1 }] }
      ]
    };
  },
  methods: {
    addQuestion() {
      this.items.push({ title: '', type: '1', score: null, answer: '', options: [{ title: '', optionSort: 1 }] });
      // console.log(items);
    },
    removeQuestion(index) {
      this.items.splice(index, 1);
    },
    addOption(index) {
      this.items[index].options.push({ title: '', optionSort: this.items[index].options.length + 1 });

    },
    handleSubmit() {
      // 这里应该实现提交逻辑，比如调用API接口保存数据
      console.log('Submit:', {
        name: this.name,
        score: this.score,
        questionNum: this.questionNum,
        paperLimittime: this.paperLimittime,
        classroomId: this.classroomId,
        items: this.items
      });
      const paperinfo=ref({
        name: this.name,
        score: this.score,
        questionNum: this.questionNum,
        paperLimittime: this.paperLimittime,
        classroomId: this.classroomId,
        paperNum:0,
        state:1,
        userId:localStorage.getItem("id"),
      })
        //  添加试卷
        addPaper(paperinfo.value).then(res=>{
          if(res.code==200){
            const paperId=ref(res.data);

            this.items.forEach(item=>{
              const iteminfo=ref({
                paperId:paperId.value,
                title:item.title,
                type:item.type,
                answer:item.answer,
                score:item.score
              })
              //  添加题目
              createItem(iteminfo.value).then(res=>{
                if(res.code==200){
                  //  添加选项
                  const itemId=ref(res.data);
                  item.options.forEach(option => {
                    // 为每个选项创建一个新的对象
                    const newOption = {
                      itemId: itemId.value,
                      optionSort:getOptionsText(option.optionSort),
                      title: option.title
                    };
                    createOption(newOption).then(res=>{
                      if(res.code==200){
                        ElMessage.success("试卷添加成功！");
                        this.name= '',
                        this.score= 100,
                        this.questionNum= 5,
                        this.paperLimittime= 120,
                        this.classroomId= null,
                        this.classrooms= [],
                            this.items=[{ title: '', type: '单选', score: null, answer: '', options: [{ title: '', optionSort: 1 }] }
                        ]
                      }
                    }).catch(err=>{
                      console.log(err);
                      ElMessage.error("试卷添加失败！");
                    });
                  })
                }
              }).catch(err=>{
                console.log(err);
                ElMessage.error("试卷添加失败！");
              });
            })

          }
        })
      }

    }

};
const getOptionsText=(roleId)=> {
  const roleMap = {
    1: 'A',
    2: 'B',
    3: 'C',
    4: 'D'
  };
  return roleMap[roleId]
}


</script>

<style scoped>
/* 继承原有面包屑导航和按钮样式 */
.bread {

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

.add-exam {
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

.item, .question-item {
  flex: 1; /* 每个 item 占据相等的空间 */
  max-width: 100%; /* 控制每个 item 的最大宽度 */
  margin: 5px; /* 减少 item 之间的间距 */
  box-sizing: border-box; /* 确保 padding 和 border 包含在元素的宽度和高度之内 */
}

.form-row {
  display: flex;
  flex-wrap: nowrap; /* 不换行 */
  align-items: center; /* 垂直居中 */
  gap: 10px; /* 控制元素之间的间距 */
}

.form-label {
  margin: 0; /* 移除默认的 p 标签的上下外边距 */
  white-space: nowrap; /* 确保文本不换行 */
  margin-left: 140px;
}

.form-field {
  flex-grow: 1; /* 让每个输入框根据需要扩展 */
  max-width: 240px; /* 设置最大宽度 */
}

.option-item {
  margin-bottom: 10px;
}

.button-container {
  display: flex;
  justify-content: right; /* 让按钮水平居中 */
  margin-right: 200px;
  margin-top: 20px; /* 与题目保持一定距离 */
}
</style>