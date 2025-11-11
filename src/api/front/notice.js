import request from "./service";

export const getListNotice=(page,size)=>{
    return request({
        url:'/notices/list',
        method:'get',
        params:{
            page,size
        }
    })
}

export const updateReadStatus=(id,readStatus)=>{
    return request({
        url:'/notices/readStatus/'+id,
        method:'put',
        params:{
            readStatus
        }
    })
}
//进行删除
export const deleteNotice=(id)=>{
    return request({
        url:'/notices/'+id,
        method:'delete',
    })
}
