import request from "./service";

//不需要分页查询数据
export const addRecord=(data)=>{
    return request({
        url:'/records',
        method:'post',
        data
    })
}