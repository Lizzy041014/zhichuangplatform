import request from "../front/service";

// 根据id查找作业
export const findHomeworkById = (id) => {
    return request({
        url: `/homework/`+id, // 注意这里使用了模板字符串以插入变量id
        method: 'get'
    });
};

// 通过 homeworkId 查找提交记录
export const getSubmissionsByHomeworkId = (homeworkId) => {
    return request({
        url: `/submissions/getByhomewrok/`+homeworkId,
        method: 'get'
    });
};

// 通过学生 id 查找作业提交记录
export const getSubmissionsByStudentId = (studentId) => {
    return request({
        url: `/submissions/getByStudentId/`+studentId,
        method: 'get'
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

export const getByUsers=(id)=>{
    return request({
        url:'/users/'+id,
        method:'get'
    })
};

// 修改学生成绩
export const updateStudentScore = (id, score) => {
    return request({
        url: `/submissions/score/`+id,
        method: 'patch',
        params: { score } // 使用 params 来传递查询参数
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