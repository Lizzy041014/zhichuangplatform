import request from "./service";

// 创建或更新成绩
export const createOrUpdateScore = (score) => {
    return request({
        url: '/scores',
        method: 'post',
        data: score
    });
};

// 获取单个成绩信息
export const getScoreById = (id) => {
    return request({
        url: `/scores/${id}`,
        method: 'get'
    });
};

// 删除成绩
export const deleteScore = (id) => {
    return request({
        url: `/scores/${id}`,
        method: 'delete'
    });
};

// 分页查询通过 PaperId
export const findScoresByPaperId = (paperId, page = 1, size = 20) => {
    return request({
        url: `/scores/paper/${paperId}`,
        method: 'get',
        params: { page, size }
    });
};

// 分页查询通过 StudentId
export const findScoresByStudentId = (studentId, page = 1, size = 20) => {
    return request({
        url: `/scores/student/${studentId}`,
        method: 'get',
        params: { page, size }
    });
};

// 修改特定记录的分数
export const updateScoreById = (id, newScore) => {
    return request({
        url: `/scores/${id}/updateScore`,
        method: 'put',
        params: { newScore }
    });
};

// 分页查询所有分数
export const getAllScores = (page = 1, size = 20) => {
    return request({
        url: '/scores/list',
        method: 'get',
        params: { page, size }
    });
};