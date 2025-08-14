"use client"
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface CarouselData {
    image: string;
    label: string;
}

interface CarouselRyzzProps {
    carouselData: CarouselData[];
}

const CarouselRyzz: React.FC<CarouselRyzzProps> = ({ carouselData }) => {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [isAnimating, setIsAnimating] = useState<boolean>(false);
    const [isTextAnimating, setIsTextAnimating] = useState<boolean>(false);
    const [timer, setTimer] = useState<NodeJS.Timeout>();

    const nextSlide = () => {
        setIsAnimating(true);
        setIsTextAnimating(true);
        setTimeout(() => {
            setActiveIndex((prevIndex) =>
                prevIndex === carouselData.length - 1 ? 0 : prevIndex + 1
            );
            setIsAnimating(false);
            setIsTextAnimating(false);
        }, 500); // 设置与动画时长匹配的时间
    };

    const startTimer = () => {
        const interval = setInterval(nextSlide, 3000);
        setTimer(interval);
    };

    const resetTimer = () => {
        if (timer) {
            clearInterval(timer);
        }
        startTimer();
    };

    useEffect(() => {
        startTimer();

        return () => {
            if (timer) {
                clearInterval(timer);
            }
        };
    }, []);

    const handleManualSlide = (index: number) => {
        setIsAnimating(true);
        setIsTextAnimating(true);
        setTimeout(() => {
            setActiveIndex(index);
            setIsAnimating(false);
            setIsTextAnimating(false);
            resetTimer(); // 手动切换后重新启动计时器
        }, 500);
    };

    const currentSlide = carouselData[activeIndex];

    return (
        <div className="flex flex-col items-center justify-center">
            <div className="">
                <div className={`flex justify-center items-center bg-transparent bg-opacity-75 text-base-302 text-[20px] leading-[68px] transition-opacity duration-500 ${
                    isTextAnimating ? 'opacity-0' : 'opacity-100'
                }`}>
                    <div>{currentSlide.label}</div>
                </div>
                <Image
                    src={currentSlide.image}
                    alt={`Slide ${activeIndex}`}
                    width={518}
                    height={323}
                    className={`w-518px h-323px object-cover transition-opacity duration-500 ${
                        isAnimating ? 'opacity-0' : 'opacity-100'
                    }`}
                    onLoad={() => {
                        setIsAnimating(false);
                        setIsTextAnimating(false);
                    }}
                />
                <div className="inset-0 flex flex-col justify-between">
                    <div className="flex justify-center space-x-2 p-4">
                        {carouselData.map((_, index) => (
                            <button
                                key={index}
                                className={`w-68px h-8px ${
                                    activeIndex === index ? 'bg-primary' : 'bg-base-300'
                                }`}
                                onClick={() => handleManualSlide(index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarouselRyzz;
