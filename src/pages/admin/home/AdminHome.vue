
<!--  用户数量-->

<!--  课程方向-->
<!--  课程子类-->
<!--  课程数量-->
<!--  课堂总数-->
  <template>
    <div class="data flex justify-center space-x-4 p-4">
      <!-- 用户数量 -->
      <div class="card bg-white p-6 rounded-lg shadow-md text-center">
        <img src="/src/assets/picture/icon.png">
        <div class="inner-content">
          <h2 class="text-xl font-bold">用户数量:</h2>
          <p class="text-3xl">{{ userCount }}</p>
        </div>
      </div>

      <!-- 课程方向 -->
      <div class="card bg-white p-6 rounded-lg shadow-md text-center">
        <img src="/src/assets/picture/course.png">
        <div class="inner-content">
        <h2 class="text-xl font-bold">课程方向:</h2>
        <p class="text-3xl">{{ courseDirections}}</p>
        </div>
      </div>

      <!-- 课程子类 -->
      <div class="card bg-white p-6 rounded-lg shadow-md text-center">
        <img src="/src/assets/picture/course1.png">
        <div class="inner-content">
        <h2 class="text-xl font-bold">课程子类:</h2>
        <p class="text-3xl">{{ courseSubcategories }}</p>
        </div>
      </div>

      <!-- 课程数量 -->
      <div class="card bg-white p-6 rounded-lg shadow-md text-center">
        <img src="/src/assets/picture/classroom.png">
        <div class="inner-content">
        <h2 class="text-xl font-bold">课程数量:</h2>
        <p class="text-3xl">{{ courseCount }}</p>
        </div>
      </div>

      <!-- 课堂总数 -->
      <div class="card bg-white p-6 rounded-lg shadow-md text-center">
        <img src="/src/assets/picture/classroom1.png">
        <div class="inner-content">
        <h2 class="text-xl font-bold">课堂总数:</h2>
        <p class="text-3xl">{{ totalClasses }}</p>
        </div>
      </div>
    </div>

  <div class="content">
    <div class="user">
      <!--  用户数量分布-->
      <UserData />
    </div>
    <div class="category">
      <!--      课程方向对应的课程子类-->
      <CategoryData/>
    </div>
    <!--    折线图展示课程子类-->
  </div>
  <div>
    <CourseData/>
  </div>

</template>
  <script setup>
  import {getListUser} from "../../../api/front/users";
  import { getTotalByCategory} from "../../../api/front/category";
  import {getByPIdTotle, getTotalByCourses} from "../../../api/admin/courses";
  import {getByCoursesId, getListAll} from "../../../api/admin/course";
  import {getAllClassrooms} from "../../../api/admin/classroom";
  import UserData from "./UserData.vue";
  import CategoryData from "./CategoryData.vue";
  import { ref } from 'vue';
  import CourseData from "./CourseData.vue";
    // 示例数据，实际应用中应该从API或其他来源获取
    const userCount = ref(0);
    const courseDirections = ref(['编程', '设计', '营销']);
    const courseSubcategories = ref(['前端开发', 'UI/UX', '社交媒体']);
    const courseCount = ref(45);
    const totalClasses = ref(200);
    //获取用户
  //获取课程总数
  getListAll().then(res=>{
    userCount.value=res.data.length;
  })
    // getListUser().then(res=>{
    //   userCount.value=res.data.length;
    // })

    getTotalByCategory().then(res=>{
      console.log(res);
      courseDirections.value=res.data;
    })

    getTotalByCourses().then(res=>{
      console.log(res);
      courseSubcategories.value=res.data;
    })

    getListAll().then(res=>{
      console.log(res);
      courseCount.value=res.data.length;
    })

    getAllClassrooms().then(res=>{
      totalClasses.value=res.data.length;
    })
  //根据用户角色统计数量
  //   getUsersByRoleId().then(res=>{
  //
  //   })
  //  根据课程方向来分析对应的课程子类数量
  //   getByPIdTotle().then(res=>{
  //
  //   })
  //根据据课程子类获取对应的课程数量（）


  </script>




<style scoped>
.data {
  display: flex;
  justify-content: center;
  gap: 1rem; /* 卡片之间的间距 */
  padding: 1rem;
}

.card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0  0px 3px 3px rgba(0, 0, 0, 0.1);
  text-align: center;
  flex: 1; /* 让每张卡片占据相等的空间 */
  min-width: 150px; /* 设置最小宽度 */
  transition: 0.3s ease-in-out;
  color:rgba(0, 0, 0, 0.5);
}
.card:hover{
  box-shadow: 0  0px 8px 8px rgb(204, 232, 207);
}
.card .inner-content {
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  gap: 1rem; /* 设置 h2 和 p 之间的间距 */
}

.card  img
{
  width:100px;
  height:100px;
}

.content{
  display: flex;
  flex-direction: row;
}

.text-3xl{
  font-size:20px;
  font-weight: bolder;
  color: #6c739f;
}
</style>