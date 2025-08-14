// import {Inter} from 'next/font/google';
import Image from "next/image";
import React from "react";

// const inter = Inter({subsets: ['latin']});
// @ts-ignore
export default function platformLayout({ children, params: { locale } }) {
    return (
        <html lang={locale} data-theme="myTheme" className='bg-[#EDEDED]'>
            <body>
                <div className={"h-full w-full"}>
                    <div className="pl-41px pt-22px pb-24px">
                        <Image src="/images/login/logoNew.svg" width={88} height={50} alt="image" />
                    </div>
                    <div>
                        {children}
                    </div>
                </div>
            </body>
        </html>
    );
}
