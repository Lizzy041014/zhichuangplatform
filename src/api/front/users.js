import request from "./service";

//不需要分页查询数据
export const getByUsers=(id)=>{
    return request({
        url:'/users/'+id,
        method:'get'
    })
}

//获取所有的用户
export  const getListUser=()=>{
    return request({
        url:'/users/list',
        method:'get'
    })
}


export  const createUser=(data)=>{
    return request({
        url:'/users/add',
        method:'post',
        data
    })
}
