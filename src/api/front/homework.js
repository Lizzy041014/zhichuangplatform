import request from "./service";

//不需要分页查询数据
export const getListHomework=(page,size)=>{
    return request({
        url:'/homework/page',
        method:'get',
        params:
        page,size
    })
}

export  const getListByStatusHomework=(id,page,size)=>{
    return request({
        url:"/homework/statePage/"+id,
        method:'get',
        params:{
            page,size
        }
    })
}

export const getHomeworkById=(id)=>{
    return request({
        url:'/homework/'+id,
        method:'get',
    })
}

//提交作业
export const submitHomework=(data)=>{
    return request({
        url:'/submissions',
        method:'post',
        data
    })
}

//根据作业id显示作业的提交详情
export const submitHomeworkDetail=(id)=>{
    return request({
        url:'/submissions/getByhomewrok/'+id,
        method:'get',
    })
}

//通过学生获取作业的提交情况
export const submitHomeworkStudent=(id)=>{
    return request({
        url:'/submissions/getByStudentId/'+id,
        method:'get',
    })
}