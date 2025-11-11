import request from "./service";

// 创建课程大纲
export const createCourseOutline = (data) => {
    return request({
        url: '/courseoutlines',
        method: 'post',
        data
    });
};

// 通过id查询课程大纲
export const getCourseOutlineById = (id) => {
    return request({
        url: `/courseoutlines/`+id,
        method: 'get'
    });
};

// 修改课程大纲
export const updateCourseOutline = (id, data) => {
    return request({
        url: `/courseoutlines/`+id,
        method: 'put',
        data
    });
};

// 删除课程大纲
export const deleteCourseOutline = (id) => {
    return request({
        url: `/courseoutlines/`+id,
        method: 'delete'
    });
};

// 通过pid查询所有子元素数据（分页）
export const getChildrenByPid = (pid, page = 0, size = 20) => {
    return request({
        url: `/courseoutlines/children/`+pid,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 查询所有子元素数据
export const getAllChildrenByPid = (pid) => {
    return request({
        url: `/courseoutlines/allchildren/`+pid,
        method: 'get'
    });
};

// 分页查询所有课程大纲
export const getAllCourseOutlines = (page = 0, size = 20) => {
    return request({
        url: `/courseoutlines/all`,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 分页查询课程大纲条目
export const getCourseOutlinesByCourseId = (courseId, page = 0, size = 20) => {
    return request({
        url: `/courseoutlines/byCourseId/`+courseId,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 获取所有课程大纲条目
export const getByCourseIdFind = (courseId) => {
    return request({
        url: `/courseoutlines/getByCourseId/`+courseId,
        method: 'get'
    });
};