import request from "./service";

//不需要分页查询数据
export const login=(data)=>{
    return request({
        url:'/users/login',
        method:'post',
        data
    })
}
// 获取所