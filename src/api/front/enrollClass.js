import request from "./service";

//加入课堂
export const addClassroom=(data)=>{
    return request({
        url:'/studentEnrollments/add',
        method:'post',
        data
    })
}
//将学生移出课堂
export const deleteClassroom=(id)=>{
    return request({
        url:'/studentEnrollments/'+id,
        method:'delete'
    })
}
//修改学生的加入课堂
export const updateClassroom=(id,data)=>{
    return request({
        url:'/studentEnrollments/'+id,
        method:'put',
        data
    })
}
//获取学生单个的加入课堂列表
export const getStudentEnrollmentById=(id)=>{
    return request({
        url:'/studentEnrollments/'+id,
        method:'get',
    })
}
//通过课堂来获取加入课堂内学生
export const getStudentByClassroomPage=(id,page,size)=>{
    return request({
        url:'/studentEnrollments/classroom/'+id,
        method:'get',
        params:{
            page,size
        }
    })
}
//不分页获取课堂来获取加入课堂内学生
export const getStudentByClassroom=(id)=>{
    return request({
        url:'/studentEnrollments/classroom/all/'+id,
        method:'get'
    })
}

//通过学生id获取课堂
export const getStudentByStudent=(id)=>{
    return request({
        url:'/studentEnrollments/studentId/'+id,
        method:'get',
    })
}