import request from "./service";

//获取回复的数据列表
export const addScores=(data)=>{
    return request({
        url:'/scores',
        method:'post',
        data
    })
}

// 根据学生id查询学生数据
export const getScoreByStudentId=(id,page,size)=>{
    return request({
        url:'/scores/student/'+id,
        method:'get',
        params:{
            page,size
        }
    })
}