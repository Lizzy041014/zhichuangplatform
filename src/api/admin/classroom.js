import request from "./service";

// 创建课堂
export const createClassroom = (classroom) => {
    return request({
        url: '/classrooms/add',
        method: 'post',
        data: classroom
    });
};

// 删除课堂
export const deleteClassroom = (id) => {
    return request({
        url: `/classrooms/`+id,
        method: 'delete'
    });
};

// 更新课堂信息
export const updateClassroom = (id, classroom) => {
    return request({
        url: `/classrooms/`+id,
        method: 'put',
        data: classroom
    });
};

// 通过 ID 查询课堂
export const getClassroomById = (id) => {
    return request({
        url: `/classrooms/`+id,
        method: 'get'
    });
};

// 获取所有课堂（分页）
export const getAllClassroomsByPage = (page = 1, size = 12) => {
    return request({
        url: '/classrooms/list',
        method: 'get',
        params: { page, size }
    });
};

// 获取所有课堂（不分页）
export const getAllClassrooms = () => {
    return request({
        url: '/classrooms/all',
        method: 'get'
    });
};

// 根据状态查询课堂（分页）
export const getClassroomsByStatus = (status, page = 1, size = 10) => {
    return request({
        url: `/classrooms/status/`+status,
        method: 'get',
        params: { page, size }
    });
};

// 更新课堂状态
export const updateClassroomStatus = (id, status) => {
    return request({
        url: `/classrooms/status/${id}/${status}`,
        method: 'put'
    });
};

// 学生加入课堂
export const enrollStudent = (classroomId, studentId, inviteCode) => {
    return request({
        url: '/classrooms/enroll',
        method: 'post',
        params: { classroomId, studentId },
        data: inviteCode ? { inviteCode } : {}
    });
};

// 通过教师ID查找课堂
export const getClassroomByTeacherId = (teacherId,page,size) => {
    return request({
        url: '/classrooms/teacher/'+teacherId,
        method: 'get',
        params:{page,size}
    });
};