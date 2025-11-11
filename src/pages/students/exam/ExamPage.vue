<template>
  <div class="exam">
    <h2>{{paperList.name}}</h2>
    <div class="time">
      <span>满分：{{paperList.score }}</span>
      <span>小题数：{{ paperList.items.length }}</span>
      <span>考试时长：{{ paperList.paperLimittime }}</span>
    </div>
    <div class="content">
      <ul class="paper-list">
        <li v-for="(item, index) in paperList.items" :key="index" class="question-item">
          <div class="question-title">{{index+1}}. {{ item.title }} <p style="color:#a85454;font-weight: normal;font-size:16px;">{{item.type === 2?'[多选题]':'[单选题]'}}</p></div>
          <ul class="options-list" >
            <li v-for="(subitem, subindex) in item.options" :key="subindex" class="option-item">
              <label :class="{ 'single-choice': item.type === 1, 'multiple-choice': item.type === 2 }">
                <input
                    v-if="item.type === 1"
                    type="radio"
                    :name="index"
                    :value="subitem.optionSort"
                    v-model="userAnswers[index]"
                />
                <input
                    v-else-if="item.type === 2"
                    type="checkbox"
                    :value="subitem.optionSort"
                v-model="userAnswers[index]"
                />
                {{subitem.optionSort}}   {{ subitem.title }}
              </label>
            </li>
          </ul>
        </li>
      </ul>
    </div>
    <div class="btns">
      <button @click="submitPaper">交卷</button>
    </div>
  </div>
<!--  交卷弹框显示-->
  <el-dialog v-model="showVisibe" title="交卷成功" width="500" >
    <div class="dialog-content">
      <div class="info-item">
        <span>姓名:</span>
        <p>{{ name }}</p>
      </div>
      <div class="info-item">
        <span>分数:</span>
        <p>{{ score }}</p>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="Confirmbutton">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { getPaperById } from "../../../api/front/paper";
import { ref } from "vue";
import {useRoute, useRouter} from "vue-router";
import {addScores} from "../../../api/front/scores";
import {addRecord} from "../../../api/front/record";

const route = useRoute();
const paperList = ref(null);
// 获取paperId
const paperId = ref(route.params.id);


const getPaperData = (id) => {
  getPaperById(id).then(res => {
    paperList.value = res.data;
    paperList.value.items.forEach((item, index) => {
      // 初始化单选题和多选题的答案
      userAnswers.value[index] = item.type === 1 ? '' : [];
    });
  });
};

// 用户答案对象，键是问题索引，值是用户选择的答案（字符串或字符串数组）
const userAnswers = ref([]);


getPaperData(paperId.value);



const showVisibe = ref(false);
const name = localStorage.getItem("username");
const score = ref(0);
const studentId =localStorage.getItem('id'); // 确保 studentId 是整数
//学生成绩表
const scoreForm=ref({
  studentId:'',
  paperId:'',
  score:''
});


// 交卷

const submitPaper = () => {
  let totalScore = 0;
  const records = [];

  paperList.value.items.forEach((item, index) => {
    const userAnswer = userAnswers.value[index];
    let state = 0; // 默认状态
    const sortedCorrectAnswer = [...item.answer].sort();
    if (item.answer) {
      if (item.type === 1 && userAnswer === item.answer) {
        totalScore += item.score || 1;
        state = 1; // 正确回答的状态码
        // totalScore
      } else if (item.type === 2 && Array.isArray(userAnswer) &&
          JSON.stringify(userAnswer.sort()) === JSON.stringify(sortedCorrectAnswer)) {
        totalScore += item.score || 1;
        state = 1; // 正确回答的状态码
      }else{
        item.score=0;
      }
    }

    // 创建 Record 对象
    const record = {
      userId: studentId,
      paperId: paperId.value,
      itemId: item.id, // 假设每道题都有一个唯一ID
      state: state,
      options: userAnswer, // 用户选择的答案
      totalScore:item.score
    };
    console.log(record);
    // 发送所有记录到后端
    addRecord(record).then(res => {
      console.log(res);
      if (res.code == 200) {
        console.log("插入记录成功!");
        // 显示交卷成功弹框
        showVisibe.value = true;
      }
    }).catch(error => {
      console.error("提交记录失败:", error);
    });

    // records.push(record);
  });

  // 更新分数
  score.value = totalScore;
  scoreForm.value.studentId=localStorage.getItem('id');
  scoreForm.value.paperId=paperId.value;
  scoreForm.value.score=score.value;
  console.log(scoreForm.value);
  addScores(scoreForm.value).then(res=>{
    console.log(res);
    if(res.code==200){
      console.log("插入成绩成功!");
    }
  })
  showVisibe.value=true;
};
const router = useRouter(); // 获取路由器实例
// 关闭交卷的弹框
const Confirmbutton = () => {
  showVisibe.value = false;
  setTimeout(() => {
    router.push("/studentExam");
  }, 300);
};
</script>


<style scoped>
.exam{
  /*width:auto;*/
  width:60%;
  margin:20px auto;
  background-color: #FFFFFF;
  box-shadow: 0px 0px 1px 1px #CACCC7;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

}
.exam h2{
  text-align: center;
  padding:20px;
}
.time {

  display: flex;
  font-size: 0.9rem; /* 较小的字体 */
  color: #6c757d; /* 灰色 */
  margin-bottom: 30px;
  /*margin-top:20px;*/
  gap:20px;
}
.time span{
  margin-right: 20px;
}

.content {
  padding: 20px;

}

.paper-list {
  margin-left:-100px;
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.question-item {
  margin-bottom: 20px;
  margin-left:-100px;
}

.question-title {
  margin-left:-100px;
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}
.question-title p{

  margin-left:20px;
}

.options-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
  margin-left:-100px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap; /* 允许换行 */
}

.option-item {
  margin-right: 15px;
  margin-bottom: 10px;
}

.option-item label {
  display: flex;
  align-items: center;
  font-size:19px;
}

.option-item input {
  margin-right: 5px;
}

.single-choice input {
  margin-right: 5px;
}
.multiple-choice input {
  margin-right: 5px;
}

.btns {
  display: flex;
  margin-left:760px;
  justify-content: flex-end; /* 内容水平居右 */
}

.btns button {
  margin: 20px;
  padding: 8px 20px;
  font-size: 1rem;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btns button:hover {
  background-color: #218838;
}


.info-item{
  display: flex;
  /*justify-content: center;*/
  align-items: center;
  font-size:16px;
}
.info-item p{
  margin-left:10px;
  font-size:18px;
  color:#2c3e50;
}
</style>