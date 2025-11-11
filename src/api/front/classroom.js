import request from "./service";

//创建课堂
export const postClassroom=(data)=>{
    return request({
        url:'/classrooms/add',
        method:'post',
        data
    })
}

//删除课堂
export const deleteClassroom=(id)=>{
    return request({
        url:'/classrooms/'+id,
        method:'delete',

    })
}

//更新修改课堂
export const updateClassroom=(id,data)=>{
    return request({
        url:'/classrooms/'+id,
        method:'put',
        data
    })
}


//获取单个课堂
export const getClassroom=(id)=>{
    return request({
        url:'/classrooms/'+id,
        method:'get'
    })
}

//分页获取课堂列表
export const getClassroomList=()=>{
    return request({
        url:'/classrooms/list',
        method:'get'
    })
}

//不分页获取课堂列表
export const getClassroomAll=(page,size)=>{
    return request({
        url:'/classrooms/all',
        method:'get',
        params:{
            page,size
        }
    })
}

//根据状态获取课堂
export const getClassroomByStatus=(id,page,size)=>{
    return request({
        url:'/classrooms/status/'+id,
        method:'get',
        params:{
            page,size
        }
    })
}

//根据状态修改课堂

export const updateClassroomByStatus=(id,state)=>{
    return request({
        url:'/classrooms/status/'+id+'/'+state,
        method:'put'
    })
}

export const enrollClassroom=( classroomId,studentId,inviteCode)=>{
    return request({
        url:'/classrooms/enroll',
        method:'post',
        params:{
            classroomId,studentId,inviteCode
        }
    })
}


export const getByInvitationCode=(code)=>{
    return request({
        url:'/classrooms/invitationCode',
        method:'get',
        params:{
            code
        }
    })
}

//模糊查询
export const getByClassroom=(name)=>{
    return request({
        url:'/classrooms/byClassroomName',
        method:'get',
        params:{
            name
        }
    })
}