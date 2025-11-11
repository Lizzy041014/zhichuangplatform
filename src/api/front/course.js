import request from "./service";

//获取单个数据
export const getByCourseId=(id)=>{
    return request({
        url:'/course/getById/'+id,
        method:'get',
    })
}


//不需要分页查询数据
export const getListAll=()=>{
    return request({
        url:'/course/listAll',
        method:'get'
    })
}
// 获取所有数据
export const getList = (page,size) => {
    return  request({
        url: '/course/list', // 使用完整的URL路径
        method: 'get',
        params:{
           page,
           size
        }
    });
}

export const getByTeacherId= (id,pageNum,pageSize) => {
    return  request({
        url: '/course/getByTeacherId/'+id, // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

export const getByCoursesId= (id,pageNum,pageSize) => {
    return  request({
        url: '/course/getByCoursesId/'+id, // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

export const getByisSelf= (id,pageNum,pageSize) => {
    return  request({
        url: '/course/getByCoursesId/'+id, // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

//根据pid
export const getByCategoryIdCourse=(id)=>{
    return request({
        url:'/course/PId/'+id,
        method:'get',
    })
}


export const getByisHot= (id,pageNum,pageSize) => {
    return  request({
        url: '/course/getByisHot/'+id, // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

export const getBycheckStatus= (id,pageNum,pageSize) => {
    return  request({
        url: '/course/getBycheckStatus/'+id, // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

export const getBystatus= (status,pageNum,pageSize) => {
    return  request({
        url: '/course/getBystatus', // 使用完整的URL路径
        method: 'get',
        params:{
            status,
            pageSize,
            pageNum,
        }
    });
}


export const addCourse=(data)=>{
    return  request({
        url: 'course/add', // 使用完整的URL路径
        method: 'post',
       data
    });
}

export const updateCourse=(data)=>{
    return  request({
        url: 'course/update', // 使用完整的URL路径
        method: 'put',
        data
    });
}


export const deleteCourse=(id)=>{
    return  request({
        url: 'course/delete'+id, // 使用完整的URL路径
        method: 'delete',
    });
}


export const bycourseName=(name,offset,size)=>{
    return request({
        url:'course/courseName',
        method:'get',
        params:{
            name,offset,size
        }
    })
}