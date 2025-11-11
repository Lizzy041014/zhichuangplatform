import request from "./service";

// 创建试卷
export const createItem = (paper) => {
    return request({
        url: '/items/add',
        method: 'post',
        data: paper
    });
};

//添加选项
export const createOption=(option)=>{
    return request({
        url:'/api/options',
        method:'post',
        data:option
    })
}