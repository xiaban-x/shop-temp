"use client"
import {usePathname, useRouter} from 'next/navigation';
import Image from "next/image";

const IntroduceNavWithPic = ({ buttonText } : any) => {
    const pathname = usePathname()
    const router = useRouter();

    const path= pathname.substring(pathname.indexOf('/'), pathname.indexOf('/seller'));
    const targetPath = path + '/seller' + '/settled';

    const handleNextButtonClick = () => {
        // Use history.push to navigate to the desired route
        router.push(targetPath);
      };
    return (
        <div>
            <button onClick= {handleNextButtonClick} className="bg-black text-white rounded-lg w-181px h-59px">
                        <div className="flex items-center ">
                            <div><Image src="/images/seller/商家管理 1.png" alt="商家管理 1" width={26} height={26} className='shrink-0 ml-31px mr-6px'/></div>
                            <div className="text-20px leading-[24px] font-500 ml-6px">{buttonText}</div>
                        </div>
                    </button>
        </div>
    );
};
export default IntroduceNavWithPic