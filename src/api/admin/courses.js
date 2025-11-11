import request from "./service";

// 获取所有数据
export const getListByCourses = (pageNum,pageSize) => {
    return  request({
        url: '/courses/lists', // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}
//获取总数量

export const getTotalByCourses=()=>{
    return request({
        url:'/courses/getTotal',
        method:'get'
    })
}

//根据性别获取数据
export const getByPId=(id,pageNum,pageSize)=>{
    return request({
        url:'/courses/getByPId',
        method:'get',
        params:{
            id,
            pageNum,
            pageSize
        }
    })
}


export const getByPIdTotle=(id)=>{
    return request({
        url:'/courses/getByPIdTotle/'+id,
        method:'get',
    })
}

export const addCourses=(data)=>{
    return request({
        url:'/courses/add',
        method:'post',
       data
    })
}

export const updateCourses=(id,data)=>{
    return request({
        url:'/courses/update/'+id,
        method:'put',
        data
    })
}

export const deleteCourses=(name)=>{
    return request({
        url:'/courses/delete',
        method:'delete',
        params:{
            name
        }
    })
}


export const getCourseHot=(id,page,size)=>{
    return request({
        url:'/courses/getByisHot'+id,
        method:'get',
        params:{
            page,
            size
        }
    })
}