import request from "./service";

// 创建试卷
export const createPaper = (paper) => {
    return request({
        url: '/papers/add',
        method: 'post',
        data: paper
    });
};

// 删除试卷
export const deletePaper = (id) => {
    return request({
        url: `/papers/${id}`,
        method: 'delete'
    });
};

// 更新试卷信息
export const updatePaper = (id, paper) => {
    return request({
        url: `/papers/${id}`,
        method: 'put',
        data: paper
    });
};

// 修改试卷状态（审核）
export const updatePaperState = (id, state) => {
    return request({
        url: `/papers/state/${id}`,
        method: 'patch',
        params: { state }
    });
};

// 获取所有试卷
export const getAllPapers = () => {
    return request({
        url: '/papers/list',
        method: 'get'
    });
};

// 分页获取所有试卷
export const getPapersByPage = (page = 1, size = 10) => {
    return request({
        url: '/papers/page',
        method: 'get',
        params: { page, size }
    });
};

// 根据状态分页查询试卷
export const getPapersByState = (state, page = 1, size = 10) => {
    return request({
        url: `/papers/state/${state}`,
        method: 'get',
        params: { page, size }
    });
};

// 根据ID查询试卷
export const getPaperById = (id) => {
    return request({
        url: `/papers/${id}`,
        method: 'get'
    });
};

// 根据课堂ID查询试卷
export const getPapersByClassroomId = (classroomId, page = 1, size = 10) => {
    return request({
        url: `/papers/classroom/${classroomId}`,
        method: 'get',
        params: { page, size }
    });
};