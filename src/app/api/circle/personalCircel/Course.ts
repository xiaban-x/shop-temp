import { useState, useEffect } from 'react';

class CoursePublishStatus {
    private static publishStatus: boolean = false;

    private constructor() {} // 私有构造函数，防止类在外部被实例化

    public static getData(): boolean {
        return CoursePublishStatus.publishStatus;
    }

    public static setData(data: boolean): void {
        CoursePublishStatus.publishStatus = data;
    }
}

const useGetCoursePublishStatus = () => {

    const togglePublishStatus = (isPublish: boolean) => {
        CoursePublishStatus.setData(isPublish)
        return CoursePublishStatus.getData()
    };

    const getPublish = () : boolean => {
        return CoursePublishStatus.getData()
    }
    return { togglePublishStatus, getPublish };
};

export { useGetCoursePublishStatus };
