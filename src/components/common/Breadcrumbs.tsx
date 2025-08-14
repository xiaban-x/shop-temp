"use client"
import { Fragment } from 'react';
import Link from 'next/link';
import {usePathname} from "next/navigation"; // Import Link from Next.js for client-side navigation

interface BreadcrumbItem {
    path: string;
    text: string;
}
//想要路由做双语，或者字体不要橙色的就在这里配置
const mappingTable: Record<string, string> = {
    '/zh/platform': '首页',
    '/zh/platform/model': '模型',
    '/zh/platform/plugin': '插件',
    '/zh/platform/material': '贴图与材质',
    '/zh/platform/map': '地图与简图',
    '/zh/platform/sundry': '杂项',
    '/zh/platform/customization': '定制服务',
    '/en/platform': 'Home',
    '/en/platform/model': 'Model',
    '/en/platform/plugin': 'Plugin',
    '/en/platform/material': 'Texture & Material',
    '/en/platform/map': 'Map & Sketch',
    '/en/platform/sundry': 'Miscellaneous',
    '/en/platform/customization': 'Customization',
};

function Breadcrumbs() {
    const pathname = usePathname()
    const language = pathname.startsWith('/en') ? '/en' : '/zh';

    const pathWithoutLang = pathname.replace(/^(\/(?:en|zh))\/?/, '/'); // Remove 'en' or 'zh' from the path
    const breadcrumbItems = pathWithoutLang.split('/').filter(item => !!item); // Split path into array and remove empty items
    const breadcrumbs: BreadcrumbItem[] = [];

    let currentPath = language;

    breadcrumbItems.forEach((currentItem, index) => {
        currentPath += `/${currentItem}`;
        // const text = mappingTable[currentPath] || (index === breadcrumbItems.length - 1 ? currentItem : ''); ////旧的逻辑，有点问题，保留一下
        const text = mappingTable[currentPath] || currentItem;
        if (text !== '') {
            breadcrumbs.push({ path: currentPath, text });
        }
    });

    return (
        <div className="xl:w-1400px justify-center items-center">
            <div className={"text-sm breadcrumbs flex w-full"}>
                {breadcrumbs.map((breadcrumb, index) => (
                    <Fragment key={index}>
                        {index > 0}
                        <Link href={breadcrumb.path}>
                            <div className={`text-14px px-5px ${mappingTable[breadcrumb.path] ? 'text-black' : 'text-primary'}`}>
                                {breadcrumb.text}
                            </div>
                        </Link>
                        {index < breadcrumbs.length - 1 && ' > '}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

export default Breadcrumbs;
