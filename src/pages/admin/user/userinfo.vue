<template>
  <div class="user">
    <!--    信息搜索框-->
    <div class="input-box" width="300px">
      <el-input placeholder="请输入角色" style="width: 240px;font-size: 18px;" class="input-with-select" v-model="roleName">
        <template #append>
          <el-button style="background-color: #78a1e8;color: white;margin-right:-20px;font-size: 18px;"@click="getRoleId" width="20px">
            查询
          </el-button>
        </template>
      </el-input>
      <el-button style="background-color: #78a1e8;color: white;font-size: 18px;padding: 5px;" size="default" @click="insertFormVisible=true">添加</el-button>
    </div>
    <!--    用户信息展表-->
    <div class="table">
      <el-table :data="tableData" stripe border  style="width: 100%;font-size: 18px;">
        <el-table-column fixed  prop="id" label="用户编号"  width="110"/>
        <el-table-column prop="roleName" label="角色" width="120"/>
        <el-table-column prop="account" label="账号" width="100"/>
        <el-table-column prop="password" label="密码" type="password" width="120"/>
        <el-table-column prop="name" label="姓名" width="130"/>
        <el-table-column prop="gender" label="性别" width="70"/>
        <el-table-column prop="phone" label="联系方式" width="180"/>
        <el-table-column prop="description" label="个人介绍" width="200"/>
        <el-table-column prop="imageUrl" label="个人头像" width="150">
          <template #default="scope">
            <img :src="scope.row.imageUrl" style="width:50%; height: auto;"/>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" min-width="200">
          <template   #default="scope">
            <div style="display: flex">
              <el-button type="primary" style="font-size: 18px;" @click="handleUpdate(scope.$index,scope.row,tableData)">编辑</el-button>
              <el-button type="danger" style="font-size: 18px;" @click="handleDelete(scope.row.account)" >删除</el-button>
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
    <el-dialog v-model="insertFormVisible" title="添加用户信息" center cente width="700" draggable>
      <el-form :model="insertForm" :rules="rules" ref="formRef">
        <el-form-item label="角色" :label-width="formLabelWidth" prop="roleId">
          <el-select v-model="insertForm.roleId" placeholder="请选择角色">
            <el-option label="教师" value="2" />
            <el-option label="管理员" value="1" />
            <el-option label="学生" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="账号" :label-width="formLabelWidth" prop="account">
          <el-input v-model="insertForm.account" autocomplete="off" />
        </el-form-item>
        <el-form-item label="密码" :label-width="formLabelWidth" prop="password">
          <el-input v-model="insertForm.password" type="password" autocomplete="off" />
        </el-form-item>
        <el-form-item label="姓名" :label-width="formLabelWidth" prop="name">
          <el-input v-model="insertForm.name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="性别" :label-width="formLabelWidth" prop="gender">
          <el-select v-model="insertForm.gender" placeholder="请选择性别">
            <el-option label="男" value="1" />
            <el-option label="女" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="联系方式" :label-width="formLabelWidth" prop="phone">
          <el-input v-model="insertForm.phone" autocomplete="off" />
        </el-form-item>
        <el-form-item label="图片" :label-width="formLabelWidth" class="picture" >
          <div class="img">
            <img :src="insertForm.imageUrl" width="300px" height="240px" >
          </div>
          <div class="up_pic">
            <el-upload
                class="upload-demo"
                action="http://localhost:9999/upload/uploadUserImage"
                multiple
                :on-success="uploadSuccess1"
                accept="image/*"
                list-type="picture"
                :limit="1"
            >
              <el-button type="primary" style="margin-left: 10px;">上传图片</el-button>
            </el-upload>
          </div>
        </el-form-item>
        <el-form-item label="个人介绍" :label-width="formLabelWidth" prop="description">
          <el-input v-model="insertForm.description" type="textarea" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer center>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitInsertForm(formRef)">确定</el-button>
          <el-button @click="resetForm(formRef)">重置</el-button>

        </div>
      </template>

    </el-dialog>

    <!--    编辑表单弹框-->
    <el-dialog v-model="EditVisible" title="用户编辑表单"  center width="600" height="600px" draggable>
          <el-form :model="EditForm">
            <el-form-item label="账号" :label-width="formLabelWidth">
              <el-input v-model="EditForm.account" autocomplete="off" />
            </el-form-item>
            <el-form-item label="密码" :label-width="formLabelWidth">
              <el-input v-model="EditForm.password" autocomplete="off" />
            </el-form-item>
            <el-form-item label="姓名" :label-width="formLabelWidth">
              <el-input v-model="EditForm.name" autocomplete="off" />
            </el-form-item>
            <el-form-item label="性别" :label-width="formLabelWidth">
              <el-input v-model="EditForm.gender" autocomplete="off" />
            </el-form-item>
            <el-form-item label="联系方式" :label-width="formLabelWidth">
              <el-input v-model="EditForm.phone" autocomplete="off" />
            </el-form-item>
            <el-form-item label="图片" :label-width="formLabelWidth" class="picture" >
              <div class="img">
                <img :src="EditForm.imageUrl" width="300px" height="240px" >
              </div>
              <div class="up_pic">
                <el-upload
                    class="upload-demo"
                    action="http://localhost:9999/upload/uploadUserImage"
                    multiple
                    :on-success="uploadSuccess"
                    accept="image/*"
                    list-type="picture"
                    :limit="1"
                >
                  <el-button type="primary" style="margin-left: 10px;">上传图片</el-button>
                </el-upload>
              </div>
            </el-form-item>
            <el-form-item label="个人介绍" :label-width="formLabelWidth">
              <el-input v-model="EditForm.description" autocomplete="off" />
            </el-form-item>
          </el-form>
          <template #footer>
            <div class="dialog-footer">
              <el-button @click="EditVisible = false">取消</el-button>
              <el-button type="primary" @click="submitUpdate">
               确定
              </el-button>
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
import { reactive, ref,watch } from 'vue'
//前端接口响应
import {getListByUser, deleteUser, addUser, updateUser,getUsersByRoleId} from "../../../api/admin/users";
import {ElMessage} from "element-plus";

//当前页面
const currentPage=ref(1);
const pageSize=ref(10);
const background = ref(false)
// 分页处理函数
const handleSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  // 更新页面数据
  getRoleId();
};

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage;
  // 更新页面数据
  getRoleId();
  getList();
};
//查询
const roleName=ref('');
const roleId=ref('');
const getRoleId=()=>{
  if(roleName.value=="")
  {
    getList();
  }
  else{
    roleId.value=getRoleText1(roleName.value);
    console.log(roleId.value);
    getRoleId(roleId.value).then(res=>{
      tableData.value=[];
      console.log(res.data);
      total.value=res.data.length;
      res.data.forEach(item=>{
        tableData.value.push({
          id:item.id,
          roleName:getRoleText(item.roleId),
          account:item.account,
          password:item.password,
          name:item.name,
          gender:item.gender,
          phone:item.phone,
          description:item.description,
          imageUrl:item.imageUrl,
        })
      })
    }).catch(err=>{
      console.log(err);
    })
  }
}

const getRoleText=(roleId)=> {
  const roleMap = {
    1: '教育机构',
    2: '教师',
    3: '学生'
  };
  return roleMap[roleId] || '未知角色';
}

const getRoleText1=(roleName)=> {
  const roleMap = {
    '教育机构': 1,
    '教师': 2,
    '学生': 3
  };
  return roleMap[roleName] || '未知id';
}

//表格数据
const total=ref("");
const tableData =ref([]);
//查询所有数据
const getList=()=>{
  getListByUser(currentPage.value,pageSize.value).then(res=>{
    tableData.value=[];
    total.value=res.data.totalElements;
    res.data.content.forEach(item=>{
      tableData.value.push({
        id:item.id,
        roleName:getRoleText(item.roleId),
        account:item.account,
        password:"******",
        name:item.name,
        gender:item.gender,
        phone:item.phone,
        description:item.description,
        imageUrl:item.imageUrl,
      })
    })
  }).catch(err=>{
    console.log(err);
    ElMessage.error("获取用户信息列表失败!");
  })
}
getList();
//搜索角色编号的数据
let formLabelWidth = '140px'

// //新增表单
let insertFormVisible=ref(false)

const now = new Date().toISOString();

const insertForm=reactive({
      roleId:'3',
      account:'',
      password:'',
      name:'',
      imageUrl:'',
      phone:'',
      gender:'',
      description:'',
      createTime: now // 自动读取并设置为当前时间
})

const uploadSuccess1 = (response) => {
  insertForm.imageUrl = response.data;
};
// 表单验证规则
const rules = reactive({
  roleId: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ],
  account: [
    { required: true, message: '请输入账号', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  phone: [
    { required: true, message: '请输入联系方式', trigger: 'blur' },
    { pattern: /^1[3456789]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' }
  ],
  imageUrl: [
    { required: false, message: '请上传个人头像', trigger: 'blur' },
    { pattern: /^(https?:\/\/)/, message: '请输入有效的URL地址', trigger: 'blur' }
  ],
  description: [
    { required: false, message: '请输入个人介绍', trigger: 'blur' },
    { max: 200, message: '最多输入200个字符', trigger: 'blur' }
  ]
});
// 引用表单实例用于提交和重置
const formRef = ref(null);
// 提交表单时的验证逻辑
const submitInsertForm = (formEl) => {
  if (!formEl) return;
  formEl.validate((valid) => {
    if (valid) {
        addUser(insertForm).then(res=>{
          if(res.code=='200'){
            ElMessage.success("添加成功!");
            insertFormVisible.value=false;
            getListByUser(currentPage.value,pageSize.value);
          }else{
            ElMessage.error("添加失败!");
          }
        })
    } else {
      console.log('error submit!');
      ElMessage.error('请检查并修正错误信息');
      return false;
    }
  });
};

// 重置表单的方法
const resetForm = (formEl) => {
  if (!formEl) return;
  formEl.resetFields();
};

// //编辑表单
let dialogFormVisible = ref(false)
const form = reactive({
      id: '',
      roleId: '',
      realName:''
})

  //编辑
let EditVisible=ref(false);

const EditForm=ref({
  roleId:"",
  id:'',
  account:'',
  password:'',
  name:'',
  gender:'',
  imageUrl:'',
  phone:'',
  description:''
});

  //  修改用户基本信息操作：
const handleUpdate=(index,row,tableData)=>{
  EditVisible.value=true;
  EditForm.value.id=tableData[index].id;
  EditForm.value.roleId=getRoleText1(tableData[index].roleName);
  EditForm.value.account=tableData[index].account;
  EditForm.value.password=tableData[index].password;
  EditForm.value.name=tableData[index].name;
  EditForm.value.gender=tableData[index].gender;
  EditForm.value.phone=tableData[index].phone;
  EditForm.value.imageUrl=tableData[index].imageUrl;
  EditForm.value.description=tableData[index].description;
}
const submitUpdate=()=>{
  console.log(EditForm.value);
      if(!EditForm.value.password||!EditForm.value.account||!EditForm.value.name||!EditForm.value.description){
        ElMessage.warning("信息不能为空！");
        return;
      }else{
        updateUser(EditForm.value.id,EditForm.value).then(res=>{
          ElMessage.success("更新成功！");
          EditVisible.value=false;
          getList();
          return;
        }).catch(err=>{
          console.log(err);
          ElMessage.error("更新失败!");
        })
      }
      dialogFormVisible.value=false;
    }

//编辑操作
const uploadSuccess = (response) => {
  EditForm.value.imageUrl = response.data;
};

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
        deleteUser(deleetaccount.value).then(res=>{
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
.user{
  width:100%;
  display:flex;
  flex-direction: column;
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