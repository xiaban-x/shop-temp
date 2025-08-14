import React from 'react';
import Image from "next/image";

const ModelModal = ({isOpen, handleClose, children}: any) => {
    // console.log(isOpen);
    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-50 z-101">
            <div className="bg-base-100 rounded-15px relative">
                <Image
                    src={"/images/community/mall/CloseModal.png"}
                    alt={"close"}
                    width={27}
                    height={27}
                    className="absolute top-31px right-37.5px cursor-pointer"
                    onClick={handleClose}
                ></Image>
                {children}
            </div>
        </div>
    );
};

export default ModelModal;
