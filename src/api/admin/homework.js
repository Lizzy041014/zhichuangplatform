import request from "./service";

// 创建作业
export const createHomework = (homework) => {
    return request({
        url: '/homework/add',
        method: 'post',
        data: homework
    });
};

// 查找所有作业不分页
export const findAllHomework = () => {
    return request({
        url: '/homework/list',
        method: 'get'
    });
};

// 分页查找所有作业
export const findAllHomeworkByPage = (page = 1, size = 10) => {
    return request({
        url: '/homework/page',
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 根据state查询不分页
export const findHomeworkByState = (state) => {
    return request({
        url: `/homework/state/`+state,
        method: 'get'
    });
};

// 根据state查询分页
export const findHomeworkByStatePage = (state, page = 1, size = 10) => {
    return request({
        url: `/homework/statePage/`+state,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 根据classroomId查询不分页
export const findHomeworkByClassroom = (classroom) => {
    return request({
        url: `/homework/classroom/`+classroom,
        method: 'get'
    });
};

// 根据classroomId查询分页
export const findHomeworkByClassroomPage = (classroomId, page = 1, size = 10) => {
    return request({
        url: `/homework/classroomPage/`+classroomId,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 更新state
export const updateHomeworkState = (id, state) => {
    return request({
        url: `/homework/state/`+id,
        method: 'put',
        params: { state }
    });
};

// 修改content和answer
export const updateHomeworkContentAndAnswer = (id, content, answer) => {
    return request({
        url: `/homework/ContentAnswer/`+id,
        method: 'put',
        params: {
            content,
            answer
        }
    });
};

// 删除作业
export const deleteHomework = (id) => {
    return request({
        url: `/homework/${id}`,
        method: 'delete'
    });
};