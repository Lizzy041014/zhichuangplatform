import request from "./service";

//不需要分页查询数据
// 根据ID获取用户信息
export const getByUsers=(id)=>{
    return request({
        url:'/users/'+id,
        method:'get'
    })
}

// 获取所有数据
export const getListByUser = (page,size) => {
    return  request({
        url: '/users/list', // 使用完整的URL路径
        method: 'get',
        params:{
            page,
            size,
        }
    });
}

//添加
export const addUser=(data)=>{
    return request({
        url:'/users/add',
        method:'post',
        data
    })
}

//更新数据
export const updateUser=(id,data)=>{
    return request({
        url:'/users/'+id,
        method:'put',
        data
    })
}

//删除数据
export const deleteUser=(id)=>{
    return request({
        url:'/users/'+id,
        method:'delete',
    })
}

// 登录
export const login = (account, password) => {
    return request({
        url: '/users/login',
        method: 'post',
        params: {
            account,
            password
        }
    });
}

//根据角色ID获取数据
export const getUsersByRoleId=(roleId,pageNum,pageSize)=>{
    return request({
        url:'/users/role/'+roleId,
        method:'get',
        params:{
            pageNum,
            pageSize
        }
    })
}

export const getRoleId=(roleId)=>{
    return request({
        url:'/users/roleId/'+roleId,
        method:'get',
    })
}
