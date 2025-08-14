import "../globals.css";
import { notFound } from 'next/navigation';
// import {Inter} from 'next/font/google';
import { unstable_setRequestLocale } from 'next-intl/server';
import PlatformTitle from "@/components/common/PlatformTitle";
import Nav from "@/components/common/Nav";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { useTranslations } from 'next-intl';

// const inter = Inter({subsets: ['latin']});
const locales = ['zh', 'en'];
// @ts-ignore
export default function ShoppingCartLayout({ children, params: { locale } }) {
    // Validate that the incoming `locale` parameter is valid
    if (!locales.includes(locale as any)) notFound();
    unstable_setRequestLocale(locale);

    const t = useTranslations('homePage');

    const dropdownData = [
        {
            label: `${t('model')}`,
            items: [
                { label: 'Model 1', key: '/model' },
                { label: 'Model 2', key: '/model/model1' },
                { label: 'Model 3', key: '/model/model1' },
            ],
        },
        {
            label: `${t('plugin')}`,
            items: [
                { label: 'Plugin 1', key: '/plugin/plugin1' },
                { label: 'Plugin 2', key: '/plugin/plugin1' },
                { label: 'Plugin 3', key: '/plugin/plugin1' },
            ],
        },
        {
            label: `${t('chartletTexture')}`,
            items: [
                { label: 'Plugin 1', key: 'chartlet/chartlet1' },
                { label: 'Plugin 2', key: 'chartlet/chartlet2' },
                { label: 'Plugin 3', key: 'chartlet/chartlet3' },
            ],
        },
        {
            label: `${t('mapDiagram')}`,
            items: [
                { label: 'Plugin 1', key: 'diagram/plugin1' },
                { label: 'Plugin 2', key: 'diagram/plugin2' },
                { label: 'Plugin 3', key: 'diagram/plugin3' },
            ],
        },
        {
            label: `${t('sundry')}`,
            items: [
                { label: 'Plugin 1', key: '/sundry/sundry1' },
                { label: 'Plugin 2', key: '/sundry/sundry2' },
                { label: 'Plugin 3', key: '/sundry/sundry3' },
            ],
        },
        {
            label: `${t('customizedServiceNav')}`,
            items: [
                { label: 'Plugin 1', key: 'customize/customize1' },
                { label: 'Plugin 2', key: 'customize/customize2' },
                { label: 'Plugin 3', key: 'customize/customize3' },
            ],
        },
    ];

    return (
        <html lang={locale} data-theme="myTheme">
            <body>
                <div>
                    <PlatformTitle></PlatformTitle>
                    <div className={"hidden flex-col md:flex justify-center items-center  mb-12px"}>
                        <Nav dropdownData={dropdownData}></Nav>
                        <Breadcrumbs></Breadcrumbs>
                    </div>
                    <div className={"hidden flex-col md:flex justify-center items-center  mb-12px"}>
                        <div className='w-1100px mt-100px'>
                            <div className="flex justify-between">
                                <div className={'text-2xl'}>
                                    我的购物车
                                </div>
                                <div className={'text-2xl'}>
                                    共4件商品
                                </div>
                            </div>
                            <div className="mt-5">
                                {children}
                            </div>
                        </div>

                    </div>

                </div>
            </body>
        </html>
    );
}
