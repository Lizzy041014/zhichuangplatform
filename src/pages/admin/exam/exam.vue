<template>
  <div class="submission">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
        <el-select v-model="state" placeholder="状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="未审核" value=0 />
          <el-option label="已审核" value=1 />
          <el-option label="已截止" value=2 />
          <el-option label="进行中" value=3 />
        </el-select>
        <button style="font-size: 15px;" @click="getState">查询</button>
      </div>
      <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="homeList" stripe border  style="width: 100%;font-size: 18px;">
        <el-table-column type="selection" width="55" />
        <el-table-column fixed  prop="id" label="试卷编号"  width="120"/>
        <el-table-column prop="name" label="试卷名称" width="220"/>
        <el-table-column prop="score" label="总分值" width="100"/>
        <el-table-column prop="questionNum" label="题数" width="100"/>
        <el-table-column prop="paperLimittime" label="考试时长"  width="160"/>
        <el-table-column prop="state" label="状态" width="120"/>
        <el-table-column prop="userId" label="创建人" width="120"/>
        <el-table-column prop="classroomId" label="课堂" width="120"/>
        <el-table-column fixed="right" label="操作" min-width="150">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
              <el-button style="background: #686f9a; color: #FFFFFF;font-size: 18px;" @click="handleView(scope.$index, scope.row,homeList)">查看</el-button>
              <el-button style="font-size: 18px;" type="primary" @click="handleUpdate(scope.$index,scope.row,homeList)">编辑</el-button>
              <el-button style="font-size: 18px;" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <!--      页码-->
      <div class="demo-pagination-block">
        <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :background="background"
            layout="total, prev, pager, next, jumper"
            :total="total"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!--    添加信息表单对话框-->
    <el-dialog v-model="insertFormVisible" title="添加课堂信息"  center width="600"  draggable>
      <el-form :model="insertForm">
        <el-form-item label="试卷编号" :label-width="'70px'" prop="id" >
          <el-input v-model="insertForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="试卷名称" :label-width="'70px'" prop="name" class="custom-form-item">
          <el-input v-model="insertForm.name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="总分值" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="insertForm.score" autocomplete="off" />
        </el-form-item>
        <el-form-item label="题数" :label-width="'70px'" prop="questionNum" class="custom-form-item">
          <el-input v-model="insertForm.questionNum" autocomplete="off" />
        </el-form-item>
        <el-form-item label="考试时长" :label-width="'70px'" prop="paperLimittime" >
          <el-input v-model="insertForm.paperLimittime" autocomplete="off" />
        </el-form-item>
        <el-form-item label="创建人" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="insertForm.userId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="状态" :label-width="'70px'" prop="state" class="custom-form-item">
          <el-input v-model="insertForm.state" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂" :label-width="'70px'" prop="classroomId" class="custom-form-item">
          <el-input v-model="insertForm.classroomId" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <!--    编辑信息表单对话框-->
    <el-dialog v-model="EditVisible" title="编辑课堂信息"  center width="600" height="700px" draggable>
      <el-form :model="EditForm">
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课程" :label-width="'70px'" prop="courseId" class="custom-form-item">
          <el-input v-model="EditForm.courseId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="授课教师" :label-width="'70px'" prop="teacherId" class="custom-form-item">
          <el-input v-model="EditForm.teacherId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="试卷编号" :label-width="'70px'" prop="id" >
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="试卷名称" :label-width="'70px'" prop="name" class="custom-form-item">
          <el-input v-model="EditForm.name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="总分值" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="EditForm.score" autocomplete="off" />
        </el-form-item>
        <el-form-item label="题数" :label-width="'70px'" prop="questionNum" class="custom-form-item">
          <el-input v-model="EditForm.questionNum" autocomplete="off" />
        </el-form-item>
        <el-form-item label="考试时长" :label-width="'70px'" prop="paperLimittime" >
          <el-input v-model="EditForm.paperLimittime" autocomplete="off" />
        </el-form-item>
        <el-form-item label="创建人" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="EditForm.userId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="状态" :label-width="'70px'" prop="state" class="custom-form-item">
          <el-input v-model="EditForm.state" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂" :label-width="'70px'" prop="classroomId" class="custom-form-item">
          <el-input v-model="EditForm.classroomId" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="EditVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUpdate">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <!--    删除弹框提示-->
    <el-dialog v-model="Deletevisible"  width="200" align-center>
      <h4>是否确定删除？</h4>
      <div style="text-align: right; margin: 0">
        <el-button size="small" type="primary" @click="deleteID">确定</el-button>
        <el-button size="small" type="warning" @click="Deletevisible= false">取消</el-button>
      </div>
    </el-dialog>

    <!--    查看具体内容-->
    <el-dialog v-model="ViewVisible" title="试卷详情" center width="80%" height="600px" draggable>
      <!-- 试卷信息展示 -->
      <div class="paper-info" style="display: flex;gap:20px;">
        <p><strong>编号：</strong>{{ ViewForm.id }}</p>
        <p><strong>标题：</strong>{{ ViewForm.name }}</p>
        <p><strong>分值：</strong>{{ ViewForm.score }}</p>
        <p><strong>题数：</strong>{{ ViewForm.questionNum }}</p>
        <p><strong>考试时长：</strong>{{ ViewForm.paperLimittime }}</p>
        <p><strong>发布课堂：</strong>{{ ViewForm.classroomId }}</p>
      </div>

      <!-- 题目及选项展示 -->
      <el-table :data="questions" style="width: 100%">
        <el-table-column prop="id" label="题号" width="180"></el-table-column>
        <el-table-column prop="score" label="题号分值" width="180"></el-table-column>
        <el-table-column prop="type" label="题目类型"></el-table-column>
        <el-table-column prop="title" label="题目名称"></el-table-column>
        <!-- 假设每个题目有一个选项数组 -->
        <el-table-column label="选项">
          <template #default="scope">
            <div v-for="option in scope.row.options" :key="option.optionSort">
              <p><strong>选项{{ option.optionSort }}.{{ option.title }}</strong></p>
<!--              <p><strong>选项名称：{{ option.title }}</strong></p>-->
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>



  </div>
</template>

<script setup>
import {reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {
  createClassroom,
  deleteClassroom,
  getAllClassroomsByPage,
  getClassroomsByStatus,
  updateClassroom
} from "../../../api/admin/classroom";
import {
  createPaper,
  deletePaper,
  getAllPapers,
  getPapersByPage,
  getPapersByState,
  updatePaper
} from "../../../api/admin/exam";
import {getPaperById} from "../../../api/front/paper";
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
const total = ref('');
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getState();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getState();
  getList();
};


//查询功能
const state=ref('');
const getState=()=>{
  if(state.value=="")
  {
    getList();
  }
  else{
    getPapersByState(state.value,currentPage.value,pageSize.value).then(res=>{
      homeList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        homeList.value.push({
          id:item.id,
          name: item.name,
          score:item.score,
          questionNum:item.questionNum,
          paperLimittime:item.paperLimittime,
          state: item.status === 1 ? '进行中' : '已结束',
          userId:item.userId,
          classroomId:item.classroomId,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

//学生用户列表
const homeList=ref([]);
//查询所有数据
const getList=()=>{
  getPapersByPage(currentPage.value,pageSize.value).then(res=>{
    homeList.value=[];
    total.value=res.data.content.length;
    res.data.content.forEach(item=>{
      homeList.value.push({
        id:item.id,
        name: item.name,
        score:item.score,
        questionNum:item.questionNum,
        paperLimittime:item.paperLimittime,
        state: item.status === 1 ? '进行中' : '已结束',
        userId:item.userId,
        classroomId:item.classroomId,
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  })
}
getList();

//搜索角色编号的数据
let formLabelWidth = '140px'
// //新增表单
let insertFormVisible=ref(false)
const insertForm=reactive({
  id:'',
  score:'',
  questionNum:'',
  name:'',
  paperLimittime:'',
  state:'',
  userId:'',
  classroomId:'',
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = (formEl) => {
  createPaper(insertForm).then(res=>{
    if(res.code=='200'){
      ElMessage.success("添加成功!");
      insertFormVisible.value=false;
      getList();
    }else{
      ElMessage.error("添加失败!");
    }
  })
};

let ViewVisible=ref(false);

const ViewForm=ref({
  id:'',
  name:'',
  score:'',
  questionNum:'',
  paperLimittime:'',
  state:'',
  userId:'',
  classroomId:''
})
const questions=ref([]);

const handleView=(index,row,tableData)=>{
  ViewVisible.value=true;
  ViewForm.value.id=tableData[index].id;
  ViewForm.value.name=tableData[index].name;
  ViewForm.value.score=tableData[index].score;
  ViewForm.value.questionNum=tableData[index].questionNum;
  ViewForm.value.paperLimittime=tableData[index].score;
  ViewForm.value.state=tableData[index].state;
  ViewForm.value.userId=tableData[index].userId;
  ViewForm.value.classroomId=tableData[index].classroomId;

//  根据试卷id查找题目以及对应的选项
  getPaperById(ViewForm.value.id).then(res=>{
    questions.value=res.data.items;
    console.log(res.data);
  })
}

//编辑
let EditVisible=ref(false);
const EditForm=ref({
  id:'',
  score:'',
  questionNum:'',
  name:'',
  paperLimittime:'',
  state:'',
  userId:'',
  classroomId:'',
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.name=tableData[index].name;
  EditForm.value.score=tableData[index].score;
  EditForm.value.questionNum=tableData[index].questionNum;
  EditForm.value.paperLimittime=tableData[index].paperLimittime;
  EditForm.value.state=tableData[index].state;
  EditForm.value.userId=tableData[index].userId;
  EditForm.value.classroomId=tableData[index].classroomId;
}
const submitUpdate=()=>{
  updatePaper(EditForm.value.id,EditForm.value).then(res=>{
    ElMessage.success("更新成功！");
    EditVisible.value=false;
    return;
  }).catch(err=>{
    ElMessage.error("更新失败!");
  })
  getList();
}





const Deletevisible=ref(false);
//删除的用户编号
const deleetaccount=ref('');
// 删除对应数据
const handleDelete=(account)=> {
  Deletevisible.value = true;
  deleetaccount.value = account;
}
const deleteID=()=>{
  if(deleetaccount.value!=''){
    deletePaper(deleetaccount.value).then(res=>{
      getList();
      Deletevisible.value=false;
      ElMessage.success("删除成功!");
    }).catch(err=>{
      ElMessage.error("删除失败!");
      console.log(err);
    })
  }
}

</script>

<style scoped>
.submission{
  width:100%;
  display:flex;
  flex-direction: column;
}

.search button{
  /*width:40px;*/
  padding:7px;
  background: #686f9a;
  color:#FFFFFF;
  border:none;
  border-radius: 5px;
  margin-left:5px;
}
.input-with-select {
  width: 300px;
}

.input-box {
  display: flex;
  justify-content: space-between;
  margin-left:20px;
}

.table {
  margin-top: 20px;
  margin-left:20px;
}
#reset{
  background-color: darkseagreen;
  color:#ffffff;
}


/* 自定义表格样式 */
.el-table {
  border-collapse: collapse;
  border-spacing: 0;
  border: 2px solid #dfe6ec; /* 加粗外部边框 */
}

.el-table th {
  background-color: #f5f7fa; /* 表头背景颜色 */
  color: #303133; /* 表头文字颜色 */
  font-size: 20px; /* 增大表头字体 */
  font-weight: bold;
  padding: 12px 0; /* 调整内边距 */
}

.el-table td,
.el-table th.is-leaf {
  border-bottom: 2px solid #dfe6ec; /* 加粗行与行之间的边框 */
}

.el-table--striped .el-table__body tr.el-table__row--striped td {
  background-color: #f9fafc; /* 突出显示奇数行 */
}

/* 调整单元格内边距 */
.el-table td {
  padding: 10px 0;
}

/* 调整按钮样式 */
.el-button {
  margin-right: 8px; /* 按钮之间的间距 */
}

.demo-pagination-block{
  margin-top:30px;
}
</style>