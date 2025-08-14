"use client"
import ProductForm from "@/components/dashboard/products/ProductForm";
import { DatePicker, InputGroup } from "rsuite";
import "rsuite/dist/rsuite-no-reset.min.css";
import {useRef} from "react";
import {UploadProduct} from "@/components/dashboard/products/card/UploadProduct";

const Page = () => {
    const messageToast = useRef(null);

    const handleUploadClose = (formData: any) => {
        // 处理从 UploadProduct 组件传递的 formData 数据
        console.log("Form Data:", formData);
        const modal: any = messageToast.current;
        modal.close();
    };
    return(
        <div className={"mb-30px pb-30px"}>
            <div className="h-full w-full flex flex-col pt-27px">
                {/* 条件与上传 */}
                <div className="flex flex-row">
                    <div className="w-233px h-34px flex justify-center items-center text-base border-1 rounded-5px border-[#DEDEDE]">
                        <input
                            type="text"
                            className={"w-189px ml-2 h-3/4 outline-0"}
                            placeholder="输入ID或商品名称"
                        />
                        <button
                            className={
                                "w-44px h-34px flex justify-center items-center bg-[#DEDEDE] border-1  border-[#DEDEDE] rounded-r-5px"
                            }
                        >
                            <div className="w-19px h-19px i-my-icons-search"></div>
                        </button>
                    </div>
                    <div className="w-342px h-40px flex ml-36px relative">
                         {/*日期选择器 */}
                        <InputGroup style={{ width: 288 }}>
                            <DatePicker
                                format="yyyy-MM-dd"
                                placeholder={"开始日期"}
                                caretAs="a"
                                block
                                style={{ width: 149, height: 34 }}
                            />
                            <InputGroup.Addon>至</InputGroup.Addon>
                            <DatePicker
                                format="yyyy-MM-dd"
                                placeholder={"结束日期"}
                                block
                                caretAs="a"
                                style={{ width: 149,height: 34 }}
                            />
                        </InputGroup>
                        <button
                            className={
                                "w-40px h-34px flex justify-center items-center bg-[#DEDEDE] border-1  border-[#DEDEDE] rounded-r-5px absolute right-5px"
                            }
                        >
                            <div className="w-19px h-19px i-my-icons-search"></div>
                        </button>
                    </div>
                    <div className="flex flex-1 justify-end mr-27px">
                        <button
                            onClick={() => {
                                const modal: any = messageToast.current;
                                modal.showModal();
                            }}
                            className="w-100px h-34px bg-primary rounded-3px flex justify-center items-center flex-row"
                        >
                            <div className="w-19px h-19px i-my-icons-upload3" />
                            <div className="text-white text-sm font-400 ml-7px">上传商品</div>
                        </button>
                    </div>
                </div>

                {/* 商品分页 */}
                <div className="w-1042px mt-18px">
                    <ProductForm />
                </div>
            </div>
            <dialog ref={messageToast} className="modal">
                <UploadProduct onClose={handleUploadClose} />
            </dialog>
        </div>
    )
}

export default Page