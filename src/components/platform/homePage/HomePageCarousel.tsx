"use client"
import { useState } from 'react';
import Image from 'next/image';

const HomePageCarousel = ({ slides }: { slides: { image: string; text: string }[] }) => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    const goToPreviousSlide = () => {
        const newIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        setCurrentSlideIndex(newIndex);
    };

    const goToNextSlide = () => {
        const newIndex = (currentSlideIndex + 1) % slides.length;
        setCurrentSlideIndex(newIndex);
    };

    return (
        <div className="w-568px h-630px bg-[#FFE6E1] rotate--5.29 rounded-[40px] relative">
            <span className="text-[40px] font-semibold flex justify-center rotate-5.29 pt-[46px] absolute top-0 left-0 right-0">
                {slides[currentSlideIndex].text}
            </span>
            <div className="relative w-300px h-426px mx-auto mt-130px">
                {/*轮播的图片*/}
                <Image src={slides[currentSlideIndex].image} alt={`Slide ${currentSlideIndex}`} width={300} height={426} className="w-300px h-426px rotate-5.29" />
            </div>
            {/*两个箭头的部分*/}
            <div className="flex justify-between absolute bottom-0 left-0 right-0 mb-20px">
                <div onClick={goToPreviousSlide} className="btn btn-circle bg-base-100 rotate-5.29 ml-40px cursor-pointer">
                    <Image src="/images/platform/homePage/Previous.png" alt="previous" width={34} height={34} className="w-34px h-34px" />
                </div>
                <div onClick={goToNextSlide} className="btn btn-circle bg-base-100 rotate-5.29 mr-40px cursor-pointer">
                    <Image src="/images/platform/homePage/Next.png" alt="next" width={34} height={34} className="w-34px h-34px" />
                </div>
            </div>
        </div>
    );
};

export default HomePageCarousel;
