import "@/app/[locale]/globals.css";
import { notFound } from 'next/navigation';
// import {Inter} from 'next/font/google';
import { unstable_setRequestLocale } from 'next-intl/server';
import { StoreWrapper } from "@/components/StoreContext";


// const inter = Inter({subsets: ['latin']});
const locales = ['zh', 'en'];
// @ts-ignore
export default function LocaleLayout({ children, params: { locale } }) {
    // Validate that the incoming `locale` parameter is valid
    if (!locales.includes(locale as any)) notFound();
    unstable_setRequestLocale(locale);
    return (
        <html lang={locale} data-theme="myTheme">
            <body>
                <StoreWrapper>
                    {children}
                </StoreWrapper>
            </body>
        </html>
    );
}
