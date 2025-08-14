// import "../../globals.css";
// import {Inter} from 'next/font/google';
import PlatformTitle from "@/components/common/PlatformTitle";


// const inter = Inter({subsets: ['latin']});
// @ts-ignore
export default function SettledLayout({ children, params: { locale } }) {
    return (
        <html lang={locale} data-theme="myTheme">
            <body>
                <div>
                    <PlatformTitle></PlatformTitle>
                    <div className={"fixed top-88px bg-opacity-100 z-101 h-1px w-full border-[#D0D0D0] border-0.5px"}></div>
                    {children}
                </div>


            </body>
        </html>
    );
}
