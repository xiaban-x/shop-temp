// LanguageSelector.js
"use client"
import { useState } from 'react';
import {usePathname, useRouter} from 'next/navigation';

const LanguageSelector = () => {
    const router = useRouter();
    const pathname = usePathname()
    const [selectedLanguage, setSelectedLanguage] = useState(pathname.slice(1,3));

    const handleLanguageChange = (event:any) => {
        const selectedValue = event.target.value;
        setSelectedLanguage(selectedValue);
        // 根据选项值进行路由导航
        router.push(`${pathname.replace(/(zh|en)/,selectedValue)}`)
    };

    return (
        <select
            className="border-0 rounded-md transition-colors text-16px text-[#000] bg-transparent"
            defaultValue={selectedLanguage}
            onChange={handleLanguageChange}
        >
            <option value="zh">简体中文</option>
            <option value="en">English</option>
        </select>
    );
};

export default LanguageSelector;
