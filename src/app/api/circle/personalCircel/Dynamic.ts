import { useState, useEffect } from 'react';

class DynamicPublishStatus {
    private static publishStatus: boolean = false;

    private constructor() {} // 私有构造函数，防止类在外部被实例化

    public static getData(): boolean {
        return DynamicPublishStatus.publishStatus;
    }

    public static setData(data: boolean): void {
        DynamicPublishStatus.publishStatus = data;
    }
}

const useGetDynamicPublishStatus = () => {

    const togglePublishStatus = (isPublish: boolean) => {
        DynamicPublishStatus.setData(isPublish)
        return DynamicPublishStatus.getData()
    };

    const getPublish = () : boolean => {
        return DynamicPublishStatus.getData()
    }
    return { togglePublishStatus, getPublish };
};

export { useGetDynamicPublishStatus };
