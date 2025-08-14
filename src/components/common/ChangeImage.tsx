import Image from "next/image";
import { useState, useEffect } from "react";
import "./style.css";
import personalCircleCourseStore from "@/stores/circle/personalCircle/PersonalCircleCourseStore";

const ChangeImage = (imageUrl: string, setImageUrl: any) => {
    const [zoomLevel, setZoomLevel] = useState(300); // 初始缩放级别为300%

    const [img, setImg] = useState(imageUrl); // 图片地址
    useEffect(() => {
        setImg(imageUrl); // 监听 imageUrl 变化时更新 img 状态
    }, [imageUrl]);

    // todo : 虚假效果，还需完善
    const handleZoomChange = (e: any) => {
        const newZoomLevel = parseInt(e.target.value, 10);
        setZoomLevel(newZoomLevel);
    };

    const imageSize = 200 * (zoomLevel / 100); // 根据缩放级别计算新的图片尺寸

    const handleFileUpload = (e: any) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            // 在这里执行上传文件后的逻辑，比如显示文件名或预览图
            console.log("选中的文件：", selectedFile);
        }

        // todo：上传文件到服务器返回url
        const imageUrl = "/images/community/circle/CourseCard.png";
        setImg(imageUrl);
    };

    useEffect(() => {
        if (personalCircleCourseStore.isChangeCourseBanner) {
            console.log(img);

            setImageUrl(img);
        }
    }, [img, setImageUrl]);

    useEffect(() => {
        if (personalCircleCourseStore.isChangeCourseImage) {
            setImageUrl(img);
        }
    }, [img, setImageUrl]);

    return (
        <div className="w-full flex flex-col items-center justify-center">
            <div className="image-container w-480px h-166px relative overflow-hidden">
                <Image
                    src={img}
                    alt="Ryzz Logo"
                    width={imageSize}
                    height={imageSize}
                    className="absolute top-50% left-50% -translate-x-1/2 -translate-y-1/2"
                />
            </div>
            <div className="flex w-full mt-24px items-center justify-center">
                <button
                    onClick={() => setZoomLevel(zoomLevel - 10)}
                    className="w-20px h-20px i-my-icons-zoom_out mr-4px"
                ></button>
                <div>
                    <input
                        type="range"
                        min="100"
                        max="450"
                        value={zoomLevel}
                        onChange={handleZoomChange}
                    />
                </div>
                <button
                    onClick={() => setZoomLevel(zoomLevel + 10)}
                    className="w-20px h-20px i-my-icons-enlarge ml-4px"
                ></button>
            </div>
            <input
                type="file"
                id="courseImage"
                className="hidden" // 隐藏原生的文件选择输入框
                onChange={(e) => handleFileUpload(e)}
            />
            <button className="w-116px h-28px mt-33px border-1px border-primary text-primary font-500 lh-normal text-sm">
                <label htmlFor="courseImage">重新上传</label>
            </button>
        </div>
    );
};

export default ChangeImage;
