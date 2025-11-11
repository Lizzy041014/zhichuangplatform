<template>
  <div class="submission">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
        <el-select v-model="status" placeholder="状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="进行中" value=1 />
          <el-option label="已结束" value=0 />
        </el-select>
        <button style="font-size: 15px;"@click="getStatus">查询</button>
      </div>
      <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="homeList" stripe border  style="width: 100%;font-size: 18px; ">
        <el-table-column type="selection" width="55" />
        <el-table-column fixed  prop="id" label="序号"  width="90"/>
        <el-table-column prop="courseId" label="课堂编号" width="120"/>
        <el-table-column prop="teacherId" label="授课教师" width="140"/>
        <el-table-column prop="name" label="课堂名称" width="230"/>
        <el-table-column prop="description" label="介绍"  width="300"/>
        <el-table-column prop="status" label="状态" width="120"/>
        <el-table-column prop="invitationCode" label="课堂邀请码" width="130"/>
        <el-table-column fixed="right" label="操作" min-width="150">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
              <el-button style="font-size: 18px;"type="primary" @click="handleUpdate(scope.$index,scope.row,homeList)">编辑</el-button>
              <el-button style="font-size: 18px;"type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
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
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="insertForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课程" :label-width="'70px'" prop="courseId" class="custom-form-item">
          <el-input v-model="insertForm.courseId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="授课教师" :label-width="'70px'" prop="teacherId" class="custom-form-item">
          <el-input v-model="insertForm.teacherId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂名称" :label-width="'70px'" prop="name" class="custom-form-item">
          <el-input v-model="insertForm.name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂介绍" :label-width="'70px'" prop="description" >
          <el-input type="textarea" :rows="4" v-model="insertForm.description" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
        <el-form-item label="状态" :label-width="'70px'" prop="status" class="custom-form-item">
          <el-input v-model="insertForm.status" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂邀请码" :label-width="'70px'" prop="invitationCode" class="custom-form-item">
          <el-input v-model="insertForm.invitationCode" autocomplete="off" />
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
        <el-form-item label="课堂名称" :label-width="'70px'" prop="name" class="custom-form-item">
          <el-input v-model="EditForm.name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂介绍" :label-width="'70px'" prop="description" >
          <el-input type="textarea" :rows="4" v-model="EditForm.description" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
        <el-form-item label="状态" :label-width="'70px'" prop="status" class="custom-form-item">
          <el-input v-model="EditForm.status" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课堂邀请码" :label-width="'70px'" prop="invitationCode" class="custom-form-item">
          <el-input v-model="EditForm.invitationCode" autocomplete="off" />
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
import {
  createClassroom,
  deleteClassroom,
  getAllClassroomsByPage,
  getClassroomsByStatus,
  updateClassroom
} from "../../../api/admin/classroom";
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
const total = ref('');
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getStatus();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getStatus();
  getList();
};


//查询功能
const status=ref('');
const getStatus=()=>{
  if(status.value=="")
  {
    getList();
  }
  else{
    getClassroomsByStatus(status.value,currentPage.value,pageSize.value).then(res=>{
      homeList.value=[];
      total.value=res.total;

      res.classrooms.forEach(item=>{
        homeList.value.push({
          id:item.id,
          courseId: item.courseId,
          teacherId:item.username ? item.username : null,
          name:item.name,
          description:item.description,
          status: item.status === 1 ? '进行中' : '已结束',
          invitationCode:item.invitationCode,
        })
      })
      // console.log()
    }).catch(err=>{
      console.log(err);
    })
  }
}

//学生用户列表
const homeList=ref([]);
//查询所有数据
const getList=()=>{
  getAllClassroomsByPage(currentPage.value,pageSize.value).then(res=>{
    homeList.value=[];
    total.value=res.total;
    console.log(res);
    res.classrooms.forEach(item=>{
      homeList.value.push({
        id:item.id,
        courseId: item.courseId,
        teacherId:item.username ? item.username : null,
        name:item.name,
        description:item.description,
        status: item.status === 1 ? '进行中' : '已结束',
        invitationCode:item.invitationCode,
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
  courseId:'',
  teacherId:'',
  name:'',
  description:'',
  status:'',
  invitationCode:'',
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = (formEl) => {
  createClassroom(insertForm).then(res=>{
    if(res.code=='200'){
      ElMessage.success("添加成功!");
      insertFormVisible.value=false;
      getList();
    }else{
      ElMessage.error("添加失败!");
    }
  })
};

//编辑
let EditVisible=ref(false);
const EditForm=ref({
  id:'',
  courseId:'',
  teacherId:'',
  name:'',
  description:'',
  status:'',
  invitationCode:'',
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.courseId=tableData[index].courseId;
  EditForm.value.teacherId=tableData[index].teacherId;
  EditForm.value.description=tableData[index].description;
  EditForm.value.status=tableData[index].status;
  EditForm.value.name=tableData[index].name;
  EditForm.value.invitationCode=tableData[index].invitationCode;
}
const submitUpdate=()=>{
  updateClassroom(EditForm.value.id,EditForm.value).then(res=>{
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
    deleteClassroom(deleetaccount.value).then(res=>{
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