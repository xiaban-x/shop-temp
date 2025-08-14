import { useRef } from "react";
import Image from "next/image";
import { DynamicProps } from "@/app/[locale]/community/circle/personal/dynamic/page";
import { usePathname } from "next/navigation";

export interface DynamicSimpleCardProps extends DynamicProps {
    handleDynamicProp: (props: DynamicProps) => void;
}

export function DynamicSimpleCard (props: DynamicSimpleCardProps) {
    const handleToTop = () => {
        // 将props复制成DynamicProps类型
        let newProps: DynamicProps = { ...props, isTop: !props.isTop };
        props.handleDynamicProp(newProps);

    }
    const deleteDynamicRef = useRef<HTMLDialogElement>(null);
    const showDeleteDynamicModal = () => {
        const modal = deleteDynamicRef.current
        modal?.show()
    }
    const handleDelete = () => {
        const modal = deleteDynamicRef.current
        modal?.show()
    }

    const pathName = usePathname()
    const handleTo = () => {
        let url = pathName.substring(0, pathName.lastIndexOf("/"))
        url = pathName.substring(0, url.lastIndexOf("/"))
        window.location.href = `${url}/dynamic-detail/${props.id}`
    }
    return (
        <>
            <div className="w-full h-max bg-white rounded-[3px] shadow relative mt-10px">
                <div onClick={handleTo} className="flex flex-col pl-33px cursor-pointer">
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
                        {props.tags.map((item, index) => (
                            <div key={index} className="h-[18px] px-10px bg-slate-50 rounded-[3px] text-center bg-#F7F7FC mr-30px">
                                <div className="text-slate-500 text-xs font-normal font-['PingFang SC'] line-height-18px">{item}</div>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-row mt-17px items-center mb-5px">
                        <Image
                            src={props.avatar}
                            alt={"nav"}
                            width={24}
                            height={24}
                            className="w-24px h-24px rounded-full"
                        />
                        <div className="text-zinc-800 text-xs font-normal font-['Inter'] ml-9px">{props.name}</div>
                        <div className="text-#999999 text-xs font-normal font-['Inter'] ml-9px">{props.circlebName}</div>
                        <div className="flex flex-1 justify-end">
                            <div className="text-#999999  text-xs font-normal font-['Inter'] mr-32px">{props.time}</div>
                        </div>
                    </div>
                </div>
                <div className="w-full h-[1px] bg-gray-300"></div>
                <div className="flex flex-row">
                    <button className="btn rounded-none bg-white flex flex-1">
                        <div className="i-my-icons-support" />
                        <div className="w-7 h-[19px] text-#9D9D9D text-sm font-normal font-['Inter']">赞</div>
                    </button>
                    <button className="btn rounded-none bg-white flex flex-1">
                        <div className="i-my-icons-collect_star" />
                        <div className="text-#9D9D9D text-sm font-normal font-['Inter']">收藏</div>
                    </button>
                    <button className="btn rounded-none bg-white flex flex-1">
                        <div className="i-my-icons-comment_bubble" />
                        <div className="text-#9D9D9D  text-sm font-normal font-['Inter']">评论</div>
                    </button>
                </div>
                {props.isTop && <div className="absolute top-0 left-0 w-56px h-34px i-my-icons-triangle">
                    <div className="i-my-icons-make_top2 absolute w-15px h-15px top-5px left-6px"></div>
                </div>}
            </div>
            <dialog ref={deleteDynamicRef} className="modal">
                <div className=" w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否删除该动态？
                    </div>
                    <div className="flex flex-row mt-57px">
                        <button onClick={() => {
                            const modal = deleteDynamicRef.current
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