"use client"
// 帮助中心
import React, {useState} from "react";
interface QA{
    question:string,
    answer:string
}
const qas:QA[] = [
    {
        question:"我是学生或教师，是否享有优惠价格?",
        answer:"我们目前为学生、教师提供50%的折扣优惠。您可以通过发送邮件向我们申请优惠券代码，请将以下材料一同发送 services@eagle.cool\n" +
            "a.学生证个人信息页拍照或扫描\n" +
            "b.学生证学期注册纪录页拍照或扫描(须能够证明目前为在读学生)\n" +
            "c.教师资格证个人信息页拍照或扫描\n" +
            "d.教师资格证认定章页拍照或扫描"
    },
    {
        question:"课程付费后，是否后面课程更新费用如何收取？",
        answer:"我们目前为学生、教师提供50%的折扣优惠。您可以通过发送邮件向我们申请优惠券代码，请将以下材料一同发送 services@eagle.cool\n" +
            "a.学生证个人信息页拍照或扫描\n" +
            "b.学生证学期注册纪录页拍照或扫描(须能够证明目前为在读学生)\n" +
            "c.教师资格证个人信息页拍照或扫描\n" +
            "d.教师资格证认定章页拍照或扫描"
    },
    {
        question:"如何在一克钛平台发布自己的数字商品",
        answer:"我们目前为学生、教师提供50%的折扣优惠。您可以通过发送邮件向我们申请优惠券代码，请将以下材料一同发送 services@eagle.cool\n" +
            "a.学生证个人信息页拍照或扫描\n" +
            "b.学生证学期注册纪录页拍照或扫描(须能够证明目前为在读学生)\n" +
            "c.教师资格证个人信息页拍照或扫描\n" +
            "d.教师资格证认定章页拍照或扫描"
    },
]
const Left = () => {
    return(
        <div className={"w-290px min-h-647px pt-22px pl-17px pr-21px pb-20px bg-#fff"}>
            <div className={"text-18px fw-500"}>常见问题</div>
            <div className={"space-y-15px text-14px fw-400 text-#666666 mt-21px"}>
                {qas.map((item,index)=>(
                    <div key={index}>{item.question}</div>
                ))}
            </div>
        </div>
    )
}

const Right = () => {
    // 管理展开的问题
    const [selectQuestion,setSelectQuestion] = useState<string|undefined>();
    const changeSelectQuestion = (question:string) => {
        if(question === selectQuestion){
            setSelectQuestion(undefined);
        }else {
            setSelectQuestion(question);
        }
    }
    return(
        <>
            <div className={"w-682px h-54px pl-11px p-4px flex items-center bg-#F6F7F9 rounded-3px shadow-inner border border-#D8D8D8"}>
                <span className={"i-my-icons-gray_search mr-11px w-16px h-16px"}></span>
                <input
                    className={"bg-#F6F7F9 w-630px outline-none"}
                    type="text"
                    placeholder={"搜索答案"}
                    // value={searchTerm}
                    // onClick={() => handleInputClick()}
                    // onChange={handleInputChange}
                    // onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
            </div>
            <div className={"ml-33px mt-13px text-13px text-#666 fw-400"}>找不到想要的答案吗？欢迎直接发送邮件联系我们，84453604@qq.com</div>
            <div className={"mt-39px text-22px fw-700 pb-22px border-b border-#D8D8D8"}>常见问题</div>
            <div className={"mt-22px space-y-22px"}>
                {qas.map((item,index)=>(
                    <div key={index} className={""}>
                        <button onClick={() => changeSelectQuestion(item.question)} className={"flex items-center"}>
                            <span className={"w-16px h-16px "+`${selectQuestion === item.question?"i-my-icons-help_shrink":"i-my-icons-help_unfold"}`}></span>
                            <span className={"ml-8px"}>{item.question}</span>
                        </button>
                        <div className={""}>
                            {selectQuestion === item.question &&
                                <div className={"w-682px bg-#E0E3E9 text-14px fw-400 text-#2F394E mt-15px pt-12px pl-21px pr-16px pb-18px"}>{item.answer}</div>
                            }
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
const Page = () => {
  
    return(
        <div className={"pt-52px pl-40px text-#292929 flex"}>
            <Left/>
            <div className={"ml-80px"}>
                <Right/>
            </div>
        </div>
    )
}

export default Page