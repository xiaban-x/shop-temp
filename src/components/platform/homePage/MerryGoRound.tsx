import CarouselRyzz from "@/components/common/CarouselRyzz";
import {useTranslations} from "next-intl";

const MerryGoRound: React.FC = () => {
    const t = useTranslations('homePage')
    const carouselData = [
        {
            image: '/images/platform/homePage/BigCar.png',
            label: t('3dModels'),
        },
        {
            image: '/images/platform/homePage/BigCar.png',
            label: t('3dModels'),
        },
        {
            image: '/images/platform/homePage/BigCar.png',
            label: t('3dModels'),
        },
    ];
    return (
        <CarouselRyzz carouselData={carouselData}></CarouselRyzz>
    );
};

export default MerryGoRound;
