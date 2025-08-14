"use client"
import React, {useState} from 'react';
import Image from "next/image";
import Slider from "./other/slider";
import {useSearchParams} from 'next/navigation'

const Register: React.FC<any> = ({onNextPage}) => {

    //判断是找回密码还是新账号注册
    const searchParams = useSearchParams()
    const search = searchParams.get('search')

    //密码双向绑定
    const [passwordValue, setPasswordValue] = useState('');
    const passwordValueChange = (e: any) => {
        setPasswordValue(e.target.value);
    };

    //二重密码双向绑定
    const [password2Value, setPassword2Value] = useState('');
    const password2ValueChange = (e: any) => {
        setPassword2Value(e.target.value);
    };

    //‘下一步’按钮跳转组件
    const handleNextClick = () => {
        if(!sliderValue){
           alert("请先滑动滑块")
           return; 
        }
        onNextPage();
    };

    //‘滑块结束’
    const [sliderValue, setSliderValue] = useState(false);
    const sliderOver = () => {
        // console.log("展示验证完成")
        setSliderValue(!sliderValue)
    };

    return (<>
        <div>
            <div className='flex justify-center'>
                <div className="rounded-l-20px">
                    <Image src="/images/login/RegisterLeft.png" alt="pic" width={442} height={604}/>
                </div>
                <div className='flex flex-col bg-[#FFFFFF] w-485px rounded-r-20px'>
                    <div className="pl-100px">
                        <div className="flex mt-85px">
                            {search === 'register' &&
                                <span className='text-28px font-bold flex-auto'>输入个人信息和密码</span>
                            }
                            {search === 'password' &&
                                <span className='text-28px font-bold flex-auto'>重置密码</span>
                            }
                        </div>
                        <input
                            className="border-1 border-[#D9D9D9] rounded-3px p-18px w-285px outline-none mt-37px"
                            type="text"
                            id="inputField"
                            value={passwordValue}
                            onChange={passwordValueChange}
                            placeholder="请输入你的密码">
                        </input>
                        <input className="border-1 border-[#D9D9D9] rounded-3px p-18px mt-26px w-285px outline-none"
                               type="text"
                               id="inputField"
                               value={password2Value}
                               onChange={password2ValueChange}
                               placeholder="请再次输入你的密码">
                        </input>
                        <div className={"w-285px mt-26px"}>
                            {!sliderValue ?
                                <Slider onNextMod={sliderOver} /> :
                                <div className={`h-60px rounded-5px bg-[#20dc49] text-[#FFFFFF] flex items-center`}>
                                    <span className="flex-grow pl-110px">验证完成</span>
                                    <div className={"w-56px h-56px bg-#fff flex items-center justify-center rounded-r-5px mr-2px"}>
                                        <Image src="/images/login/ok.png" alt="pic" width={30} height={30} />
                                    </div>
                                </div>
                            }
                        </div>
                        <button
                            className="border-1 bg-primary p-18px rounded-5px w-285px h-40px flex items-center justify-center text-[#FFFFFF] mt-26px"
                            onClick={handleNextClick}>
                            {search === 'register' &&
                                <span>立即注册</span>
                            }
                            {search === 'password' &&
                                <span>确认密码</span>
                            }
                        </button>
                        <div className={"text-14px mt-26px"}>
                            {search === 'register' &&
                                <div className="flex">
                                    <span>我有账号？</span>
                                    <a href="./" className="text-red-500 hover:underline">去登陆</a>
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
        </div>

    </>)
}

export default Register
