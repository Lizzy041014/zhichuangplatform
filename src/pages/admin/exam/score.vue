<template>
  <div class="submission">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
        <el-input placeholder="请输入学生编号" style="width: 240px;font-size: 18px;" class="input-with-select" v-model="studentId"></el-input>
        <el-input placeholder="请输入试卷编号" style="width: 240px;font-size: 18px;" class="input-with-select" v-model="paperId"></el-input>
        <button style="font-size: 15px;" @click="getCheck">查询</button>
      </div>
    </div>

    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="homeList" stripe border  style="width: 100%;font-size: 18px;">
        <el-table-column type="selection" width="55"   />
        <el-table-column fixed  prop="id" label="序号"   width="250"/>
        <el-table-column prop="studentId" label="学生编号"  width="250" />
        <el-table-column prop="paperId" label="试卷编号"  width="250" />
        <el-table-column prop="score" label="分数"  width="250" />
        <el-table-column fixed="right" label="操作">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
              <el-button style="background: #686f9a; color: #FFFFFF;font-size: 18px;" @click="handleView(scope.$index, scope.row,itemList)">查看</el-button>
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

    <!--    编辑信息表单对话框-->
    <el-dialog v-model="EditVisible" title="编辑课堂信息"  center width="600" height="700px" draggable>
      <el-form :model="EditForm">
        <el-form-item label="序号" :label-width="'70px'" prop="id" >
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="学生编号" :label-width="'70px'" prop="studentId" class="custom-form-item">
          <el-input v-model="EditForm.studentId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="试卷编号" :label-width="'70px'" prop="paperId" class="custom-form-item">
          <el-input v-model="EditForm.paperId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="分数" :label-width="'70px'" prop="score" class="custom-form-item">
          <el-input v-model="EditForm.score" autocomplete="off" />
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


    <el-dialog v-model="ViewVisible" title="试卷详情" center width="80%" height="600px" draggable>
      <!-- 试卷信息展示 -->
      <div class="paper-info">
        <p><strong>编号：</strong>{{ ViewForm.id }}</p>
        <p><strong>标题：</strong>{{ ViewForm.name }}</p>
        <p><strong>分值：</strong>{{ ViewForm.score }}</p>
        <p><strong>题数：</strong>{{ ViewForm.questionNum }}</p>
        <p><strong>考试时长：</strong>{{ ViewForm.paperLimittime }}</p>
        <p><strong>发布课堂：</strong>{{ ViewForm.classroomId }}</p>
      </div>

      <!-- 题目及选项展示 -->
      <el-table :data="ViewForm.items" style="width: 100%">
        <el-table-column prop="id" label="题号" width="80"></el-table-column>
        <el-table-column prop="score" label="题号分值" width="80"></el-table-column>
        <el-table-column prop="type" label="题目类型" width="80"></el-table-column>
        <el-table-column prop="title" label="题目名称" width="250"></el-table-column>
        <el-table-column prop="answer" label="答案" width="80"></el-table-column>
        <!-- 假设每个题目有一个选项数组 -->
        <el-table-column label="选项">
          <template #default="scope">
            <div v-for="option in scope.row.options" :key="option.optionSort">
              <div style="display: flex;gap:10px;">
                <p><strong>选项{{ option.optionSort }}</strong></p>
                <p><strong>.{{ option.title }}</strong></p>
              </div>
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
  deleteScore,
  findScoresByPaperId,
  findScoresByStudentId,
  getAllScores, updateScoreById
} from "../../../api/admin/score";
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
  if(studentId.value!="")
  {
    getStudentId();
  }
  else if(paperId.value!="")
  {
    getPaperId();
  }
  else{
    getList();
  }
}

const studentId=ref('');
const getStudentId=()=>{
  if(studentId.value=="")
  {
    getList();
  }
  else{
    findScoresByStudentId(studentId.value,currentPage.value,pageSize.value).then(res=>{
      homeList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        homeList.value.push({
          id:item.id,
          studentId: item. studentId,
          paperId:item.paperId,
          score:item.score,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

//查询功能
const paperId=ref('');
const getPaperId=()=>{
  if(paperId.value=="")
  {
    getList();
  }
  else{
    findScoresByPaperId(paperId.value,currentPage.value,pageSize.value).then(res=>{
      homeList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        homeList.value.push({
          id:item.id,
          studentId: item. studentId,
         paperId:item.paperId,
         score:item.score,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}


const itemList=ref([]);

//学生用户列表
const homeList=ref([]);
//查询所有数据
const getList=()=> {
  // find();
  getAllScores(currentPage.value, pageSize.value).then(res => {
    homeList.value = [];
    total.value = res.data.content.length;
    res.data.content.forEach(item => {
      homeList.value.push({
        id: item.id,
        studentId: item.studentId,
        paperId: item.paperId,
        score: item.score,
      })
    })
  })
}
getList();

//搜索角色编号的数据
let formLabelWidth = '140px'

//编辑
let EditVisible=ref(false);
const EditForm=ref({
  id:'',
  score:'',
  studentId:'',
 paperId:'',
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.score=tableData[index].score;
  EditForm.value.studentId=tableData[index].studentId;
  EditForm.value.paperId=tableData[index].paperId;

}
const submitUpdate=()=>{
  updateScoreById(EditForm.value.id,EditForm.value.score).then(res=>{
    ElMessage.success("更新成功！");
    EditVisible.value=false;
    getList();
  }).catch(err=>{
    ElMessage.error("更新失败!");
  })

}


//查看详情
let ViewVisible=ref(false);

const ViewForm=ref({})
const handleView=(index,row,itemList)=>{
  //获取到试卷Id,获取试卷数据
  getPaperById(row.paperId).then(res=>{
    // console.log(res.data);
    ViewForm.value=res.data;
  })

  ViewVisible.value=true;
}
// scope.$index, scope.row,itemList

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
    deleteScore(deleetaccount.value).then(res=>{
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
  /*justify-content: space-between;*/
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

.paper-info{
  display: flex;
  gap:20px;
}
</style>