import request from "./service";



//通过id查询课程
export const findById=(id)=>{
    return request({
        url:'/courseoutlines/'+id,
        method:'get'
    })
}

//查询所有子元素(不分页)
export const getAllChilrenByPid=(id)=>{
    return request({
        url:'/courseoutlines/allchildren/'+id,
        method:'get'
    })
}
// 通过pid查询所有数据（分页）/children/{pid}
export const getChildrenByPid=(id,page,size)=>{
    return request({
        url:'/courseoutlines/children/'+id,
        method:'get',
        params:{
            page,size
        }
    })
}



//分页查询所有课程大纲
export const getAllCourseOutlines=(page,size)=>{
    return request({
        url:'/courseoutlines/all',
        method:'get',
        params:{
            page,size
        }
    })
}

//根据CourseId查询所有课程
export const getAllByCourseId=(id)=>{
    return request({
        url:'/courseoutlines/getByCourseId/'+id,
        method:'get'
    })
}

//添加课程大纲
export const getPostCourseoutlines=()=>{
    return request({
        url:'/courseoutlines',
        method:'post',
    })
}

//修改课程大纲
export const updateCourseoutlines=(id,data)=>{
    return request({
        url:'/courseoutlines/'+id,
        method:'get',
        data
    })
}

//删除课程
export const deleteCourselines=(id)=>{
    return request({
        url:'/courseoutlines/'+id,
        method:'delete'
    })
}