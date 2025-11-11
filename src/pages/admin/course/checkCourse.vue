<template>
<!--  审核课程信息-->
  <div class="checkCourse">
    <!-- 信息搜索框 -->
    <div class="input-box">
      <div class="search">
        <el-select v-model="checkStatus" placeholder="审核状态" style="width: 200px;font-size: 18px;margin-bottom: 10px;">
          <el-option label="全部" value="" />
          <el-option label="已审核" value=1 />
          <el-option label="未审核" value=0 />
          <el-option label="已驳回" value=2 />
        </el-select>
        <el-button style="font-size: 15px;margin-bottom: 10px;" type="primary" @click="getCheckStatus">查询</el-button>
      </div>
    </div>

    <!-- 课程信息展表 -->
    <div class="list">
      <el-table :data="courseList" style="width: 100%;font-size: 18px;">
        <el-table-column prop="id" label="课程编号" width="110" />
        <el-table-column prop="name" label="课程名称" width="210" />
        <el-table-column prop="categoryId" label="课程类别" width="160" />
        <el-table-column prop="description" label="课程介绍" width="580" />
        <el-table-column prop="checkStatus" label="审核状态" width="140">
          <template #default="scope">
            {{
              scope.row.checkStatus === 1 ? '已审核' :
                  scope.row.checkStatus === 2 ? '已驳回' :
                      '未审核'
            }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" style="margin-left: 100px;">
          <template #default="scope">
            <el-button
                :disabled="[1, 2].includes(scope.row.checkStatus)"
                size="small"
                :style="{
    'background-color': [1, 2].includes(scope.row.checkStatus) ? 'rgb(160 218 160)' : '#4CAF50',
    'color': 'white',
  }"
                @click="approve(scope.row.id)"
                style="font-size: 18px;"
            >
              通过
            </el-button>
            <el-button
                size="small"
                type="danger"
                :disabled="scope.row.checkStatus === 2"
                @click="reject(scope.row.id)"
                style="font-size: 18px;"
            >
              驳回
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
      />
    </div>
    <!-- 驳回对话框 -->
    <el-dialog title="驳回原因" v-model="dialogVisible" width="30%">
      <el-input v-model="rejectReason" placeholder="请输入驳回原因"></el-input>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitReject">确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {computed, reactive, ref, watch} from "vue";
import {ElMessage} from "element-plus";
import {getListByCourse,getBycheckStatus,updateCourse,updateByCheckStatus} from "../../../api/admin/course";
import {addUser} from "../../../api/admin/users";
//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getList();
};

const dialogVisible = ref(false);
const rejectReason = ref('');
let currentId = null; // 存储当前操作的课程ID

const getCategoryText=(categoryId)=> {
  const roleMap = {
    1: '程序设计语言',
    2: '计算机基础',
    3: '算法设计',
    4: '计算机系统',
    5: '大数据',
    6: '人工智能',
    7: '数据库',
    8: 'Web技术',
    9: '网络与安全',
    10: '软件工程',
    11: '电子信息',
    12: '云计算',
    13: '虚拟仿真',
    14: '物联网'
  };
  return roleMap[categoryId] || '未知课程类别';
}

const total=ref("");

const courseList=ref([]);
//查询所有数据
const getList=()=>{
  getListByCourse(currentPage.value,pageSize.value).then(res=>{
    courseList.value=[];
    total.value=res.data.length;
    console.log(courseList.value);
    res.data.forEach(item=>{
      courseList.value.push({
        id:item.id,
        name:item.name,
        categoryId:getCategoryText(item.categoryId),
        coursesId:item.coursesId,
        teacherId:item.teacherId,
        status:item.status,
        description:item.description,
        photo:item.photo,
        isHot:item.isHot,
        isSelf:item.isSelf,
        checkStatus:item.checkStatus,
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取信息列表失败!");
  })
}
getList();

//查询审核状态
const checkStatus = ref('');
const getCheckStatus=()=>{
  if(checkStatus.value=="")
  {
    getList();
  }
  else{
    getBycheckStatus(checkStatus.value,currentPage.value,pageSize.value).then(res=>{
      courseList.value=[];
      total.value=res.data.length;
      console.log(res.data);
      res.data.forEach(item=>{
        courseList.value.push({
          id:item.id,
          name:item.name,
          categoryId:getCategoryText(item.categoryId),
          coursesId:item.coursesId,
          teacherId:item.teacherId,
          status:item.status,
          description:item.description,
          photo:item.photo,
          isHot:item.isHot,
          isSelf:item.isSelf,
          checkStatus:item.checkStatus,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

// 审核通过
const approve = (id) => {
    updateByCheckStatus(id,1).then(res=>{
      if(res.code==200){
        ElMessage.success("审核成功!");
        getList();
      }else{
        ElMessage.error("审核失败!");
      }
    });
};

// 打开驳回对话框
const openRejectDialog = (id) => {
  currentId = id;
  dialogVisible.value = true;
};

// 驳回
const reject = (id) => {
  updateByCheckStatus(id, 2).then(res => {
    console.log(res);
    if (res.code === 200) {
      ElMessage.success("驳回成功!");
      dialogVisible.value = false;
      getList();
    } else {
      ElMessage.error("驳回失败!");
    }
  });
};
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
  margin-right: 15px;
  padding: 16px;
  width: 60px;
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