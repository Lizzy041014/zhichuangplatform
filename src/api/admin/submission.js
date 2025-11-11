import request from "./service";

// 添加提交
export const addSubmission = (submission) => {
    return request({
        url: '/submissions',
        method: 'post',
        data: submission
    });
};

// 删除提交
export const deleteSubmission = (id) => {
    return request({
        url: `/submissions/`+id,
        method: 'delete'
    });
};

// 更新提交（全部字段）
export const updateSubmission = (submission) => {
    return request({
        url: '/submissions/update',
        method: 'put',
        data: submission
    });
};

// 修改 submitStatus 状态
export const updateSubmitStatus = (id, submitStatus) => {
    return request({
        url: `/submissions/submitStatus/`+id,
        method: 'patch',
        params: { submitStatus }
    });
};

// 修改 gradeStatus 状态
export const updateGradeStatus = (id, gradeStatus) => {
    return request({
        url: `/submissions/gradeStatus/`+id,
        method: 'patch',
        params: { gradeStatus }
    });
};

// 获取所有提交（分页）
export const getAllSubmissionsByPage = (page, size) => {
    return request({
        url: '/submissions',
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 获取所有提交（不分页）
export const getAllSubmissions = () => {
    return request({
        url: '/submissions/list',
        method: 'get'
    });
};

// 通过 ID 查询提交
export const getSubmissionById = (id) => {
    return request({
        url: `/submissions/`+id,
        method: 'get'
    });
};

// 根据 submitStatus 查询提交（分页）
export const getSubmissionsBySubmitStatusPage = (submitStatus, page, size) => {
    return request({
        url: '/submissions/submitStatus',
        method: 'get',
        params: {
            submitStatus,
            page,
            size
        }
    });
};

// 根据 submitStatus 查询提交（不分页）
export const getSubmissionsBySubmitStatus = (submitStatus) => {
    return request({
        url: '/submissions/submitStatus/all',
        method: 'get',
        params: { submitStatus }
    });
};

// 根据 gradeStatus 查询提交（分页）
export const getSubmissionsByGradeStatusPage = (gradeStatus, page, size) => {
    return request({
        url: '/submissions/gradeStatus',
        method: 'get',
        params: {
            gradeStatus,
            page,
            size
        }
    });
};

// 根据 gradeStatus 查询提交（不分页）
export const getSubmissionsByGradeStatus = (gradeStatus) => {
    return request({
        url: '/submissions/gradeStatus/all',
        method: 'get',
        params: { gradeStatus }
    });
};