import { createRouter, createWebHistory } from 'vue-router'
//公共页面
import HomeView from "../views/HomeView.vue";
import QA from "../views/QA.vue";
import HeaderCourse from "../views/HeaderCourse.vue";
import TeachingCourse  from "../views/TeachingCourse.vue";
import CourseDisplay from "../views/Course/CourseDisplay.vue";
import PostTopic from "../views/Topic/postTopic.vue";
import TopicDetails from "../views/Topic/TopicDetails.vue";
import Course from "../views/Course/Course.vue";
import Register from "../components/Register.vue";

//学生端
import StudentHome from '../pages/students/StudentHome.vue';
import StudentExam from "../pages/students/exam/StudentExam.vue";
import StudentHomework from "../pages/students/homework/StudentHomework.vue";
import StudentData from "../pages/students/data/StudentData.vue";
import StudentNotice from "../pages/students/StudentNotice.vue";
import ExamPage from "../pages/students/exam/ExamPage.vue";
import Dohomework from "../pages/students/homework/Dohomework.vue";
import HomeDetail from "../pages/students/homework/HomeDetail.vue";


//老师端
import TeacherHome from "../pages/teacher/TeacherHome.vue";
import AddClassroom from "../pages/teacher/AddClassroom.vue";
import TeacherExam from "../pages/teacher/TeacherExam.vue";
import TeacherHomework from "../pages/teacher/TeacherHomework.vue";
import TeacherNotice from "../pages/teacher/TeacherNotice.vue";
import DataSta from "../pages/teacher/data/DataSta.vue";
import AddHomework from "../pages/teacher/AddHomework.vue";
import TeacherTest from "../pages/teacher/TeacherTest.vue";
import Correct from "../pages/teacher/Correct.vue";
import AddNotice from "../pages/teacher/AddNotice.vue";
import ExamView from "../pages/teacher/ExamView.vue";
//管理员端
import Admin from '../pages/admin/Admin.vue';
import AdminHome from '../pages/admin/home/AdminHome.vue';
import User from '../pages/admin/user/userinfo.vue';
import checkCourse  from '../pages/admin/course/checkCourse.vue';
import classList from '../pages/admin/course/studyResource.vue';
import courseList from "../pages/admin/course/courseList.vue";
import courseOutline from "../pages/admin/course/courseOutline.vue";
import studyResource from "../pages/admin/course/studyResource.vue";
import classroom from "../pages/admin/course/classroom.vue";
import question from "../pages/admin/talk/question.vue";
import reply from "../pages/admin/talk/reply.vue";
import homework from "../pages/admin/homework/homework.vue";
import submission from "../pages/admin/homework/submission.vue";
import exam from "../pages/admin/exam/exam.vue";
import score from "../pages/admin/exam/score.vue";
import notice from "../pages/admin/notice/notice.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      //公共页面
      {
          path: '/',
          name: 'home',
          component:HomeView,
          meta:{title:'首页'}
      },
      {
        path:'/register',
          name:"Register",
          component:Register
      },
      {
          path:'/stuSource',
          name:'HeaderCourse',
          component:HeaderCourse,
          meta:{title: "学习资源"},
          children:[
              {path:'/courseDisplay',name:'CourseDisplay',component: CourseDisplay,
                  props: route => ({
                      categoryId: route.query.id,
                      subCategoryId: route.query.subCategoryId
                  })}
          ]
      },{
          path:"/teaCourse",
          name:'TeachingCourse',
          component:TeachingCourse,
          meta:{title: "教学课堂"},
      } ,
      {
          path: '/qa',
          name: 'QA',
          component:QA,
          meta:{title:'问答交流',isShow:false}
      },
      {path:'/TopicDetails/:id',
          name:'TopicDetails',
          component: TopicDetails,
          meta:{title:'话题详情'},
      },
      {path:'/postTopic',
          name:'PostTopic',
          component: PostTopic,
          meta:{title:'发布话题'}
      },
      {
          path:'/course/:id',
          name:'Course',
          component:Course,
          meta:{title:"课程介绍"}
      },


      //后台管理系统
      {
          path:'/Admin',
          name:'Admin',
          component:Admin,
          redirect:'AdminHome',
          meta:{
              title:'主页'
          },
          children:[
              {
                  path:'/AdminHome',
                  name:'AdminHome',
                  component:AdminHome,
              },
              {
                  path:'/user',
                  name:'User ',
                  component:User,
                  meta:{
                      title:'角色信息管理'
                  }
              },
              {
                  path:'/checkCourse',
                  name:'checkCourse',
                  component:checkCourse,
                  meta:{
                      title:'审核课程发布'
                  }
              },
              {
                  path:'/studyResource',
                  name:'studyResource',
                  component:studyResource,
                  meta:{
                      title:'学习资源管理'
                  }
              },
              {
                  path:"/classroom",
                  name:'classroom',
                  component:classroom,
                  meta:{title:"教学课堂信息列表"}
              },
              {
                  path:"/classList",
                  name:'classList',
                  component:classList,
                  meta:{title:"课程信息列表"}
              },
              {
                  path:"/courseOutline",
                  name:'courseOutline',
                  component:courseOutline,
                  meta:{title:"课程大纲信息列表"}
              },
              {
                  path:"/question",
                  name:'question',
                  component:question,
                  meta:{title:"在线讨论信息列表"}
              },
              {
                  path:"/reply",
                  name:'reply',
                  component:reply,
                  meta:{title:"在线讨论回复列表"}
              },
              {
                  path:"/homework",
                  name:'homework',
                  component:homework,
                  meta:{title:"作业信息列表"}
              },
              {
                  path:"/submission",
                  name:'submission',
                  component:submission,
                  meta:{title:"提交作业列表"}
              },

              {
                  path:'/courseList',
                  name:'课程信息列表',
                  component:courseList,
                  meta:{title:'课程信息列表'}
              },
              {
                  path:'/score',
                  name:'score',
                  component:score,
                  meta:{title:'学生成绩列表'}
              },
              {
                  path:'/exam',
                  name:'exam',
                  component:exam,
                  meta:{title:'考试信息列表'}
              },
              {
                  path:'/notice',
                  name:'notice',
                  component:notice,
                  meta:{title:'消息通知'}
              },
              // {
              //     path:'/progress',
              //     name:'progress',
              //     component:progress,
              //     meta:{title:"进度"}
              // }

          ]

      },
      //学生页面
      {
          path:'/student',
          name:'StudentHome',
          component:StudentHome,
            meta:{
              title:'学习中心'
            }
      },
      {
          path:'/studentExam',
          name:'StudentExam',
          component:StudentExam,
          meta:{title: "我的考试"}
      },
      {
          path:'/studentHomework',
          name:'StudentHomework',
          component:StudentHomework,
          meta:{title:'我的作业'}
      },
      {
          path:'/studentData',
          name:'StudentData',
          component:StudentData,
          meta:{title: '我的报告'}
      },
      {
          path:'/studentNotice',
          name:'StudentNotice',
          component:StudentNotice,
          meta:{title:"系统通知"}
      },
      {
          path:'/ExamPage/:id',
          name:'ExamPage',
          component:ExamPage,
          meta:{title: "在线考试"}
      },{
          path:'/Dohomework/:id',
          name:'Dohomework',
          component:Dohomework,
          meta:{title:"提交作业"}
      },
      {
          path:'/HomeDetail:id',
          name:'HomeDetail',
          component:HomeDetail,
          meta:{title:'查看作业'}
      },


      //教师页面
      {
          path:'/teacher',
          name:'TeacherHome',
          component:TeacherHome,
          meta:{
              title:'教学中心'
          }
      },
      {
          path:'/AddClassroom',
          name:'AddClassroom',
          component:AddClassroom,
          meta:{
              title:'添加课堂'
          }
      },
      {
          path:'/TeacherExam',
          name:'TeacherExam',
          component:TeacherExam,
          meta:{
              title:'发布考试'
          }
      },
      {
          path:'/TeacherNotice',
          name:'TeacherNotice',
          component:TeacherNotice,
          meta:{
              title:'消息通知'
          }
      },
      {
          path:'/TeacherHomework',
          name:'TeacherHomework',
          component:TeacherHomework,
          meta:{
              title:'发布作业'
          }
      },
      {
          path:'/DataSta',
          name:'DataSta',
          component:DataSta,
          meta:{
              title:'数据统计'
          }
      },
      {
          path:'/AddHomework',
          name:'AddHomework',
          component:AddHomework,
          meta:{
              title:'添加作业'
          }
      },
      {
          path:'/TeacherTest',
          name:'TeacherTest',
          component:TeacherTest,
          meta:{
              title:'考试列表'
          }
      },
      {
          path:'/Correct/:id',
          name:'Correct',
          component:Correct,
          meta:{
              title:'批改作业'
          }
      },
      {
          path:'/AddNotice',
          name:'AddNotice',
          component:AddNotice,
          meta:{
              title:'添加通知'
          }
      },
      {
          path:'/ExamView/:id',
          name:'ExamView',
          component:ExamView,
          meta:{
              title:'查看试卷'
          }
      }
     ]
})

export default router
