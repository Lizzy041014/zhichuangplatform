import request from "./service";

// 根据 categoryId 查询课程，支持分页
export const getByCategoryId = (categoryId, page = 1, size = 20) => {
    return request({
        url: `/course/BycategoryId/${categoryId}`, // 使用完整的URL路径
        method: 'get',
        params: {
            page,
            size
        }
    });
};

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

// 获取所有数据
export const getListByCourse = (page,size) => {
    return  request({
        url: '/course/list', // 使用完整的URL路径
        method: 'get',
        params:{
            page,
            size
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

export const updateCourse=(id,data)=>{
    return  request({
        url: 'course/update/'+id, // 使用完整的URL路径
        method: 'put',
        data
    });
}

export const updateByCheckStatus=(id,checkStatus)=>{
    return  request({
        url: 'course/updateByStatus/'+id, // 使用完整的URL路径
        method: 'put',
        params:{checkStatus}
    });
}


export const deleteCourse=(id)=>{
    return  request({
        url: 'course/delete'+id, // 使用完整的URL路径
        method: 'delete',
    });
}
