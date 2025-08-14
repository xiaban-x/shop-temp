"use client"
import {useState, useEffect, useRef} from 'react';
import Link from 'next/link';
import {useRouter, usePathname} from "next/navigation";


type MenuItem = {
    label: string;
    key: string;
};

type DropdownData = {
    label: string;
    items: MenuItem[];
};

type NavbarProps = {
    dropdownData: DropdownData[];
};

const Navbar: React.FC<NavbarProps> = ({dropdownData}) => {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLUListElement>(null); // 创建一个ref

    const toggleDropdown = (label: string) => {
        setOpenDropdown((prev) => (prev === label ? null : label));
    };
    const pathname = usePathname()
    const router = useRouter()

    const routerDetail = (key: string) => {
        let basePath = '/zh'
        if (pathname.includes('en')) {
            basePath = '/en'
        }
        router.push(basePath + '/platform' + key)
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown(null); // 如果点击的地方不在下拉菜单内，就关闭下拉菜单
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside); // 清理事件监听器
        };
    }, []);

    useEffect(() => {
        setOpenDropdown(null); // 当路由改变时，关闭下拉菜单
    }, [pathname]);
    return (
        <div className="bg-base-100 mt-2px xl:w-1400px items-center justify-center">
            <div className="hidden md:block md:flex">
                <div className="hover:bg-primary flex items-center justify-start mr-30px px-3 py-2 rounded-md">
                        <div onClick={()=>routerDetail('/')}>首页</div>
                </div>
                <ul className="flex space-x-24px">
                    {dropdownData.map(({label, items}) => (
                        <li key={label} className="relative">
                            <button
                                onClick={() => toggleDropdown(label)}
                                className="hover:text-base-100 hover:bg-primary px-20px py-2 pl-5px rounded-md relative transition-all duration-300"
                            >
                                {label}
                                <span
                                    className="i-my-icons-nav_arrow w-12px h-8px absolute top-1/2 right-[4px] transform -translate-y-1/2"></span>
                            </button>
                            {openDropdown === label && (
                                <ul className="absolute z-10 top-full left-0 bg-base-100 shadow-lg py-1 rounded-md overflow-hidden transition-all duration-300"
                                    ref={dropdownRef}>
                                    {items.map((item) => (
                                        <li key={item.key}>
                                            <div onClick={() => routerDetail(item.key)}
                                                 className="btn btn-sm block flex justify-center items-center bg-base-100 hover:bg-primary whitespace-nowrap">
                                                {item.label}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Navbar
