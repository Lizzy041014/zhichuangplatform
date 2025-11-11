import request from "./service";

// 获取所有数据
export const getListPaper = (page,size) => {
    return  request({
        url: '/papers/page', // 使用完整的URL路径
        method: 'get',
        params:{
            page,
            size,
        }
    });
}

export const getListByState=(id,page,size)=>{
    return request({
        url:'/papers/state/'+id,
        method:'get',
        params:{
            page,
            size,
        }
    })
}

// 根据ID查询试卷(查询到所有试卷的信息、试卷题目以及对应的选项和答案)
export const getPaperById=(id)=>{
    return request({
        url:'/papers/'+id,
        method:'get'
    })
}

//添加试卷
export const addPaper=(data)=>{
    return request({
        url:'/papers/add',
        method:'post',
        data
    })
}