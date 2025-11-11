<template>
  <div class="submission">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
        <el-select v-model="submitStatus" placeholder="提交状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="已提交" value=1 />
          <el-option label="未提交" value=0 />
        </el-select>
        <el-select v-model="gradeStatus" placeholder="分数状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="已评分" value=1 />
          <el-option label="未评分" value=0 />
        </el-select>
        <button style="font-size: 15px;" @click="getCheck">查询</button>
      </div>
      <el-button style="background-color: #78a1e8;color: white;font-size: 18px;" size="default" @click="insertFormVisible=true">添加</el-button>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="homeList" stripe border  style="width: 100%;font-size: 18px;">
        <el-table-column type="selection" width="55" />
        <el-table-column fixed  prop="id" label="序号"  width="90"/>
        <el-table-column prop="homeworkId" label="作业编号" width="100"/>
        <el-table-column prop="userId" label="提交人" width="120"/>
        <el-table-column prop="content" label="内容" width="360"/>
<!--        <el-table-column prop="FileUrl" label="附件"  width="80"/>-->
        <el-table-column prop="score" label="课堂编号" width="120"/>
        <el-table-column prop="teacherFeedback" label="教师反馈" width="140"/>
        <el-table-column prop="submitStatus" label="提交状态" width="100"/>
        <el-table-column prop="gradeStatus" label="评分状态" width="100"/>
        <el-table-column fixed="right" label="操作" min-width="280">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
<!--              <el-button style="background: #686f9a; color: #FFFFFF;font-size: 18px;" @click="handleView(scope.$index, scope.row,homeList)">查看</el-button>-->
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
    <el-dialog v-model="insertFormVisible" title="添加提交作业信息"  center width="600"  draggable>
      <el-form :model="insertForm">
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="insertForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="题目" :label-width="'70px'" prop="homeworkId" class="custom-form-item">
          <el-input v-model="insertForm.homeworkId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="提交人" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="insertForm.userId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="内容" :label-width="'70px'" prop="content" >
          <el-input type="textarea" :rows="4" v-model="insertForm.content" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
        <el-form-item label="附件" :label-width="'70px'" prop="FileUrl" class="custom-form-item">
          <el-input v-model="insertForm.FileUrl" autocomplete="off" />
        </el-form-item>
        <el-form-item label="分数" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="insertForm.score" autocomplete="off" />
        </el-form-item>
        <el-form-item label="教师反馈" :label-width="'70px'" prop="teacherFeedback" class="custom-form-item">
          <el-input v-model="insertForm.teacherFeedback" autocomplete="off" />
        </el-form-item>
        <el-form-item label="提交状态" :label-width="'70px'" prop="submitStatus" class="custom-form-item">
          <el-input v-model="insertForm.submitStatus" autocomplete="off" />
        </el-form-item>
        <el-form-item label="评分状态" :label-width="'70px'" prop="gradeStatus" class="custom-form-item">
          <el-input v-model="insertForm.gradeStatus" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <!--    编辑信息表单对话框-->
    <el-dialog v-model="EditVisible" title="编辑提交作业信息"  center width="600" height="700px" draggable>
      <el-form :model="EditForm">
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="题目" :label-width="'70px'" prop="homeworkId" class="custom-form-item">
          <el-input v-model="EditForm.homeworkId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="提交人" :label-width="'70px'" prop="userId" class="custom-form-item">
          <el-input v-model="EditForm.userId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="内容" :label-width="'70px'" prop="content" >
          <el-input type="textarea" :rows="4" v-model="EditForm.content" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
        <el-form-item label="附件" :label-width="'70px'" prop="FileUrl" class="custom-form-item">
          <el-input v-model="EditForm.FileUrl" autocomplete="off" />
        </el-form-item>
        <el-form-item label="分数" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="EditForm.score" autocomplete="off" />
        </el-form-item>
        <el-form-item label="教师反馈" :label-width="'70px'" prop="teacherFeedback" class="custom-form-item">
          <el-input v-model="EditForm.teacherFeedback" autocomplete="off" />
        </el-form-item>
        <el-form-item label="提交状态" :label-width="'70px'" prop="submitStatus" class="custom-form-item">
          <el-input v-model="EditForm.submitStatus" autocomplete="off" />
        </el-form-item>
        <el-form-item label="评分状态" :label-width="'70px'" prop="gradeStatus" class="custom-form-item">
          <el-input v-model="EditForm.gradeStatus" autocomplete="off" />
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
    <el-dialog v-model="ViewVisible" title="提交作业详情"  center width="500" height="600px" draggable>
      <el-form :model="ViewForm">
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="ViewForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="homeworkId" :label-width="'70px'" prop="homeworkId" class="custom-form-item">
          <el-input v-model="ViewForm.homeworkId" autocomplete="off" />
        </el-form-item>
      </el-form>
    </el-dialog>

  </div>
</template>

<script setup>
import {reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {
  addSubmission, deleteSubmission,
  getAllSubmissionsByPage,
  getSubmissionsByGradeStatusPage, getSubmissionsBySubmitStatusPage,
  updateGradeStatus, updateSubmitStatus
} from "../../../api/admin/submission";
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
const total = ref('');
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getCheck();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getCheck();
  getList();
};

//两个条件查询
const getCheck =()=>{
  if(submitStatus.value!="")
  {
    getSubmitStatus();
  }
  else if(gradeStatus.value!="")
  {
    getGradeStatus();
  }
  else{
    getList();
  }
}

//查询功能
const submitStatus=ref('');
const getSubmitStatus=()=>{
  if(submitStatus.value=="")
  {
    getList();
  }
  else{
    getSubmissionsBySubmitStatusPage(submitStatus.value,currentPage.value-1,pageSize.value).then(res=>{
      console.log(submitStatus.value);

      console.log(res);
      homeList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        console.log(item);
        homeList.value.push({
          id:item.id,
          homeworkId: item.homework ? item.homework.title : null,
          userId:item.user ? item.user.name : null,
          content:item.content,
          FileUrl:item.FileUrl,
          score:item.score,
          teacherFeedback:item.teacherFeedback,
          submitStatus: item.submitStatus === 1 ? '已提交' : '未提交',
          gradeStatus: item.gradeStatus === 1 ? '已评分' : '未评分',
        })
      })
      // console.log()
    }).catch(err=>{
      console.log(err);
    })
  }
}

const gradeStatus=ref('');
const getGradeStatus=()=>{
  if(gradeStatus.value=="")
  {
    getList();
  }
  else{
    getSubmissionsByGradeStatusPage(gradeStatus.value,currentPage.value-1,pageSize.value).then(res=>{
      homeList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        homeList.value.push({
          id:item.id,
          homeworkId: item.homework ? item.homework.title : null,
          userId:item.user ? item.user.name : null,
          content:item.content,
          FileUrl:item.FileUrl,
          score:item.score,
          teacherFeedback:item.teacherFeedback,
          submitStatus: item.submitStatus === 1 ? '已提交' : '未提交',
          gradeStatus: item.gradeStatus === 1 ? '已评分' : '未评分',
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
  getAllSubmissionsByPage(currentPage.value-1,pageSize.value).then(res=>{
    homeList.value=[];
    console.log(res);
    total.value=res.data.content.length;
    res.data.content.forEach(item=>{
      homeList.value.push({
        id:item.id,
        homeworkId: item.homeworkId,
        userId:item.userId ,
        content: item.content,
        FileUrl:item.FileUrl,
        score:item.score,
        teacherFeedback:item.teacherFeedback,
        submitStatus: item.submitStatus === 1 ? '已提交' : '未提交',
        gradeStatus: item.gradeStatus === 1 ? '已评分' : '未评分',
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
  homeworkId:'',
  userId:'',
  content:'',
  FileUrl:'',
  score:'',
  teacherFeedback:'',
  submitStatus:0,
  gradeStatus:0,
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = (formEl) => {
  addSubmission(insertForm).then(res=>{
    if(res.code=='200'){
      ElMessage.success("添加成功!");
      insertFormVisible.value=false;
      getList();
    }else{
      ElMessage.error("添加失败!");
    }
  })
};

// 重置表单的方法
const resetForm = (formEl) => {
  if (!formEl) return;
  formEl.resetFields();
};

let ViewVisible=ref(false);

const ViewForm=ref({
  id:'',
  homeworkId:'',
  userId:'',
  content:'',
  FileUrl:'',
  score:'',
  teacherFeedback:'',
  submitStatus:0,
  gradeStatus:0,
})

const handleView=(index,row,tableData)=>{
  ViewVisible.value=true;
  ViewForm.value.id=tableData[index].id;
  ViewForm.value.homeworkId=tableData[index].homeworkId;
  ViewForm.value.userId=tableData[index].userId;
  ViewForm.value.content=tableData[index].content;
  ViewForm.value.FileUrl=tableData[index].FileUrl;
  ViewForm.value.score=tableData[index].score;
  ViewForm.value.teacherFeedback=tableData[index].teacherFeedback;
  ViewForm.value.submitStatus=tableData[index].submitStatus;
  ViewForm.value.gradeStatus=tableData[index].gradeStatus;
}

//编辑
let EditVisible=ref(false);
const EditForm=ref({
  id:'',
  homeworkId:'',
  userId:'',
  content:'',
  FileUrl:'',
  score:'',
  teacherFeedback:'',
  submitStatus:0,
  gradeStatus:0,
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.homeworkId=tableData[index].homeworkId;
  EditForm.value.userId=tableData[index].userId;
  EditForm.value.content=tableData[index].content;
  EditForm.value.FileUrl=tableData[index].FileUrl;
  EditForm.value.score=tableData[index].score;
  EditForm.value.teacherFeedback=tableData[index].teacherFeedback;
  EditForm.value.submitStatus=tableData[index].submitStatus;
  EditForm.value.gradeStatus=tableData[index].gradeStatus;
}
const submitUpdate=()=>{
  updateGradeStatus(EditForm.value.id,EditForm.value.gradeStatus).then(res=>{
  })
  updateSubmitStatus(EditForm.value.id,EditForm.value.submitStatus).then(res=>{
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
    deleteSubmission(deleetaccount.value).then(res=>{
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