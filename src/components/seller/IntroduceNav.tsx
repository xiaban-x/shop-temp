"use client"
import {usePathname, useRouter} from 'next/navigation';

const IntroduceNav = ({ buttonText ,buttonStyle, role} : any) => {
    const pathname = usePathname()
    const router = useRouter();

    const path= pathname.substring(pathname.indexOf('/'), pathname.indexOf('/seller'));
    let targetPath = path + '/seller' + '/settled';
    if (role === "settled") { 
        targetPath = path + '/seller' + '/message';
    }
    if(role === "check") {
        targetPath = path + '/platform';
    }

    const handleNextButtonClick = () => {
        // Use history.push to navigate to the desired route
        router.push(targetPath);
      };
    return (
        <div className={""}>
            <button onClick={handleNextButtonClick} className={buttonStyle}>{buttonText}</button>
        </div>
    );
};
export default IntroduceNav