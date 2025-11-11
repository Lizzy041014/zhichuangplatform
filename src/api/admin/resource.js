import request from "./service";

// 创建新资源
export const createResource = (data) => {
    return request({
        url: '/resources',
        method: 'post',
        data
    });
};

// 获取单个资源
export const getResourceById = (id) => {
    return request({
        url: `/resources/`+id,
        method: 'get'
    });
};

// 获取指定大纲下的所有资源（分页）
export const listResourcesByOutlineId = (outlineId, page = 1, size = 10) => {
    return request({
        url: `/resources/outline/`+outlineId,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 更新资源信息
export const updateResource = (id, data) => {
    return request({
        url: `/resources/`+id,
        method: 'put',
        data
    });
};

// 删除资源
export const deleteResource = (id) => {
    return request({
        url: `/resources/`+id,
        method: 'delete'
    });
};

// 根据类型获取资源列表（分页）
export const listResourcesByType = (type, page = 1, size = 20) => {
    return request({
        url: `/resources/type/`+type,
        method: 'get',
        params: {
            page,
            size
        }
    });
};

// 获取所有资源（分页）
export const listAllResources = (page = 1, size = 20) => {
    return request({
        url: '/resources/list',
        method: 'get',
        params: {
            page,
            size
        }
    });
};