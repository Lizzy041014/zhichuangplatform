import request from "./service";

// 获取所有数据
export const getListByStudent = (pageNum,pageSize) => {
    return  request({
        url: '/students/list', // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

//根据性别获取数据
export const getByGender=(gender,pageNum,pageSize)=>{
    return request({
        url:'/students/ByGender',
        method:'get',
        params:{
            gender,
            pageNum,
            pageSize
        }
    })
}

//添加
export const addStudents=(data)=>{
    return request({
        url:'/students/add',
        method:'post',
        data
    })
}

//修改数据
export const updateStudents=(id,data)=>{
    return request({
        url:'/students/add/'+id,
        method:'put',
        data
    })
}


export const deleteStudents=(account)=>{
    return request({
        url:'/students/delete',
        method:'delete',
        params:{
            account
        }
    })
}

