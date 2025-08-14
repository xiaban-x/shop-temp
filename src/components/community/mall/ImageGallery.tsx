// pages/index.js
import React, { useState } from 'react';
import Image from "next/image";
import {ImageGalleryClass} from "@/app/[locale]/community/mall/[list]/detail/page";
import {usePathname} from "next/navigation";


const ImageGallery = (imageGalleryData:ImageGalleryClass) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showIcons,setShowIcons] = useState(false);
    const images = imageGalleryData.images;
    const visibleImages = Array.from({ length: 6 }, (_, i) => {
        const index = (currentIndex + i + 1) % images.length;
        return images[index];
    });
    const pathname = usePathname();
    const showNextImage = () => {
        const nextIndex = (currentIndex + 1) % images.length;
        setCurrentIndex(nextIndex);
    };

    const showPreImage = () => {
        const nextIndex = (currentIndex - 1 + images.length) % images.length;
        setCurrentIndex(nextIndex);
    };

    return (
        <div className="flex flex-col items-center"
             onMouseEnter={() => {
                 setShowIcons(true);
             }}
             onMouseLeave={() => {
                 setShowIcons(false);
             }}>
            <div className={"relative"}>
                <Image
                    src={images[currentIndex]}
                    alt={`Image ${currentIndex + 1}`}
                    width={718}
                    height={375}
                />
                {
                    showIcons && <button onClick={showPreImage} className={"absolute top-50% left-16px w-49px h-49px bg-transparent btn btn-sm btn-ghost rounded-full p0"}>
                        <Image
                            src={"/images/community/mall/PreviousImage.png"}
                            alt={"PreviousImage"}
                            width={49}
                            height={49}
                        />
                    </button>
                }
                {
                    showIcons && <button onClick={showNextImage} className={"absolute top-50% right-16px w-49px h-49px bg-transparent btn btn-sm btn-ghost rounded-full p0"}>
                        <Image
                            src={"/images/community/mall/NextImage.png"}
                            alt={"PreviousImage"}
                            width={49}
                            height={49}
                        />
                    </button>
                }
                {
                    showIcons && <div className={"absolute bottom-13px right-16px "}>
                        {
                            pathname.includes("mall") && <div className={"w-122px h-32px flex justify-center items-center border-0.5 rounded-5px border-#9B9B9B bg-#FBFBFB text-#999 mb-8px"}>
                                ID:12312312
                            </div>
                        }
                        <div className={"btn btn-sm p0 w-122px h-32px flex justify-center items-center border-0.5 rounded-5px border-#9B9B9B bg-#FBFBFB text-#999 fw-300"}>
                            <span className={"w-12.3px h-12px i-my-icons-star_999"}></span>
                            <span>收藏该商品</span>
                        </div>
                    </div>
                }
            </div>
            <div className="flex space-x-12px mt-16px">
                {visibleImages.map((image, index) => (
                    <Image
                        key={index}
                        src={image}
                        alt={`Image ${currentIndex + index + 2}`}
                        width={109}
                        height={56.8}
                        className={"rounded-3px"}
                    />
                ))}
            </div>

            <div className="flex mt-4 space-x-4">
            </div>
        </div>
    );
};

export default ImageGallery;
