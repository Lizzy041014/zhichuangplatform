import request from "./service";

//获取回复的数据列表
export const getReplyAll=(id,page,size)=>{
    return request({
        url:'/replies/question/'+id,
        method:'get',
        params:{
            page,size
        }
    })
}
//获取最新回复
export const postReply=(data)=>{
    return request({
        url:'/replies/',
        method:'post',
        data
    })
}

//获取单个回复
export const getReply=(id)=>{
    return request({
        url:'/replies/'+id,
        method:'get'
    })
}
//获取全部回复者的数据
export const getListReplies=(page,size)=>{
    return request({
        url:'/replies/all',
        method:'get',
        params:{
            page,
            size
        }
    })
}

//更新回复
export const updateReply=(id,data)=>{
    return request({
        url:'/replies/'+id,
        method:'put',
        data
    })
}

//删除数据
export const deleteReply=(id)=>{
    return request({
        url:'/replies/'+id,
        method:'delete'
    })
}
