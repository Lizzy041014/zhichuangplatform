import request from "./service";

// 获取所有数据
export const getListByTeacher = (pageNum,pageSize) => {
    return  request({
        url: '/teacher/list', // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

//根据性别获取数据
export const getByTeacherGender=(gender,pageNum,pageSize)=>{
    return request({
        url:'/teacher/getByGender',
        method:'get',
        params:{
            gender,
            pageNum,
            pageSize
        }
    })
}

//添加
export const addTeacher=(data)=>{
    return request({
        url:'/teacher/add',
        method:'post',
        data
    })
}

//修改数据
export const updateTeacher=(id,data)=>{
    return request({
        url:'/teacher/update'+id,
        method:'put',
        data
    })
}


export const deleteTeacher=(account)=>{
    return request({
        url:'/students/delete',
        method:'delete',
        params:{
            account
        }
    })
}

