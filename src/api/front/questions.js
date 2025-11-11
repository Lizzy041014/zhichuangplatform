import request from "./service";

//不需要分页查询数据
export const postQuestion=(data)=>{
    return request({
        url:'/questions',
        method:'post',
        data
    })
}
//获取单个数据
export const getQuestion=(id)=>{
    return request({
        url:'/questions/'+id,
        method:'get'
    })
}

export const getQuestionList=(page,size)=>{
    return request({
        url:'/questions/list',
        method:'get',
        params:{
            page,
            size
        }
    })
}
export const getQuestionHotList=(page,size)=>{
    return request({
        url:'/questions/hot',
        method:'get',
        params:{
            page,
            size
        }
    })
}
export const getBytitle=(page,size,title)=>{
    return request({
        url:'/questions/getBytitle',
        method:'get',
        params:{
            page,
            size,
            title
        }
    })
}


export const updateQuestionList=(id,data)=>{
    return request({
        url:'/questions/'+id,
        method:'put',
        data
    })
}

export const deteleQuestionList=(id)=>{
    return request({
        url:'/questions/'+id,
        method:'delete'
    })
}