import request from "./service";

// 获取所有数据
export const getListBycate = (pageNum,pageSize) => {
    return  request({
        url: '/category/lists', // 使用完整的URL路径
        method: 'get',
        params:{
            pageSize,
            pageNum,
        }
    });
}

export const updateCategory = (data) => {
    return  request({
        url: '/category/update', // 使用完整的URL路径
        method: 'put',
        data
    });
}

export const getTotalByCategory = () => {
    return  request({
        url: '/category/getTotal', // 使用完整的URL路径
        method: 'get',
    });
}
