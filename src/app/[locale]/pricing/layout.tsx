import "../globals.css";
// import {Inter} from 'next/font/google';
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { useTranslations } from 'next-intl';
import NavSecondaryEncapsulation from "@/components/common/NavSecondaryEncapsulation";
import PlatformTitleAndNav from "@/components/common/PlatformTitleAndNav";

// const inter = Inter({subsets: ['latin']});
// @ts-ignore
export default function pricingLayout({ children, params: { locale } }) {

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const t = useTranslations('homePage');

    return (
        <html lang={locale} data-theme="myTheme">
            <body>
                <div>
                    <PlatformTitleAndNav></PlatformTitleAndNav>
                    <div className={"hidden flex-col md:flex justify-center items-center  mb-12px"}>
                        <NavSecondaryEncapsulation></NavSecondaryEncapsulation>
                        <Breadcrumbs></Breadcrumbs>
                    </div>
                    <div className={"hidden flex-col md:flex justify-center items-center  mb-12px"}>
                        <div className='w-1100px mt-100px'>
                            <div className={'text-2xl'}>
                                {t('digitalGoods')}
                            </div>
                            {children}
                        </div>

                    </div>

                </div>
            </body>
        </html>
    );
}
