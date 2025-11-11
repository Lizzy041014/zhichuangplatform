import request from "./service";

// 获取一级菜单对应的全部数据
export const getPId= (id) => {
    return  request({
        url: '/course/PId/'+id, // 使用完整的URL路径
        method: 'get',
    });
}



//获取二级菜单的全部数据
export const getByAllByCId= (id) => {
    return  request({
        url: '/course/CoursesId/getByAllByCId', // 使用完整的URL路径
        method: 'get',
        params:{
           name:id
        }
    });
}

//对应的自学
export const getByAllByIsSelf= (name) => {
    return  request({
        url: '/CoursesId/getByAllByIsSelf', // 使用完整的URL路径
        method: 'get',
        name
    });
}
//对应的最热
export const getByAllByIsHot= (name) => {
    return  request({
        url: '/CoursesId/getByAllByIsHot', // 使用完整的URL路径
        method: 'get',
        name
    });
}
//对应的最新
export const getByAllByIsNews= (name) => {
    return  request({
        url: '/CoursesId/getByAllByIsNews', // 使用完整的URL路径
        method: 'get',
        name
    });
}

//获取全部课程的子类
export const getByAllByCoursesAll= () => {
    return  request({
        url: '/CoursesAll/getAll', // 使用完整的URL路径
        method: 'get',
    });
}

//自学
export const getCoursesAllIsSelf= () => {
    return  request({
        url: '/CoursesAll/getByIsSelf', // 使用完整的URL路径
        method: 'get',
    });
}



