import { MaterialProps } from "@/app/api/circle/personal/material/MatrialProps";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

interface MaterialSimpleCardProps extends MaterialProps {
    handleMaterialProp: (materialProp: MaterialProps) => void;
}

export const MaterialSimpleCard = (props: MaterialSimpleCardProps) => {
    const handleToTop = () => {
        // 将props复制成DynamicProps类型
        let newProps: MaterialProps = { ...props, isTop: !props.isTop };
        props.handleMaterialProp(newProps);
    }

    const deleteMaterialRef = useRef<HTMLDialogElement>(null);

    const showDeleteDynamicModal = () => {
        const modal = deleteMaterialRef.current
        modal?.show()
    }

    const handleDelete = () => {
        const modal = deleteMaterialRef.current
        modal?.close()
    }
    return (
        <>

            <div className="w-full h-max bg-white rounded-[3px] shadow relative mt-10px">
                <div className="flex flex-col pl-33px">
                    <div className="flex flex-row pt-20px">
                        <div className="text-zinc-800 text-base font-semibold font-['Inter']">{props.title}</div>
                        <div className="flex flex-1 justify-end mr-12px">
                            <button onClick={handleToTop} className="w-12px h-12px i-my-icons-make_top btn min-h-12px min-w-12px p-2"></button>
                            <button onClick={showDeleteDynamicModal} className="w-14px h-14px i-my-icons-delete_simple ml-5px btn min-h-14px min-w-14px p-2"></button>
                        </div>
                    </div>
                    <div className="w-full pr-32px text-#9C9C9C  text-sm font-light font-['Inter'] overflow-hidden py-8px">
                        <span className="line-clamp-3">{props.content}</span>
                    </div>
                    <div className="flex flex-row">
                        {props.fileList.map((item, index) => (
                            <Link href={"#"} key={index} className="h-[38px] text-#4F4D4D mt-16px text-sm font-semibold font-['PingFang SC'] underline mr-10px">
                                {item}
                            </Link>
                        ))}
                    </div>
                    <div className="flex flex-row mt-17px items-center mb-7px">
                        <Image
                            src={props.avatar}
                            alt={"nav"}
                            width={24}
                            height={24}
                            className="w-24px h-24px rounded-full"
                        />
                        <div className="text-zinc-800 text-xs font-normal font-['Inter'] ml-9px">{props.author}</div>
                        <div className="text-#999999 ml-27px text-xs font-normal font-['Inter']">{props.downloadCount}下载</div>
                        <div className="flex flex-1 justify-end">
                            <div className="text-#999999  text-xs font-normal font-['Inter'] mr-32px">{props.createTime}</div>
                        </div>
                    </div>
                </div>
                {props.isTop && <div className="absolute top-0 left-0 w-56px h-34px i-my-icons-triangle">
                    <div className="i-my-icons-make_top2 absolute w-15px h-15px top-5px left-6px"></div>
                </div>}
            </div>
            <dialog ref={deleteMaterialRef} className="modal">
                <div className=" w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否删除该素材？
                    </div>
                    <div className="flex flex-row mt-57px">
                        <button onClick={() => {
                            const modal = deleteMaterialRef.current
                            modal?.close()
                        }} className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white">
                            <div className="text-red-500 text-xs font-medium font-['Inter']">取消</div>
                        </button>
                        <button onClick={handleDelete} className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0">
                            <div className="text-white text-xs font-medium font-['Inter']">确定</div>
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}