import request from "./service";

// 获取教学课堂的所有资源
export const getTeacherCourse= (page,size) => {
    return  request({
        url: '/course/teacherCourse', // 使用完整的URL路径
        method: 'get',
        params:{
            page,
            size
        }
    });
}
