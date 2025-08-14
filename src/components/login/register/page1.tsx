"use client"
import React, {useState} from 'react';
import Gmail from "./other/gmail";
import Image from "next/image";
import {useSearchParams} from 'next/navigation'
import {SmsRegDataReqClass, SmsReqDataClass, sendSms, smsRegister} from "@/app/api/auth/auth";

const Register: React.FC<any> = ({onNextPage}) => {

    //判断是找回密码还是新账号注册
    const searchParams = useSearchParams()
    const search = searchParams.get('search')

    //手机注册/邮箱注册
    const [phoneColor, setPhoneColor] = useState('#FF5C38');
    const [gmailColor, setGmailColor] = useState('#999999');
    const [registerLogin, setRegisterLogin] = useState(0);
    
    const [regReq, setRegReq]= useState<SmsRegDataReqClass>();
    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e:any) => {
        setPhoneValue(e.target.value);
    };

    //验证码双向绑定
    const [codeValue, setCodeValue] = useState('');
    const codeValueChange = (e:any) => {
        setCodeValue(e.target.value);
        // console.log(codeValue)
    };
    //登录
    //验证码验证
    const code = (phone:string) => {
        // 校验手机号格式
        const isValidPhone = /^1\d{10}$/.test(phone);

        if (!isValidPhone) {
            // 弹出错误信息
            alert('请输入合法的手机号');
            return; // 不进行下一步
        }

        const smsReq: SmsReqDataClass = { phone: phone, business: 'register' };
        sendSms(smsReq).then(r => {
            console.log(r);
        });
       
    };
    const changeLogin = () => {
        if (registerLogin === 0) {
            setRegisterLogin(1); // 设置为Gmail
            setPhoneColor('#999999');
            setGmailColor('#FF5C38')
        } else {
            setRegisterLogin(0); // 设置为Phone
            setPhoneColor('#FF5C38');
            setGmailColor('#999999')
        }
    }

    //确认协议按钮
    const [backgroundColor, setBackgroundColor] = useState('#D9D9D9');
    const [agree, setAgree] = useState(0)
    const handleDivClick = () => {
        if (agree === 0) {
            setBackgroundColor('#FF5C38'); // 设置为红色
            setAgree(1)
        } else {
            setBackgroundColor('#D9D9D9'); // 返回原本颜色
            setAgree(0)
        }
    };
    //‘下一步’按钮跳转组件
    const handleNextClick = () => {
        if(agree !== 1){
            alert("请先同意平台服务协议和隐私协议");
            return;
        }
        setRegReq({phone:phoneValue,code:codeValue,password:"123456Abc@",plainPassword:"123456Abc@",nickname:`用户${phoneValue}`,username:`user${phoneValue}`});
        
        smsRegister(regReq!).then(r => {
            console.log(r);
        });
        onNextPage();
    };

    return (
        <div>
            <div className='flex justify-center'>
                <Image src="/images/login/registerAndPassword.png" alt="pic" width={442} height={604}
                       className={`rounded-l-5`}/>
                <div className='flex flex-col bg-[#FFFFFF] w-440px rounded-r-5'>
                    <div className="pl-80px ">
                        {search === 'register' && <div>
                            <div className="flex mt-63px mb-10px">
                                <span className='text-28px font-bold flex-auto'>欢迎使用1克钛</span>
                            </div>
                            <div>
                                <span className='text-12px'> Welcome to YI KE TAI</span>
                            </div>
                        </div>}
                        {search === 'password' && <div className="flex mt-63px">
                            <span className='text-40px text-[#000] font-bold flex-auto'>重置密码</span>
                        </div>}

                        <div className='flex mt-34px'>
                            <div className={`w-136px h-48px flex items-center  border-1 border-[${phoneColor}] rounded-2 pl-13px pt-15px pb-14px mr-13px`}
                                 onClick={changeLogin}>
                                {registerLogin === 0 ?
                                    <Image src="/images/login/phoneOrange.svg" width={19} height={19} alt='image'/> :
                                    <Image src="/images/login/phoneWhite.svg" width={19} height={19} alt='image'/>}
                                <button className={`ml-7px text-[${phoneColor}]`}>
                                    {search === 'password' ? "手机找回":"手机注册"}
                                </button>
                            </div>
                            <div className={`w-136px h-48px flex items-center justify-center border-1 border-[${gmailColor}] rounded-2 p-10px`}
                                 onClick={changeLogin}>
                                {registerLogin === 0 ?
                                    <Image src="/images/login/gmailWhite.svg" width={19} height={19} alt='image'/> :
                                    <Image src="/images/login/gmailOrange.svg" width={19} height={19} alt='image'/>}
                                <button className={`ml-7px text-[${gmailColor}]`}>
                                    {search === 'password' ? "邮箱找回":"邮箱注册"}
                                </button>
                            </div>
                        </div>
                        <div className={"mt-31px"}>
                            {registerLogin === 0 ? 
                                <div>
                                    <input className="border-1 border-[#D9D9D9] rounded-3px p-18px w-285px h-50px outline-none"
                                           type="text"
                                           id="phoneCount"
                                           value={phoneValue}
                                           onChange={phoneValueChange}
                                           placeholder="请输入你的手机号">
                                    </input>
                                    <div className='flex mt-26px'>
                                        <input className="border-1 border-[#D9D9D9] rounded-l-3px p-18px w-188px h-50px outline-none"
                                               type="text"
                                               id="inputField"
                                               value={codeValue}
                                               onChange={codeValueChange}
                                               placeholder="输入手机验证码">
                                        </input>
                                        <button
                                            className="border-1 border-[#D9D9D9] rounded-r-3px text-white w-97px h-50px bg-[#292929]"
                                            onClick={() => code(phoneValue)}
                                        >
                                            <span className=''>获取验证码</span>
                                        </button>
                                    </div>
                                </div>
                                :
                                <Gmail/>}
                        </div>
                        <button
                            className="border-1 bg-[#FF5C38] p-18px mt-25px mb-26px rounded-3px w-285px h-40px flex items-center justify-center text-#FFF"
                            onClick={handleNextClick}>
                            <span>下一步</span>
                        </button>
                        {search === 'register' &&
                            <div className={"text-14px"}>
                                <div className="flex">
                                    <span>我有账号？</span>
                                    <a href="./" className="text-red-500 hover:underline">去登陆</a>
                                </div>
                                <div className="mt-26px flex">
                                    {agree === 0 ?
                                        <div className={`bg-[${backgroundColor}] rounded-full w-20px h-20px mr-5px`}
                                             onClick={handleDivClick}>
                                        </div> :
                                        <div className={`bg-[${backgroundColor}] rounded-full w-20px h-20px mr-5px`}
                                             onClick={handleDivClick}>
                                            <Image src="/images/login/tick.svg" width={14} height={14} className='mt-5px ml-2px'
                                                   alt='Image'/>
                                        </div>}
                                    <span className={`mr-4px`}>我已同意平台《</span>
                                    <a href="./agreement" target="_blank" className="text-[#FF5C38] hover:underline">
                                        服务协议
                                    </a>
                                    <span>》《</span>
                                    <a href="./agreement" target="_blank" className="text-[#FF5C38] hover:underline">
                                        隐私协议
                                    </a>
                                    <span>》</span>
                                </div>
                            </div>
                        }
                        {search === 'password' &&
                            <div className="flex">
                                <a href="./" className="text-red-500 hover:underline">返回登陆</a>
                            </div>
                        }

                    </div>
                </div>
            </div>
        </div>
    )
}
export default Register
