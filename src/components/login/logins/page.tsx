"use client"
import React, { useState } from 'react';
import Image from "next/image";
import Gmail from "./other/gmail";
import {useRouter} from "next/navigation";
import {login, LoginReqDataClass, SmsReqDataClass, sendSms} from "@/app/api/auth/auth";
import userStore from "@/stores/userStore";

const Logins = () => {
    const router = useRouter()
    //账号密码/手机/邮箱登录
    const [accountColor, setAccountColor] = useState('#FF5C38');
    const [phoneColor, setPhoneColor] = useState('#999999');
    const [gmailColor, setGmailColor] = useState('#999999');
    const [accountSize, setAccountSize] = useState('font-900');
    const [phoneSizer, setPhoneSize] = useState('font-500');
    const [gmailSize, setGmailSize] = useState('font-500');
    const [registerLogin, setRegisterLogin] = useState(0);
    const changeAccountColor = () => {
        setRegisterLogin(0); // 设置为账号密码登录
        setAccountColor('#FF5C38');
        setPhoneColor('#999999');
        setGmailColor('#999999');
        setAccountSize('font-900');
        setPhoneSize('font-500');
        setGmailSize('font-500');
    }
    const changePhoneColor = () => {
        setRegisterLogin(1); // 设置为手机登录
        setAccountColor('#999999');
        setPhoneColor('#FF5C38');
        setGmailColor('#999999');
        setAccountSize('font-500');
        setPhoneSize('font-900');
        setGmailSize('font-500');
    }
    const changeGmailColor = () => {
        setRegisterLogin(2); // 设置为邮箱登录
        setAccountColor('#999999');
        setPhoneColor('#999999');
        setGmailColor('#FF5C38');
        setAccountSize('font-500');
        setPhoneSize('font-500');
        setGmailSize('font-900');
    }
    
    //手机号双向绑定
    const [accountValue, setAccountValue] = useState('');
    const accountValueChange = (e: any) => {
        setAccountValue(e.target.value);
    };

    //控制显示密码
    const [values, setValues] = useState({
        password: "",
        showPassword: false,
    });
    const loginButton = () => {
        login({credential:accountValue, password: values.password}).then(r => {
            if(localStorage.getItem('token')){
                router.push('../')
                return;
            }
        }).catch(e => {
            return; 
        });
    }
    const handleClickShowPassword = () => {
        setValues({...values, showPassword: !values.showPassword});
    };
    //处理鼠标点击事件，始终保持在密码框中
    const handleMouseDownPassword = (event: any) => {
        event.preventDefault();
    };
    const handlePasswordChange = (prop: any) => (event: any) => {
        setValues({...values, [prop]: event.target.value});
    };




    //手机号双向绑定
    const [phoneValue, setPhoneValue] = useState('');
    const phoneValueChange = (e:any) => {
        setPhoneValue(e.target.value);
    };

    //验证码双向绑定
    const [codeValue, setCodeValue] = useState('');
    const codeValueChange = (e:any) => {
        setCodeValue(e.target.value);
    };

    // 获取验证码等待状态
    const [waiting, setWaiting] = useState(false);
    // 倒计时
    const [countdown, setCountdown] = useState(30);
    const code = (phone:string) => {
        // 校验手机号格式
        const isValidPhone = /^1\d{10}$/.test(phone);

        if (!isValidPhone) {
            // 弹出错误信息
            alert('请输入合法的手机号');
            return; // 不进行下一步
        }

        const smsReq: SmsReqDataClass = { phone: phone, business: 'login' };
        sendSms(smsReq).then((response) => {
            console.log(response);
            // 开始倒计时
            setWaiting(true);
            let timer = setInterval(() => {
                setCountdown((prevCount) => prevCount - 1);
            }, 1000);

            // 倒计时结束后重置状态
            setTimeout(() => {
                clearInterval(timer);
                setWaiting(false);
                setCountdown(30);
            }, 30000);
        });

    };
    
    
    
    
    return (
            <div className='flex justify-center'>
                <div className=" relative ">
                    <Image src="/images/login/logins.jpg" alt="pic" width={442} height={604} className={`rounded-l-5`} />
                    <div className="absolute bottom-35px left-25px rounded-l-20px flex flex-wrap w-391px h-193px backdrop-blur-12.5 pl-26px pr-41px pt-32px">
                        <div className={`flex bg-[#FF5C38] rounded-l-20px h-32px w-170px items-center`}>
                            <div className={`pl-20px`}>
                                <Image src="/images/login/thumbs.png" alt="pic" width={18} height={18} />
                            </div>
                            <span className="text-[#000] text-20px pl-15px">数字产品</span>
                        </div>
                        <span className="text-[#FFFFFF] text-18px font-200 pt-[-10px] transform -translate-y-30px">欢迎使用，为更多的数字产品创造了创新的解决方案。</span>
                    </div>
                </div>
                <div className='flex flex-col bg-[#FFFFFF] w-440px rounded-r-5'>
                    <div className="pl-80px">
                        <div className="flex mt-63px mb-10px">
                            <span className='text-26px font-bold flex-auto'>你好，欢迎回来</span>
                        </div>
                        <div>
                            <span className='text-16px'> Hello,welcome back </span>
                        </div>
                        <div className='flex mt-24px'>
                            <button
                                className={`flex items-center justify-center w-68px h-31px border-1 rounded-5px mr-5px justify-evenly
                                 text-[#999] hover:text-[#999] hover:bg-[#E1E1E1] border-[#E1E1E1]`}
                            >
                                <Image src="/images/login/qq.png" alt="pic" width={15} height={0} />
                                <span className={`text-#000 text-10px fw-400`}>QQ</span>
                            </button>
                            <button
                                className={`flex items-center justify-center w-68px h-31px border-1 rounded-5px mr-5px justify-evenly
                                 text-[#999] hover:text-[#999] hover:bg-[#E1E1E1] border-[#E1E1E1]`}
                            >
                                <Image src="/images/login/wechat.png" alt="pic" width={15} height={0} />
                                <span className={`text-#000 text-10px fw-400`}>Wechat</span>
                            </button>
                            <button
                                className={`flex items-center justify-center w-68px h-31px border-1 rounded-5px mr-5px justify-evenly
                                 text-[#999] hover:text-[#999] hover:bg-[#E1E1E1] border-[#E1E1E1]`}
                            >
                                <Image src="/images/login/google.png" alt="pic" width={15} height={0} />
                                <span className={`text-#000 text-10px fw-400`}>Google</span>
                            </button>
                            <button
                                className={`flex items-center justify-center w-68px h-31px border-1 rounded-5px mr-5px justify-evenly
                                 text-[#999] hover:text-[#999] hover:bg-[#E1E1E1] border-[#E1E1E1]`}
                            >
                                <Image src="/images/login/linkedin.png" alt="pic" width={15} height={0} />
                                <span className={`text-#000 text-10px fw-400`}>Linkedin</span>
                            </button>
                        </div>
                        <div className='flex mt-18px items-center text-14px'>
                            <hr className='w-93px c-[#DBDBDB] mr-21px'></hr>
                            <span>继续使用</span>
                            <hr className='w-93px c-[#DBDBDB] ml-21px'></hr>
                        </div>
                        <div className='flex my-18px' >
                            <div className={`flex mr-20px`} onClick={changeAccountColor}>
                                <button className={`text-[${accountColor}] ${accountSize}`}>账号密码登录</button>
                            </div>
                            <div className={`flex mr-20px`} onClick={changePhoneColor}>
                                <button className={`text-[${phoneColor}] ${phoneSizer}`}>手机</button>
                            </div>
                            <div className={`flex mr-20px`} onClick={changeGmailColor}>
                                <button className={`text-[${gmailColor}] ${gmailSize}`}>邮箱</button>
                            </div>
                        </div>
                        <div>
                            {registerLogin === 0 ? 
                                <div>
                                    <div className='flex border-1 border-[#D9D9D9] rounded-3px p-16px mb-25px w-286px h-50px order-last'>
                                        <input
                                            className='outline-none'
                                            type="text"
                                            id="accountValue"
                                            value={accountValue}
                                            onChange={accountValueChange}
                                            placeholder="请输入你的账号">
                                        </input>
                                    </div>

                                    <div className='flex border-1 border-[#D9D9D9] justify-between rounded-3px p-16px mb-16px w-286px h-50px'>
                                        <input
                                            className=" outline-none"
                                            type={values.showPassword ? "text" : "password"}
                                            value={values.password}
                                            id="accountPassword"
                                            onChange={handlePasswordChange("password")}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    loginButton(); // 调用登录按钮的点击处理程序
                                                }
                                            }}
                                            placeholder="请输入你的账号密码">
                                        </input>
                                        <button onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword}>
                                            {values.showPassword ?
                                                <Image src="/images/login/eye.svg" alt="svg" width={23} height={0} className={`w-23px`}/> :
                                                <Image src="/images/login/eyeNo.svg" alt="svg" width={23} height={0} className={`w-23px`}/>
                                            }
                                        </button>
                                    </div>
                                </div>
                                :
                                (registerLogin === 1 
                                    ?
                                    <div>
                                        <input className="border-1 border-[#D9D9D9] rounded-3px p-16px mb-25px w-286px h-50px outline-none"
                                               type="text"
                                               id="phoneValue"
                                               value={phoneValue}
                                               onChange={phoneValueChange}
                                               placeholder="请输入你的手机号">
                                        </input>
                                        <div className='flex'>
                                            <input className="border-1 border-[#D9D9D9] rounded-3px p-16px mb-16px w-188px h-50px rounded-r-0 outline-none"
                                                   type="text"
                                                   id="phoneCodeValue"
                                                   value={codeValue}
                                                   onChange={codeValueChange}
                                                   onKeyDown={(e) => {
                                                       if (e.key === 'Enter') {
                                                           loginButton(); // 调用登录按钮的点击处理程序
                                                       }
                                                   }}
                                                   placeholder="请输入手机验证码">
                                            </input>
                                            <button
                                                className={`border-1 border-[#D9D9D9] rounded-r-3px text-white w-97px h-50px ${
                                                    waiting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#292929] hover:bg-gray-600'
                                                }`}
                                                onClick={() => !waiting && code(phoneValue)}
                                            >
                                                {waiting ? `等待 ${countdown}s` : '获取验证码'}
                                            </button>
                                        </div>
                                    </div>
                                    : 
                                    <Gmail />)
                            }
                        </div>
                        <div className='flex justify-end w-285px'>
                            {/*<label className="flex cursor-pointer gap-2">*/}
                            {/*    <input type="checkbox" value="synthwave" className="toggle theme-controller*/}
                            {/*    checked:bg-[#FF5C38] checked:border-[#FF5C38]" />*/}
                            {/*    <span className="label-text">记住账号</span>*/}
                            {/*</label>*/}
                            <div>
                                <a href="./login/register?search=password" className="text-red-500 hover:underline">忘记密码</a>
                                {/*<Link href="./login/register?action=password" className="text-red-500 hover:underline">忘记密码</Link>*/}
                            </div>
                        </div>
                        <button className="border-1 bg-[#FF5C38] p-18px mb-24px mt-20px rounded-3px w-285px h-40px flex items-center justify-center text-[#FFFFFF]" onClick={() => loginButton()}>
                            <span>立即登录</span>
                        </button>
                        <div className="flex">
                            <span>还没有账号？</span>
                            <a href="./login/register?search=register" className="text-red-500 hover:underline">去注册</a>
                        </div>
                    </div>
                </div>
            </div>
    )
}
export default Logins
