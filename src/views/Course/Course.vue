<template>
  <div class="page">
    <div class="intro">
<!--      background-image: url(&quot;https://public.educoder.net/files/2023/12/56b09e960905c440d2ade855165a9b3b_1702020716584.jpg&quot;); margin-bottom: 20px; padding-top: 20px;-->
      <div class="intro_tit" :style="{ backgroundImage: 'url(' + bg + ')' }">
        <div class="header">
          <h2>
            <span>{{course.name}}</span>
            <div class="number1">
                <h3>
                  <span>章节</span>
                  <span>12</span>
                </h3>
              <h3>
                <span>单元</span>
                <span>60</span>
              </h3>
            </div>
          </h2>
          <a  title="收藏">
            <img src="/src/assets/picture/shouchang.png" width="30px">
            <span>收藏</span>
          </a>
        </div>
      </div>
      <div class="intro_cnt">
        <div class="course">
          <div class="cnt_tit">
            <img src="@/assets/picture/courseIntro.png" width="50px" height="50px">
            <h2>课程介绍</h2>
          </div>
          <p v-html="course.description" style="line-height:22px;text-indent: 2em;letter-spacing: 1px;"></p>
          <div class="video-container" style="margin:0 auto; text-align:center;">
            <video :src="videoPlayer" :key="videoPlayer" controls>
              <source :src="videoPlayer" >
            </video>
          </div>
          <div class="courseoutlines">
              <div class="cnt_tit" style="margin-bottom: 20px;">
                <img src="@/assets/picture/courseIntro.png" width="50px" height="50px">
                <h2>课程目录</h2>
              </div>
              <div class="accordion">
                <!-- 父级菜单 -->
                <div v-for="(item, index) in courselines" :key="index" class="accordion-item" @click="toggleAccordion(index)">
                  <div class="accordion-header" :style="{ fontSize: '16px', cursor: 'pointer' }">
                    <el-icon style="margin-right:10px;  float: left;" :class="{'rotate': activeIndex === index}">
                      <component :is="activeIndex === index ? ArrowDownBold : ArrowRightBold"></component>
                    </el-icon>
                    <div>
                      <span @click="playVideo(item.id)">{{ item.sectionTitle }}</span>
                      <div class="file">
                        <a @click="showPreview('1')"><img src="/src/assets/picture/PPT.png" width="25px" title="查看ppt"></a>
                        <a @click="showPreview('3')"><img src="/src/assets/picture/Word.png" width="25px" title="查看Word"></a>
                        <a @click="showPreview('2')"><img src="/src/assets/picture/PDF.png" width="25px" title="查看PDF"></a>
                      </div>
                    </div>
                  </div>
                  <div v-if="activeIndex === index" class="accordion-body">
                    <!-- 描述 -->
                    <div class="description">{{ item.description }}</div>
                    <ul>
                      <!-- 子菜单 -->
                      <li v-for="(subitem, subindex) in item.subCourselines" :key="subindex" class="subCourselines">
                        <span>{{ subitem.sectionOrder }}</span>
                        <span>{{ subitem.sectionTitle }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
          </div>
        </div>
        <div class="aside" style="">
          <div class="courseTeacher">
            <p v-html="course.specialRequirements"></p>
          </div>
          <div class="courseTeacher" style="margin-top:20px;">
            <h3>教师队伍</h3>
            <p></p>
          </div>
        </div>

      </div>

    </div>
  </div>

  <FilePreview style="z-index: 100000" v-if="isPreviewVisible" :files="files" @close="hidePreview" />
  <FilePreview style="z-index: 100000" v-if="isPreviewVisible1" :files="files1" @close="hidePreview1" />
  <FilePreview style="z-index: 100000" v-if="isPreviewVisible2" :files="files2" @close="hidePreview2" />
</template>

<script setup>
import {reactive, ref} from 'vue'
import {getByCourseId} from "../../api/front/course";
import {useRoute} from "vue-router";
import {getAllByCourseId, getAllChilrenByPid} from "../../api/front/courseoutlines";
import { ArrowRightBold, ArrowDownBold } from '@element-plus/icons-vue';
import FilePreview from '@/components/FilePreview.vue';
const files = [
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E5%85%A8%E6%A0%88%E7%BB%84%E6%8B%9B%E6%96%B0%E5%95%A6.pptx',
    type: 'pptx' },
  {url:'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type:'doc'
  },
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type: 'doc' },
];
const files1 = [
  {url:'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type:'doc'
  },
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E5%85%A8%E6%A0%88%E7%BB%84%E6%8B%9B%E6%96%B0%E5%95%A6.pptx',
    type: 'pptx' },
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type: 'doc' },
];
const files2 = [
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type: 'doc' },
  {url:'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E6%A1%82%E6%9E%97%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E8%BD%AF%E4%BB%B6%E8%91%97%E4%BD%9C%E6%9D%83%E4%BF%A1%E6%81%AF%E7%99%BB%E8%AE%B0%E8%A1%A8%EF%BC%88%E6%A8%A1%E6%9D%BF%EF%BC%89.doc',
    type:'doc'
  },
  { url: 'https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/%E5%85%A8%E6%A0%88%E7%BB%84%E6%8B%9B%E6%96%B0%E5%95%A6.pptx',
    type: 'pptx' },
];

const props = defineProps({
  course: {
    type: Object,
    required: true,
  }
});

// 获取对video元素的引用
let videoPlayer = ref("https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/PLOY3D.mp4");
//播放视频https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/QQ%E8%A7%86%E9%A2%9120240120170531.mp4
const playVideo = (id) => {
  // 检查 id 是否为奇数
  if (id % 2 !== 0) {
    videoPlayer.value="https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/PLOY3D.mp4";
  } else {
   videoPlayer.value="https://qiuqiu-online-education-platform.oss-cn-beijing.aliyuncs.com/TeachingResources/QQ%E8%A7%86%E9%A2%9120240120170531.mp4"
  }
};
// 定义响应式数据
const isPreviewVisible = ref(false);
const isPreviewVisible1 = ref(false);
const isPreviewVisible2 = ref(false);
const currentFile = ref(null);

// 显示预览的方法
const showPreview = (type) => {
  if(type==1){
    isPreviewVisible.value = true;
  }else if(type==2){
    isPreviewVisible1.value = true;
  }else if(type==3){
    isPreviewVisible2.value = true;
  }
};

// 隐藏预览的方法
const hidePreview = () => {
  isPreviewVisible.value = false;
};
const hidePreview1 = () => {
  isPreviewVisible1.value = false;
};
const hidePreview2 = () => {
  isPreviewVisible2.value = false;
};

//获取当前课程id
const route=useRoute();
const  courseId=ref(route.params.id);

// 当前激活的章节索引
const activeIndex = ref(null);
// 切换章节的展开状态
const toggleAccordion = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};

// 父级章节的数据
const courselines = ref([])
//getAllByCourseId
// 获取所有章节（包括父级和子级）
const getAllOutlines = async () => {
  try {
    const res = await getAllByCourseId(courseId.value); // 替换为实际的API端点
    // 过滤出 pid == 0 的数据
    const filteredParentData = res.data.filter(item => item.pid === 0);

    // 对每个父级章节，异步添加子章节数据
    for (let item of filteredParentData) {
      item.subCourselines = await getChildren(item.id);
    }
    // 更新响应式数据
    courselines.value = filteredParentData;
  } catch (error) {
    console.error("没有获取数据!", error);
  }
}
getAllOutlines();
// 获取子章节
const getChildren = async (parentId) => {
  try {
    const res = await getAllChilrenByPid(parentId); // 根据实际情况调整API路径
    return res.data;
  } catch (error) {
    console.error("没有获取数据:", error);
    return [];
  }
}

const bg=ref("https://public.educoder.net/files/2023/12/56b09e960905c440d2ade855165a9b3b_1702020716584.jpg");
const course = ref({}); // 初始化为对象而非数组
console.log(courseId.value);
// 获取课程介绍内容
getByCourseId(courseId.value).then(res => {
  course.value = res.data[0]; // 直接赋值，不要使用 push 方法
}).catch(error => {
  console.error("Error fetching course data:", error);
});
</script>

<style scoped>
.page{
  /*background:#eeeeee;*/
  height: 100%;
}
.intro_tit {
  height: 200px;
  /*border-radius: 10px;*/
  background-repeat: no-repeat;
  /*background-position: center; !* 使背景图片居中 *!*/
  background-size:100% 200px;
}
.header {
  display: flex;
  justify-content: space-between; /* 子元素在主轴上两端对齐 */
  align-items: center; /* 垂直居中对齐 */
  width: 1200px;
  height: 200px;
  margin: 0 auto;
  background-image: url("/src/assets/picture/intro.png");
  background-position: right 20px top; /* 根据需要调整背景图片位置 */
  background-repeat: no-repeat; /* 防止背景图重复 */
  padding: 10px; /* 可选：为内容提供一些内边距 */
}

.header h2 {
  margin: 0; /* 移除默认的外边距 */
  margin-top:-140px;
}

.header a {
  display: flex;
  align-items: center; /* 让链接内的元素垂直居中对齐 */
  text-decoration: none; /* 移除下划线 */
  color: #FFFFFF; /* 继承父元素的颜色 */
  margin-top:-130px;
}

.header a img {
  margin-right: 5px; /* 在图标和文字之间添加一点间距 */
}

.video-container {
  margin: 0 auto;
  max-width: 800px;
}

video {
  display: block;
  margin: 0 auto;
  max-width: 100%;
  height: auto;
}

.number1{
  margin-top:-160px;
  height: 50px;
  display: flex;
  justify-content: center;
  color: #FFFFFF;
}
.number1 h3{
  font-size:14px;
  margin-right:20px;
  font-weight: normal;
}
.number1 h3 span:nth-child(2){
  display: block;
  margin-top:-160px;
}

.intro{
  width:100%;
  height:auto;
  margin:0 auto;
  margin-bottom: 100px;
}
.intro_tit{
  height:200px;
  border-radius: 10px;
  background-repeat: no-repeat;
  background-cover:cover;
}
.intro_tit h2{
  line-height: 180px;
  padding:20px;
  color:#FFFFFF;
}
.intro_cnt{
  width:75%;
  margin:0 auto;
  display: flex;
  height:auto;
  border-radius: 10px;
  margin-top:40px;
}
.course{
  width:70%;
  border-radius: 5px;
  padding:30px;
  background: #ffffff;
  box-shadow: 0px 0px 3px 3px #eeeeee;
  z-index: 10000;
}

.cnt_tit{
  height:50px;
}
.cnt_tit img{
  width:40px;
  height:40px;
  float: left;
}
.cnt_tit h2{
  color:rgba(64,79,134);
  line-height: 50px;
  margin-left:60px;
  font-size:18px;
}
.intro_cnt p{
  line-height: 22px;
}

.courseoutlines{
  width:100%;
  height:auto;
}
.courseoutlines h3{
  background-color: #84b289;
  line-height: 40px;
  padding:0px 20px;
  color: #FFFFFF;
  border-radius: 5px;
}


.courseTeacher{
  padding:20px;
  margin-left:30px;
  margin-top:-90px;
  border-radius: 5px;
  width:300px;
  height:300px;
  /* 或者使用多个阴影以获得更复杂的效果 */
  box-shadow: 0px 0px 3px 3px #eeeeee;
  z-index: 10000;
  background-color: #FFFFFF;
  color:rgba(64,79,134);
}

.courseTeacher h3{
  color:rgba(64,79,134);
}

.demo-collapse{
  font-size:18px;
}

.demo-collapse ul li{
  list-style:none;

}
.accordion-item {
  border-bottom: 1px solid #ddd;
}

.accordion-header {

  padding: 15px;
  background-color: #f7f7f7;
  transition: background-color 0.3s ease;
}

.accordion-header:hover {
  background-color: #eaeaea;
  color: #4277cc;
}
.accordion-header div{

  display: flex;
  justify-content: space-between;
}


.accordion-body {
  padding: 15px;
  background-color: #fff;
}

.description {
  margin-bottom: 10px;
  color: #555;
}

ul {
  list-style-type: none;
  padding-left: 0;
}

li {
  display: flex;
  align-items: center;
  margin-bottom: 5px;
}

li span:first-child {
  margin-right: 10px;
  font-weight: bold;
}
li span{
  padding:10px 0;
}
.subCourselines{
  padding:0px 10px;
  transition: 0.3s ease-in-out;
  cursor: pointer;
}

.subCourselines:hover{
  color: #4277cc;
  font-weight: bolder;
}

.file a{
  margin-right:20px;
}

</style>
