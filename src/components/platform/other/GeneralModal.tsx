import React from 'react';

const GeneralModal = ({isOpen, children, type}: any) => {
    if (!isOpen) {
        return null;
    }
    const modalClass = ():string => {
        switch(type) {
            // 中号弹窗
            case 1:
                return "w-520px h-420px"
            // 小号弹窗
            case 2:
                return "w-340px h-200px"
            // 竖卡片
            case 3:
                return "w-464px h-292px"
            default:
                return ""
        }
    }
    return (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-50 z-101">
            <div className={"bg-base-100 rounded-3px border border-#D6DDE4 shadow-md relative " + modalClass()}>
                {children}
            </div>
        </div>
    );
};

export default GeneralModal;
