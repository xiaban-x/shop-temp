// import {Inter} from 'next/font/google';
import PlatformTitle from "@/components/common/PlatformTitle";


// const inter = Inter({subsets: ['latin']});
// @ts-ignore
export default function SellerLayout({ children, params: { locale } }) {
    return (
        <html lang={locale} data-theme="myTheme">
            <body>
                <div>
                    <PlatformTitle></PlatformTitle>
                    {children}
                </div>


            </body>
        </html>
    );
}
