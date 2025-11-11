<template>
  <div class="courselist">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <div class="search">
            <el-select v-model="isHot" placeholder="热门" style="width: 100px;font-size: 18px;">
              <el-option label="全部" value="" />
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
        <el-select v-model="categoryId" placeholder="请选择课程类别" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value="" />
          <el-option label="程序设计语言" value="1" />
          <el-option label="计算机基础" value="2" />
          <el-option label="算法设计" value="3" />
          <el-option label="计算机系统" value="4" />
          <el-option label="大数据" value="5" />
          <el-option label="人工智能" value="6" />
          <el-option label="数据库" value="7" />
          <el-option label="Web技术" value="8" />
          <el-option label="网络与安全" value="9" />
          <el-option label="软件工程" value="10" />
          <el-option label="电子信息" value="11" />
          <el-option label="云计算" value="12" />
          <el-option label="虚拟仿真" value="13" />
          <el-option label="物联网" value="14" />
        </el-select>
        <el-select v-model="status" placeholder="请选择状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部" value=""/>
          <el-option label="进行中" value="进行中"/>
          <el-option label="已结束" value="已结束"/>
        </el-select>
        <el-select v-model="checkStatus" placeholder="请选择审核状态" style="width: 200px;font-size: 18px;">
          <el-option label="全部"  value=""/>
          <el-option label="未审核" value="0"/>
          <el-option label="已审核" value="1"/>
        </el-select>
<!--        <template #append>-->
          <el-button style="background-color: #78a1e8;color: white;margin-right:-20px;font-size: 15px;"@click="getCheck" width="20px">
            查询
          </el-button>
<!--        </template>-->
      </div>
      <div class="bnts">
        <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
<!--        <el-button style="background-color: #c77171;color: white" size="default" @click="insertFormVisible=true">批量删除</el-button>-->
      </div>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <!-- 表格展示查询结果 -->
      <el-table :data="courseList" stripe border style="width: 100%; margin-top: 20px;font-size: 18px;" v-if="courseList.length > 0" >
        <el-table-column type="selection" width="55" />
        <el-table-column fixed prop="id" label="编号" width="90" />
        <el-table-column prop="name" label="课程名称" width="180" />
        <el-table-column prop="categoryId" label="课程类别" width="140" />
        <el-table-column prop="description" label="描述" width="420">
          <template #default="scope">
            {{ stripHtmlTags(scope.row.description) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">{{ scope.row.status }}</template>
        </el-table-column>
        <el-table-column prop="photo" label="课程图片" width="200">
          <template #default="scope">
            <img :src="scope.row.photo" alt="课程封面" style="width: 80%; height: auto;" />
          </template>
        </el-table-column>
        <el-table-column prop="isHot" label="热门课程" width="120">
          <template #default="scope">
            {{ scope.row.isHot ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="isSelf" label="推荐自学" width="120">
          <template #default="scope">
            {{ scope.row.isSelf ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="checkStatus" label="审核状态" width="120">
          <template #default="scope">
            {{ scope.row.checkStatus === 1 ? '已审核' : '未审核' }}
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" min-width="280">
          <template #default="scope">
            <div style="display: flex; gap: 8px;">
              <el-button style="background: #686f9a; color: #FFFFFF;font-size: 18px;" @click="handleView(scope.$index, scope.row,courseList)">查看</el-button>
              <el-button style="font-size: 18px;" type="primary" @click="handleUpdate(scope.$index, scope.row,courseList)">编辑</el-button>
              <el-button style="font-size: 18px;" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <!-- 如果没有查询结果 -->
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
    <el-dialog v-model="insertFormVisible" title="添加课程信息" center width="900" draggable>
      <el-form :model="insertForm" :rules="rules" ref="formRef" label-width="100px">
        <!-- 课程名称 -->
        <el-form-item label="课程名称" prop="name">
          <el-input v-model="insertForm.name" autocomplete="off" />
        </el-form-item>
        <!-- 课程介绍 -->
        <el-form-item label="课程介绍" prop="description">
          <QuillEditor v-model="insertForm.description"  style="width:800px;height:400px;"/>
        </el-form-item>
        <!-- 状态 -->
        <el-form-item label="状态" prop="status">
          <el-select v-model="insertForm.status" placeholder="请选择状态">
            <el-option label="进行中" value="进行中" />
            <el-option label="已结束" value="已结束" />
          </el-select>
        </el-form-item>
        <!-- 是否热门 -->
        <el-form-item label="是否热门" prop="isHot">
          <el-radio-group v-model="insertForm.isHot">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 推荐自学 -->
        <el-form-item label="推荐自学" prop="isSelf">
          <el-radio-group v-model="insertForm.isSelf">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 审核状态 -->
        <el-form-item label="审核状态" prop="checkStatus">
          <el-select v-model="insertForm.checkStatus" placeholder="未审核">
            <el-option label="未审核" value="0" />
            <el-option label="已审核" value="1" />
          </el-select>
        </el-form-item>
        <!-- 课程图片 -->
        <el-form-item label="课程图片" prop="photo">
          <el-upload
              class="upload-demo"
              action="http://localhost:9999/upload/uploadCourseImage"
              :on-preview="handlePreview"
              :on-remove="handleRemove"
              :before-upload="beforeUpload"
              :on-success="handleSuccess"
              :file-list="fileList"
              list-type="picture"
              :limit="1"
              :auto-upload="true"
          >
            <el-button type="primary">点击上传</el-button>
            <template #tip>
              <div class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">
            确定
          </el-button>
          <el-button @click="resetForm(formRef)">重置</el-button>
        </div>
      </template>
    </el-dialog>

<!--编辑信息表单对话框-->
    <el-dialog v-model="EditVisible" title="编辑课程信息" center width="900" draggable>
      <el-form :model="EditForm" :rules="rules" ref="formRef" label-width="100px">
        <!-- 课程名称 -->
        <el-form-item label="课程名称" prop="name">
          <el-input v-model="EditForm.name" autocomplete="off" />
        </el-form-item>
        <!-- 课程介绍 -->
        <el-form-item label="课程介绍" prop="description">
          <QuillEditor v-model="EditForm.description"  style="width:800px;height:400px;"/>
        </el-form-item>
        <!-- 状态 -->
        <el-form-item label="状态" prop="status">
          <el-select v-model="EditForm.status" placeholder="请选择状态">
            <el-option label="进行中" value="进行中" />
            <el-option label="已结束" value="已结束" />
          </el-select>
        </el-form-item>
        <!-- 是否热门 -->
        <el-form-item label="是否热门" prop="isHot">
          <el-radio-group v-model="EditForm.isHot">
            <el-radio :label="1" >是</el-radio>
            <el-radio :label="0" >否</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 推荐自学 -->
        <el-form-item label="推荐自学" prop="isSelf">
          <el-radio-group v-model="EditForm.isSelf">
            <el-radio :label="1" >是</el-radio>
            <el-radio :label="0" >否</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 审核状态 -->
        <el-form-item label="审核状态" prop="checkStatus">

          <el-select v-model="EditForm.checkStatus" placeholder="未审核">
            <el-option label="未审核" value="0" />
            <el-option label="已审核" value="1" />
          </el-select>
        </el-form-item>
        <!-- 课程图片 -->
        <el-form-item label="课程图片" prop="photo">
          <el-upload
              class="upload-demo"
              action="http://localhost:9999/upload/uploadCourseImage"
              :on-preview="handlePreview"
              :on-remove="handleRemove"
              :before-upload="beforeUpload"
              :on-success="handleSuccess"
              :file-list="fileList"
              list-type="picture"
              :limit="1"
              :auto-upload="true"
          >
            <el-button type="primary">点击上传</el-button>
            <template #tip>
              <div class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitUpdate">确定</el-button>
          <el-button @click="EditVisible = false">重置</el-button>
        </div>
      </template>
    </el-dialog>

    <!--    删除弹框提示-->
    <el-dialog v-model="Deletevisible"  width="200" align-center>
      <h4>是否确定删除？</h4>
      <div style="text-align: right; margin: 0">
        <el-button size="small" type="primary" @click="deleteID">
          确定
        </el-button>
        <el-button size="small" type="warning" @click="Deletevisible= false">取消</el-button>
      </div>
    </el-dialog>


    <!-- 课程详情对话框 -->
    <el-dialog v-model="ViewVisible" title="课程详情" class="course-detail-dialog" width="800px">
      <div class="course-content">
        <!-- 课程图片 -->
        <img :src="ViewForm.photo" alt="课程封面" class="course-image" />
        <!-- 课程信息 -->
        <div class="course-info">
          <h2 class="course-title">{{ ViewForm.name }}</h2>
          <p class="course-description">{{ ViewForm.description }}</p>
          <div class="course-details">
            <span><strong>状态:</strong> {{ ViewForm.status }}<br /></span>
            <span><strong>是否热门:</strong> {{ isHotText }}<br /></span>
            <span><strong>推荐自学:</strong> {{ isSelfText }}<br /></span>
            <span><strong>审核状态:</strong> {{ checkStatusText }}<br /></span>
          </div>
        </div>
      </div>

      <!-- 关闭对话框的按钮 -->
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="ViewVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import QuillEditor from '@/components/QuillEditor.vue';// 引入 Quill 编辑器组件
import {computed, reactive, ref, watch} from "vue";
import {ElMessage} from "element-plus";
import {
  getByCoursesId,
  getListByCourse,
  getByisHot,
  getBystatus,
  getBycheckStatus,
  addCourse, deleteCourse, updateCourse, getByCategoryId, getListAll
} from "../../../api/admin/course";
import axios from "axios";
import {addUser, getUsersByRoleId} from "../../../api/admin/users";
//当前页面
const currentPage=ref(1);
const pageSize=ref(5);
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

//转换富文本
const stripHtmlTags = (text) => {
  if (text) {
    return text.replace(/<[^>]*>/g, '');
  }
  return '';
};

//转换目录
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

//获取课程总数
getListAll().then(res=>{
  total.value=res.data.length;
})
//查询所有数据
const getList=()=>{
  getListByCourse(currentPage.value,pageSize.value).then(res=>{
    courseList.value=[];
    // total.value=res.data.length;
    console.log(courseList.value);
    res.data.forEach(item=>{
     courseList.value.push({
       id:item.id,
       name:item.name,
       categoryId:getCategoryText(item.categoryId),
       coursesId:item.coursesId,
       teacherId:item.teacherId,
       status:item.status,
       description: stripHtmlTags(item.description),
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

const getCheck =()=>{
  if(isHot.value!="")
  {
    getIsHot();
  }
  else if(status.value!="")
  {
    getStatus();
  }
  else if(checkStatus.value!="")
  {
    getCheckStatus();
  }
  else if(categoryId.value!="")
  {
    getCategoryId();
  }
  else{
    getList();
  }
}
//查询热门课程
const isHot = ref('');
const getIsHot=()=>{
  if(isHot.value=="")
  {
    getList();
  }
  else{
    getByisHot(isHot.value,currentPage.value,pageSize.value).then(res=>{
      courseList.value=[];
      // console.log(res.data);
      total.value=res.data.length;
      res.data.forEach(item=>{
        courseList.value.push({
          id:item.id,
          name:item.name,
          categoryId:getCategoryText(item.categoryId),
          coursesId:item.coursesId,
          teacherId:item.teacherId,
          status:item.status,
          description: stripHtmlTags(item.description),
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

//查询热门课程
const categoryId = ref('');
const getCategoryId=()=>{
  if(categoryId.value=="")
  {
    getList();
  }
  else{
    getByCategoryId(categoryId.value,currentPage.value,pageSize.value).then(res=>{
      courseList.value=[];
      total.value=res.data.length;
      res.data.forEach(item=>{
        courseList.value.push({
          id:item.id,
          name:item.name,
          categoryId:getCategoryText(item.categoryId),
          coursesId:item.coursesId,
          teacherId:item.teacherId,
          status:item.status,
          description: stripHtmlTags(item.description),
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

//查询课程状态
const status = ref('');
const getStatus=()=>{
  if(status.value=="")
  {
    getList();
  }
  else{
    getBystatus(status.value,currentPage.value,pageSize.value).then(res=>{
      courseList.value=[];
      total.value=res.data.length;
      res.data.forEach(item=>{
        courseList.value.push({
          id:item.id,
          name:item.name,
          categoryId:getCategoryText(item.categoryId),
          coursesId:item.coursesId,
          teacherId:item.teacherId,
          status:item.status,
          description: stripHtmlTags(item.description),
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

//查询课程状态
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
      res.data.forEach(item=>{
        courseList.value.push({
          id:item.id,
          name:item.name,
          categoryId:getCategoryText(item.categoryId),
          coursesId:item.coursesId,
          teacherId:item.teacherId,
          status:item.status,
          description: stripHtmlTags(item.description),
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

//搜索角色编号的数据
let formLabelWidth = '140px'
// 控制对话框显示/隐藏
const insertFormVisible = ref(false);
// 表单数据
const insertForm = reactive({
  name: '',
  description: '', // 课程介绍
  status: '', // 状态：进行中，已结束
  photo: '', // 课程图片链接
  isHot: 0, // 是否是热门
  isSelf: 0, // 是否推荐自学
  checkStatus: '0' // 默认情况下是未审核
});

// 文件列表（用于展示已上传的图片）
const fileList = ref([]);

// 表单引用
const formRef = ref(null);

// 表单验证规则
const rules = reactive({
  name: [
    { required: true, message: '请输入课程名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入课程介绍', trigger: 'blur' },
    { min: 10, message: '课程介绍至少需要10个字符', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ],
  isHot: [
    { required: true, message: '请选择是否热门', trigger: 'change' }
  ],
  isSelf: [
    { required: true, message: '请选择是否推荐自学', trigger: 'change' }
  ],
  checkStatus: [
    { required: true, message: '请选择审核状态', trigger: 'change' }
  ],
  photo: [
    { required: true, message: '请上传课程图片', trigger: 'change' }
  ]
});

// 提交表单方法
const submitInsertForm = async (formEl) => {
  if (!formEl) return;
  await formEl.validate((valid) => {
    if (valid) {
      addCourse(insertForm).then(res=>{
        if(res.code=='200'){
          ElMessage.success("添加成功!");
          insertFormVisible.value=false;
        }else{
          ElMessage.error("添加失败!");
        }
      })
    } else {
      ElMessage.error('请检查表单信息');
      return false;
    }
  });
};

// 重置表单方法
const resetForm = (formEl) => {
  if (!formEl) return;
  formEl.resetFields();
  fileList.value = [];
};

// 图片上传相关的方法
const handlePreview = (file) => {
  console.log(file);
};

const handleRemove = (file, fileList) => {
  console.log(file, fileList);
};

const beforeUpload = (file) => {
  const isJPGorPNG = file.type === 'image/jpeg' || file.type === 'image/png';
  const isLt500K = file.size / 1024 < 500;

  if (!isJPGorPNG) {
    ElMessage.error('上传图片只能是 JPG 或 PNG 格式!');
  }
  if (!isLt500K) {
    ElMessage.error('上传图片大小不能超过 500KB!');
  }
  return isJPGorPNG && isLt500K;
};

const handleSuccess = (response, file, fileList) => {
  insertForm.photo = URL.createObjectURL(file.raw);
};


//编辑
let EditVisible=ref(false);

const EditForm=ref({
  id:'',
  name:'',
  description:'',//课程介绍
  special_requirements:'',
  userId:'',
  institutionId:'',
  status:'',//状态：进行中，已结束
  categoryId:'',
  coursesId:'',
  photo:'',//
  isHot:'',//是否是热门
  isSelf:'',//是否推荐自学
  checkStatus:0//是否进行审核
});
//  修改用户基本信息操作：
const handleUpdate=(index,row,CourseList)=>{
  EditVisible.value=true;
  EditForm.value.id=CourseList[index].id;
  EditForm.value.name=CourseList[index].name;
  EditForm.value.description=CourseList[index].description;
  EditForm.value.special_requirements=CourseList[index].special_requirements;
  EditForm.value.userId=CourseList[index].userId;
  EditForm.value.institutionId=CourseList[index].institutionId;
  EditForm.value.status=CourseList[index].status;
  EditForm.value.categoryId=CourseList[index].categoryId;
  EditForm.value.coursesId=CourseList[index].coursesId;
  EditForm.value.photo=CourseList[index].photo;
  EditForm.value.isHot=CourseList[index].isHot;
  EditForm.value.isSelf=CourseList[index].isSelf;
  // EditForm.value.isHot=getText(CourseList[index].isHot);
  // EditForm.value.isSelf=getText1(CourseList[index].isSelf);
  EditForm.value.checkStatus=CourseList[index].checkStatus;
}

const getText=(isHot)=> {
  const roleMap = {
   '是':1,
   '否':0,
  };
  return roleMap[isHot] || '未知课程类别';
}

const getText1=(isSelf)=> {
  const roleMap = {
    '是':1,
    '否':0,
  };
  return roleMap[isSelf] || '未知课程类别';
}
const submitUpdate=()=>{
    updateCourse(EditForm.value.id,EditForm.value).then(res=>{
      getList();
      ElMessage.success("更新成功！");
      EditVisible.value=false;
      return;
    }).catch(err=>{
      console.log(err);
      ElMessage.error("更新失败!");
    })
}

//查看课程详细
const ViewVisible=ref(false);
const ViewForm=ref({
  id:'',
  name:'',
  description:'',//课程介绍
  status:'',//状态：进行中，已结束
  photo:'',//
  isHot:'',//是否是热门
  isSelf:'',//是否推荐自学
  checkStatus:''//是否进行审核
})
const handleView=(index,row,CourseList)=>{
  ViewVisible.value=true;
  ViewForm.value.id=CourseList[index].id;
  ViewForm.value.name=CourseList[index].name;
  ViewForm.value.description=CourseList[index].description;
  ViewForm.value.status=CourseList[index].status;
  ViewForm.value.photo=CourseList[index].photo;
  ViewForm.value.isSelf=CourseList[index].isSelf;
  ViewForm.value.isHot=CourseList[index].isHot;
  ViewForm.value.checkStatus=CourseList[index].checkStatus;
}

// 计算属性用于将数值转换为中文文本
const isHotText = computed(() => ViewForm.value.isHot === 1 ? '是' : '否');
const isSelfText = computed(() => ViewForm.value.isSelf === 1 ? '是' : '否');
const checkStatusText = computed(() => {
  const statuses = ['未审核', '已审核'];
  return statuses[ViewForm.value.checkStatus] || '未知';
});

const Deletevisible=ref(false);
// //删除的用户编号
const deleetaccount=ref('');
// 删除对应数据
const handleDelete=(account)=> {
  Deletevisible.value = true;
  deleetaccount.value = account;
}
const deleteID=()=>{
  if(deleetaccount.value!=''){
    deleteCourse(deleetaccount.value).then(res=>{
      getList();
      Deletevisible.value=false;
    }).catch(err=>{
      ElMessage.error("删除失败!");
      console.log(err);
    })
  }
}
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