<template>
  <div class="courseoutline">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
        <el-input placeholder="请输入课程ID" style="width: 220px;font-size: 18px;" class="input-with-select" v-model="courseId">
          <template #append>
            <el-button style="background-color: #78a1e8;color: white;margin-right:-20px;font-size: 18px;"@click="getCourseId" width="20px">查询</el-button>
          </template>
        </el-input>
      <div class="bnts">
        <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
      </div>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <!-- 表格展示查询结果 -->
      <el-table :data="outlineList" stripe border style="width: 100%; margin-top: 20px;font-size: 18px;" v-if="outlineList.length > 0" >
        <el-table-column type="selection" width="55" />
        <el-table-column fixed prop="id" label="大纲编号" width="100" />
        <el-table-column prop="courseId" label="课程名称" width="190" />
        <el-table-column prop="pid" label="目录级别" width="100" />
        <el-table-column prop="sectionTitle" label="章节名称" width="250" />
        <el-table-column prop="sectionOrder" label="章节顺序" width="110" />
        <el-table-column prop="description" label="章节介绍" width="360" />
        <el-table-column fixed="right" label="操作" min-width="180">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
<!--              <el-button style="background: #686f9a; color: #FFFFFF;" @click="handleView(scope.$index, scope.row)">查看</el-button>-->
              <el-button style="font-size: 18px;" type="primary" @click="handleUpdate(scope.$index,scope.row,outlineList)">编辑</el-button>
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
      <el-form :model="insertForm" :rules="rules" ref="formRef">
        <el-form-item label="课程名称" :label-width="formLabelWidth" prop="roleId">
          <el-select v-model="insertForm.courseId" placeholder="请选择课程名称">
            <el-option label="Python程序设计" value="1" />
            <el-option label="C语言程序设计" value="1001" />
            <el-option label="Java Web开发实战" value="1003" />
            <el-option label="人工智能与机器学习" value="1004" />
            <el-option label="移动应用开发员" value="1005" />
            <el-option label="计算机图形学基础" value="2001" />
            <el-option label="多媒体应用技术" value="2002" />
            <el-option label="大学计算机基础" value="2003" />
            <el-option label="Python算法" value="3001" />
          </el-select>
        </el-form-item>
        <el-form-item label="大纲编号" :label-width="formLabelWidth" prop="account">
          <el-input v-model="insertForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="目录级别" :label-width="formLabelWidth" prop="name">
          <el-input v-model="insertForm.pid" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节名称" :label-width="formLabelWidth" prop="gender">
          <el-input v-model="insertForm.sectionTitle" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节顺序" :label-width="formLabelWidth" prop="phone">
          <el-input v-model="insertForm.sectionOrder" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节介绍" :label-width="formLabelWidth" prop="description">
          <el-input v-model="insertForm.description" type="textarea" autocomplete="off" />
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
        <el-form-item label="大纲编号" :label-width="formLabelWidth">
          <el-input v-model="EditForm.id" autocomplete="off" />
        </el-form-item>
        <el-form-item label="课程名称" :label-width="formLabelWidth">
          <el-input v-model="EditForm.courseId" autocomplete="off" />
        </el-form-item>
        <el-form-item label="目录级别" :label-width="formLabelWidth">
          <el-input v-model="EditForm.pid" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节名称" :label-width="formLabelWidth">
          <el-input v-model="EditForm.sectionTitle" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节顺序" :label-width="formLabelWidth">
          <el-input v-model="EditForm.sectionOrder" autocomplete="off" />
        </el-form-item>
        <el-form-item label="章节介绍" :label-width="formLabelWidth">
          <el-input v-model="EditForm.description" autocomplete="off" />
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
  </div>
</template>

<script setup>
import QuillEditor from '@/components/QuillEditor.vue';// 引入 Quill 编辑器组件
import {computed, reactive, ref, watch} from "vue";
import {ElMessage} from "element-plus";
import {
  createCourseOutline,
  deleteCourseOutline,
  getAllCourseOutlines,
  getByCourseIdFind,
  getCourseOutlinesByCourseId,
  updateCourseOutline
} from "../../../api/admin/courseOutline";
import {getByCourseId} from "../../../api/admin/course";
import {addUser, deleteUser, updateUser} from "../../../api/admin/users";


let formLabelWidth = '140px'
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getCourseId();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getCourseId();
  getAllOutlines();
};

const courseName=ref('');
const total=ref('');
const outlineList=ref([]);

//课程类别名称转换
const getCourseName = async (id) => {
  try {
    const res = await getByCourseId(id);
    courseName.value = res.data[0].name;
  } catch (err) {
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  }
};
// 查询所有数据
const getAllOutlines = async () => {
  try {
    const res = await getAllCourseOutlines(currentPage.value - 1, pageSize.value);
    outlineList.value = [];
    total.value = res.data.totalElements;
    // 等待所有的课程名称都被获取
    const promises = res.data.content.map(async item => {
      await getCourseName(item.courseId);
      return {
        id: item.id,
        courseId: courseName.value,
        pid: item.pid,
        sectionTitle: item.sectionTitle,
        sectionOrder: item.sectionOrder,
        description: item.description,
      };
    });

    // 使用 Promise.all 等待所有的 promise 完成
    outlineList.value = await Promise.all(promises);
  } catch (err) {
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  }
};
getAllOutlines();

const courseId=ref('');

// 根据课程ID查询数据
const getCourseId = async () => {
  if (courseId.value === "") {
    await getAllOutlines();
  } else {
    try {
      const res = await getByCourseIdFind(courseId.value);
      // console.log(res.data);
      if (!res.data) return; // 如果没有数据则直接返回
      outlineList.value = [];
      total.value = res.data.totalElements;
      const promises = res.data.map(async item => {
        await getCourseName(item.courseId);
        console.log(courseName.value);
        return {
          id: item.id,
          courseId: courseName.value,
          pid: item.pid,
          sectionTitle: item.sectionTitle,
          sectionOrder: item.sectionOrder,
          description: item.description,
        };
      });

      outlineList.value = await Promise.all(promises);
    } catch (err) {
      console.log(err);
      ElMessage.error("获取信息列表失败!");
    }
  }
};

//添加表单
let insertFormVisible=ref(false)

const insertForm=reactive({
  id:'3',
  pid:'',
  courseId:'',
  sectionTitle:'',
  sectionOrder:'',
  description:'',
})

// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = () => {
      createCourseOutline(insertForm).then(res=>{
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
  id:"",
  courseId:"",
  pid:'',
  sectionTitle:'',
  sectionOrder:'',
  description:'',
});

//  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.courseId=tableData[index].courseId;
  EditForm.value.pid=tableData[index].pid;
  EditForm.value.sectionTitle=tableData[index].sectionTitle;
  EditForm.value.sectionOrder=tableData[index].sectionOrder;
  EditForm.value.description=tableData[index].description;
}
const submitUpdate=()=>{
  console.log(EditForm.value);
    updateCourseOutline(EditForm.value.id,EditForm.value).then(res=>{
      ElMessage.success("更新成功！");
      EditVisible.value=false;
      getAllOutlines();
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
    deleteCourseOutline(deleetaccount.value).then(res=>{
      console.log(res);
      ElMessage.success("删除成功!");
      getAllOutlines();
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
.student{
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