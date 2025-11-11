<template>
  <div class="question">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <el-select v-model="isHot" placeholder="热门" style="width: 100px;font-size: 18px;">
        <el-option label="全部" value="" />
        <el-option label="热门" value="true" />
      </el-select>
      <el-button style="background-color: #78a1e8;color: white;margin-left: -1150px;font-size: 18px;" size="default" @click="getIsHot">查询</el-button>
      <div class="bnts">
        <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
      </div>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <!-- 表格展示查询结果 -->
      <el-table :data="questionList" stripe border style="width: 100%; margin-top: 10px;font-size: 18px;" v-if="questionList.length > 0" >
        <el-table-column type="selection" width="55" />
        <el-table-column fixed prop="id" label="编号" width="90" />
        <el-table-column prop="title" label="标题" width="430" />
        <el-table-column prop="usersId" label="发表人" width="150" />
        <el-table-column prop="isTop" label="置顶" width="90">
          <template #default="scope">
            {{ scope.row.isTop ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="isHot" label="热门" width="90" >
        <template #default="scope">
          {{ scope.row.isHot ? '是' : '否' }}
        </template>
        </el-table-column>
        <el-table-column prop="likeCount" label="喜爱人数" width="105" />
        <el-table-column prop="replyCount" label="回复人数" width="105" />
        <el-table-column fixed="right" label="操作" min-width="150">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
              <el-button style="background: #686f9a; color: #FFFFFF;font-size: 18px;" @click="handleView(scope.$index, scope.row,questionList)">查看</el-button>
              <el-button style="font-size: 18px;" type="primary" @click="handleUpdate(scope.$index,scope.row,questionList)">编辑</el-button>
              <el-button style="font-size: 18px;" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div v-else class="no-results" style="text-align: center; margin-top: 20px;">
        <p>暂无查询结果</p>
      </div>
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
    <el-dialog v-model="insertFormVisible" title="添加课程大纲信息" center cente width="700" draggable>
      <el-form :model="insertForm">
        <el-form-item label="编号" :label-width="formLabelWidth" prop="id">
          <el-input v-model="insertForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="标题" :label-width="formLabelWidth" prop="title">
          <el-input v-model="insertForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="内容" :label-width="formLabelWidth" prop="content">
          <el-input v-model="insertForm.content" autocomplete="off" />
        </el-form-item>
        <el-form-item label="发表人" :label-width="formLabelWidth" prop="usersId">
          <el-input v-model="insertForm.usersId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="置顶" :label-width="formLabelWidth" prop="isTop">
          <el-input v-model="insertForm.isTop" autocomplete="off" />
        </el-form-item>
        <el-form-item label="热门" :label-width="formLabelWidth" prop="isHot">
          <el-input v-model="insertForm.isHot" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">确定</el-button>
        </div>
      </template>

    </el-dialog>

    <!--    编辑表单弹框-->
    <el-dialog v-model="EditVisible" title="课程编辑表单"  center width="600" height="600px" draggable>
      <el-form :model="EditForm">
        <el-form-item label="编号" :label-width="formLabelWidth" prop="id">
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="标题" :label-width="formLabelWidth" prop="title">
          <el-input v-model="EditForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="内容" :label-width="formLabelWidth" prop="content">
          <el-input v-model="EditForm.content" autocomplete="off" />
        </el-form-item>
        <el-form-item label="发表人" :label-width="formLabelWidth" prop="usersId">
          <el-input v-model="EditForm.usersId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="置顶" :label-width="formLabelWidth" prop="isTop">
          <el-input v-model="EditForm.isTop" autocomplete="off" />
        </el-form-item>
        <el-form-item label="热门" :label-width="formLabelWidth" prop="isHot">
          <el-input v-model="EditForm.isHot" autocomplete="off" />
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
        <el-button size="small" type="primary" @click="deleteId">确定</el-button>
        <el-button size="small" type="warning" @click="Deletevisible= false">取消</el-button>
      </div>
    </el-dialog>

<!--    查看讨论具体内容-->
    <el-dialog v-model="ViewVisible" title="讨论详情"  center width="500" height="600px" draggable>
      <el-form :model="ViewForm">
        <el-form-item label="编号" :label-width="'70px'" prop="id" >
          <el-input v-model="ViewForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="标题" :label-width="'70px'" prop="title" class="custom-form-item">
          <el-input v-model="ViewForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="内容" :label-width="'70px'" prop="content" >
          <el-input type="textarea" :rows="4" v-model="ViewForm.content" autocomplete="off" style="width: 500px;"/>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup>
import QuillEditor from '@/components/QuillEditor.vue';// 引入 Quill 编辑器组件
import {computed, reactive, ref, watch} from "vue";
import {ElMessage} from "element-plus";
import {
  deteleQuestionList, getQuestion,
  getQuestionHotList,
  getQuestionList,
  postQuestion,
  updateQuestionList
} from "../../../api/admin/questions";

let formLabelWidth = '140px'
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getIsHot();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getIsHot();
  getList();
};

const total=ref("");

const questionList=ref([]);
//查询所有数据
const getList=()=>{
  getQuestionList(currentPage.value,pageSize.value).then(res=>{
   questionList.value=[];
    total.value=res.data.content.length;
    console.log(questionList.value);
    res.data.content.forEach(item=>{
      questionList.value.push({
        id:item.id,
        title:item.title,
        content:item.content,
        usersId:item.usersId,
        isTop:item.isTop,
        isHot:item.isHot,
        likeCount:item.likeCount,
        replyCount:item.replyCount,
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  })
}
getList();

//查询热门评论
const isHot = ref('');
const getIsHot=()=>{
  if(isHot.value=="")
  {
    getList();
  }
  else{
    getQuestionHotList(currentPage.value,pageSize.value).then(res=>{
      questionList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        questionList.value.push({
          id:item.id,
          title:item.title,
          content:item.content,
          usersId:item.usersId,
          isTop:item.isTop,
          isHot:item.isHot,
          likeCount:item.likeCount,
          replyCount:item.replyCount,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

let ViewVisible=ref(false);

const ViewForm=ref({
  id:'',
  title:'',
  content:'',
})

const handleView=(index,row,tableData)=>{
  ViewVisible.value=true;
  ViewForm.value.id=tableData[index].id;
  ViewForm.value.title=tableData[index].title;
  ViewForm.value.content=tableData[index].content;
}

//添加表单
let insertFormVisible=ref(false)

const insertForm=ref({
  id:'',
  title:'',
  content:'',
  usersId:'',
  isTop:'',
  isHot:'',
  likeCount:'',
  replyCount:'',
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = () => {
  postQuestion(insertForm).then(res=>{
    if(res.code=='200'){
      ElMessage.success("添加成功!");
      insertFormVisible.value=false;
    }else{
      ElMessage.error("添加失败!");
    }
  })
};

//编辑
let EditVisible=ref(false);

const EditForm=ref({
  id:'',
  title:'',
  content:'',
  usersId:'',
  isTop:'',
  isHot:'',
  likeCount:'',
  replyCount:'',
});

//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.title=tableData[index].title;
  EditForm.value.content=tableData[index].content;
  EditForm.value.usersId=tableData[index].usersId;
  EditForm.value.isTop=tableData[index].isTop;
  EditForm.value.isHot=tableData[index].isHot;
}
const submitUpdate=()=>{
  console.log(EditForm.value);
  updateQuestionList(EditForm.value.id,EditForm.value).then(res=>{
    ElMessage.success("更新成功！");
    EditVisible.value=false;
    getList();
    return;
  }).catch(err=>{
    console.log(err);
    ElMessage.error("更新失败!");
  })
}

//删除
const Deletevisible=ref(false);
// //删除的用户编号
const deleetaccount=ref('');
// 删除对应数据
const handleDelete=(id)=> {
  deleetaccount.value = id;
  Deletevisible.value = true;
};

const deleteId=()=>{
  if(deleetaccount.value!=''){
    deteleQuestionList(deleetaccount.value).then(res=>{
      console.log(res);
      ElMessage.success("删除成功!");
      getList();
      Deletevisible.value=false;
    }).catch(err=>{
      ElMessage.error("删除失败!");
      console.log(err);
    })
  }
}
deleteId();

</script>

<style scoped>
.question{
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


/* 样式部分保持不变 */
.course-detail-dialog {
  padding: 20px;
}

.course-content {
  text-align: center; /* 让所有子元素居中 */
}

.course-image {
  max-width: 500px;
  height: auto;
  border-radius: 8px;
  margin-bottom: 20px; /* 图片与标题之间的间距 */
}

.course-title {
  font-size: 24px;
  color: #303133;
  margin-bottom: 10px;
}

.course-description {
  font-size: 16px;
  color: #606266;
  line-height: 1.5;
  margin-bottom: 20px;
}

.course-details{
  display: flex;
  padding: 10px;
  background-color: #f5f7fa;
  border-radius: 4px;
  margin-top: 20px;
}
.course-details span{
  margin-right: 30px;
  display: flex;
  width: 120px; /* 给每个 strong 标签设置固定宽度，使内容整齐排列 */
}
.course-details strong {
  margin-right: 6px;
}

.dialog-footer {
  text-align: right;
}

/* 当屏幕宽度小于768px时，改变布局为堆叠 */
@media (max-width: 768px) {
  .course-image {
    width: 100%;
    margin-bottom: 20px;
  }

  .course-details {
    display: block;
    text-align: center;
  }

  .course-details strong {
    width: auto;
  }
}
</style>