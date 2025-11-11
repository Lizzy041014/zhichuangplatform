import request from "./service";

// 创建通知
export const addNotice = (notice) => {
    return request({
        url: '/notices',
        method: 'post',
        data: notice
    });
};

// 删除通知
export const deleteNotice = (id) => {
    return request({
        url: `/notices/${id}`,
        method: 'delete'
    });
};

// 更新通知已读状态
export const updateReadStatus = (id, readStatus) => {
    return request({
        url: `/notices/readStatus/${id}`,
        method: 'put',
        params: { readStatus }
    });
};

// 根据类型和已读状态获取通知列表
export const getNoticesByTypeAndReadStatus = (type, readStatus) => {
    return request({
        url: '/notices',
        method: 'get',
        params: { type, readStatus }
    });
};

// 分页查询通知类型
export const getNoticesPageByType = (page = 1, size = 10, type) => {
    return request({
        url: '/notices/ByType/page',
        method: 'get',
        params: { page, size, type }
    });
};

// 分页查询通知是否已读状态
export const getNoticesPageByStatus = (page = 1, size = 10, readStatus) => {
    return request({
        url: '/notices/ByStatus/page',
        method: 'get',
        params: { page, size, readStatus }
    });
};

// 查询所有通知（分页）
export const getAllNotices = (page = 1, size = 10) => {
    return request({
        url: '/notices/list',
        method: 'get',
        params: { page, size }
    });
};