<template>
  <FilePreview v-if="isPreviewVisible" :files="files" @close="hidePreview" style="z-index: 100000" />
  <div class="studyResource">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
        <el-input placeholder="请输入章节编号" style="width: 240px;font-size: 18px;" class="input-with-select" v-model="outlineId"></el-input>
        <el-select v-model="type" placeholder="资源类型" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="doc" value=doc />
          <el-option label="ppt" value=ppt />
          <el-option label="video" value=video />
          <el-option label="pdf" value=pdf />
          <el-option label="other" value="" />
        </el-select>
        <button @click="getCheck" style="font-size: 14px;">查询</button>
      </div>
      <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="resourceList" stripe border  style="width: 100%;font-size: 18px; ">
        <el-table-column type="selection" width="55" />
        <el-table-column fixed  prop="id" label="资源编号"  width="100"/>
        <el-table-column prop="outlineId" label="章节名称" width="220"/>
        <el-table-column prop="type" label="资源类型" width="100"/>
        <el-table-column prop="title" label="标题" type="password" width="200"/>
        <el-table-column prop="url" label="来源" width="320"/>
        <el-table-column prop="description" label="描述" width="120"/>
        <el-table-column fixed="right" label="操作" min-width="150">
          <template   #default="scope">
            <div style="display: flex">
              <el-button style="font-size: 18px;"type="primary" @click="showPreview(scope.row)">查看</el-button>
              <el-button style="font-size: 18px;"type="primary" @click="handleUpdate(scope.$index,scope.row,resourceList)">编辑</el-button>
              <el-button style="font-size: 18px;"type="danger"  @click="handleDelete(scope.row.id)" >删除</el-button>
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
    <el-dialog v-model="insertFormVisible" title="添加资源信息" center cente width="700" draggable>
      <el-form :model="insertForm" >
        <el-form-item label="资源类型" :label-width="formLabelWidth" prop="roleId">
          <el-select v-model="insertForm.type" placeholder="请选择类型">
            <el-option label="ppt" value="ppt" />
            <el-option label="doc" value="doc" />
            <el-option label="video" value="video" />
            <el-option label="pdf" value="pdf" />
            <el-option label="other" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="章节名称" :label-width="formLabelWidth" prop="outlineId">
          <el-input v-model="insertForm.outlineId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="标题" :label-width="formLabelWidth" prop="title">
          <el-input v-model="insertForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="来源" :label-width="formLabelWidth" prop="url">
          <el-upload
              ref="upload"
              class="upload-demo"
              action="http://localhost:9999/upload/uploadResource"
              :limit="1"
              :on-exceed="handleExceed"
              :auto-upload="false"
          >
            <template #trigger>
              <el-button type="primary">选择文件</el-button>
            </template>
            <el-button class="ml-3" type="success" @click="submitUpload">
              上传文件
            </el-button>
            <template #tip>
              <div class="el-upload__tip text-red">
                限制只有一个文件，而且会覆盖旧文件
              </div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="描述" :label-width="formLabelWidth" prop="description">
          <el-input v-model="insertForm.description" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">确定</el-button>
          <el-button @click="resetForm(formRef)">重置</el-button>
        </div>
      </template>

    </el-dialog>

    <!--    编辑信息表单对话框-->
    <el-dialog v-model="EditVisible" title="添加资源信息" center cente width="600" draggable>
      <el-form :model="EditForm" >
        <el-form-item label="资源类型" :label-width="formLabelWidth" prop="roleId">
          <el-select v-model="EditForm.type" placeholder="请选择类型">
            <el-option label="ppt" value="ppt" />
            <el-option label="doc" value="doc" />
            <el-option label="video" value="video" />
            <el-option label="pdf" value="pdf" />
            <el-option label="other" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="章节名称" :label-width="formLabelWidth" prop="outlineId">
          <el-input v-model="EditForm.outlineId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="标题" :label-width="formLabelWidth" prop="title">
          <el-input v-model="EditForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="来源" :label-width="formLabelWidth" prop="url">
          <el-upload
              ref="upload"
              class="upload-demo"
              action="http://localhost:9999/upload/uploadResource"
              :limit="1"
              :on-exceed="handleExceed"
              :auto-upload="false"
          >
            <template #trigger>
              <el-button type="primary">选择文件</el-button>
            </template>
            <el-button class="ml-3" type="success" @click="submitUpload">
              上传文件
            </el-button>
            <template #tip>
              <div class="el-upload__tip text-red">
             选择了一个文件，新文件会自动替换掉旧文件
              </div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="描述" :label-width="formLabelWidth" prop="description">
          <el-input v-model="EditForm.description" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitUpdate">确定</el-button>
          <el-button @click="resetForm">重置</el-button>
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
import FilePreview from '@/components/FilePreview.vue';
import {reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {
  createResource,
  deleteResource,
  updateResource,
  listResourcesByType,
  listAllResources, listResourcesByOutlineId
} from "../../../api/admin/resource";
const files = [
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E5%85%A8%E6%A0%88%E7%BB%84%E6%8B%9B%E6%96%B0%E5%95%A6.pptx',
    type: 'pptx' },
  {url:'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type:'doc'
  },
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type: 'doc' },
];
// 定义响应式数据
const isPreviewVisible = ref(false);


// 显示预览的方法
const showPreview = (index) => {
  isPreviewVisible.value = true;
};

// 隐藏预览的方法
const hidePreview = () => {
  isPreviewVisible.value = false;
};



//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
const total = ref('');
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getType();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getType();
  getList();
};

//两个条件查询
const getCheck =()=>{
  if(outlineId.value!="")
  {
    getOutlineId();
  }
  else if(type.value!="")
  {
    getType();
  }
  else{
    getList();
  }
}

//查询功能
const type=ref('');
const getType=()=>{
  if(type.value=="")
  {
    getList();
  }
  else{
    listResourcesByType(type.value,currentPage.value,pageSize.value).then(res=>{
      resourceList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        resourceList.value.push({
          id:item.id,
          outlineId:getOutlineText(item.outlineId),
          type:item.type,
          title:item.title,
          url:item.url,
          description:item.description,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

const outlineId=ref('');
const getOutlineText=(outlineId)=> {
  const roleMap = {
    1: '第一章Python语言概述',
    2: '第二章基础语法知识',
    4: '第三章程序控制结构',
    5: '第四章序列',
    6: '第五章字符串',
    7: '第六章函数',
    8: '第七章面向对象程序设计',
    9: '第八章模块',
    10: '第九章异常处理',
    11: '第十章基于文化的持久化',
  };
  return roleMap[outlineId] || '未知课程类别';
}

//查询章节的所有资源
const getOutlineId=()=>{
  if(outlineId.value=="")
  {
    getList();
  }
  else{
    listResourcesByOutlineId(outlineId.value,currentPage.value,pageSize.value).then(res=>{
      resourceList.value=[];
      total.value=res.data.content.length;
      res.data.content.forEach(item=>{
        resourceList.value.push({
          id:item.id,
          outlineId:getOutlineText(item.outlineId),
          type:item.type,
          title:item.title,
          url:item.url,
          description:item.description,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

const getOutlineText1=(courseName)=> {
  const roleMap = {
  '第一章Python语言概述':  1,
  '第二章基础语法知识':  2,
  '第三章程序控制结构':  4,
  '第四章序列':  5,
  '第五章字符串':  6,
  '第六章函数':  7,
  '第七章面向对象程序设计':  8,
  '第八章模块':  9,
   '第九章异常处理':  10,
   '第十章基于文化的持久化':  11,
  };
  return roleMap[courseName] || '未知课程类别';
}

//学生用户列表
const resourceList=ref([]);
//查询所有数据
const getList=()=>{
  listAllResources(currentPage.value,pageSize.value).then(res=>{
    console.log(res.data.content);
    resourceList.value=[];
    total.value=res.data.content.length;
    res.data.content.forEach(item=>{
      resourceList.value.push({
        id:item.id,
        outlineId:getOutlineText(item.outlineId),
        type:item.type,
        title:item.title,
        url:item.url,
        description:item.description,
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
  outlineId:'',
  type:'',
  title:'',
  url:'',
  description:'',
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = (formEl) => {
      createResource(insertForm).then(res=>{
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

//编辑
let EditVisible=ref(false);
const EditForm=ref({
  id:'',
  outlineId:'',
  type:'',
  title:'',
  url:'',
  description:'',
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.outlineId=getOutlineText1(tableData[index].outlineId);
  EditForm.value.type=tableData[index].type;
  EditForm.value.title=tableData[index].title;
  EditForm.value.url=tableData[index].url;
  EditForm.value.description=tableData[index].description;
}
const submitUpdate=()=>{
  if(!EditForm.value.type||!EditForm.value.title||!EditForm.value.outlineId){
    ElMessage.warning("密码不能为空！");
    return;
  }else{
    updateResource(EditForm.value.id,EditForm.value).then(res=>{
      getList();
      ElMessage.success("更新成功！");
      EditVisible.value=false;
      return;
    }).catch(err=>{
      console.log(err);
      ElMessage.error("更新失败!");
    })
  }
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
    deleteResource(deleetaccount.value).then(res=>{
      getList();
      Deletevisible.value=false;
      ElMessage.success("删除成功!");
    }).catch(err=>{
      ElMessage.error("删除失败!");
      console.log(err);
    })
  }
}

// 创建一个引用，用来保存上传实例
const upload = ref(null);

function handleExceed(files) {
  if (upload.value) {
    console.log(upload.value);
    upload.value.clearFiles();
    const file = files[0];
    upload.value.handleStart(file);
  }
}

function submitUpload() {
  if (upload.value) {
    upload.value.submit();
  }
}
</script>

<style scoped>
.studyResource{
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