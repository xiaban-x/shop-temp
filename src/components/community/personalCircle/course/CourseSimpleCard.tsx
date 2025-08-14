import { CourseProps } from "@/app/api/circle/personal/course/CourseProps";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";

export interface CourseSimpleCardProps extends CourseProps {
    handleCourseProp: (props: CourseProps) => void;
}

export const CourseSimpleCard = (props: CourseSimpleCardProps) => {
    const handleToTop = () => {
        // 将props复制成CourseProps类型
        let newProps: CourseProps = { ...props, isTop: !props.isTop };
        props.handleCourseProp(newProps);
    }

    const deleteCourseRef = useRef<HTMLDialogElement>(null);
    const handleDelete = () => {
        const modal = deleteCourseRef.current
        modal?.close()
    }

    const handleShowDeleteDialog = () => {
        const modal = deleteCourseRef.current
        modal?.show()
    }

    const router = useRouter()
    const pathname = usePathname()
    const handleTo = () => {
        let url = pathname.substring(0, pathname.lastIndexOf('/'))
        router.push(url + '/course-detail/1')

    }
    return (
        <>
            <div className={"w-[195px] bg-white rounded-[3px] shadow relative"}>
                {/*顶部图片*/}
                <Image src={props.imgUrl} alt={"courseCard"} width={195} height={104} />
                <div onClick={handleTo} className={"mt-8px ml-11px pb-16px cursor-pointer"}>
                    {/*标签*/}
                    <div className={"flex flex-row flex-wrap"}>
                        {
                            props.tags.map((item, index) => (
                                <div key={index} className="mr-8px h-[18px] min-w-max px-10px bg-slate-50 rounded-[3px] flex justify-center items-center mt-3px bg-#F7F7FC">

                                    <span className={` ${item === "免费" ? "text-#509983" : "text-slate-500"} text-[9px] font-normal font-['PingFang SC'] text-center`}>{item}</span>
                                </div>
                            ))
                        }
                    </div>
                    {/*标题*/}
                    <div className={"text-black text-sm font-semibold mt-2px"}>{props.title}</div>
                    {/* 标签 */}
                    <div className="flex flex-row mt-6px">
                        <div className="flex items-center justify-center">
                            <div className="i-my-icons-directory w-11px h-10px"></div>
                            <div className="text-stone-400 text-[10px] font-semibold font-['Inter'] ml-4px">{props.courseCount}</div>
                        </div>
                        <div className="flex items-center justify-center ml-10px">
                            <div className="i-my-icons-collect_fill w-11px h-10px"></div>
                            <div className="text-stone-400 text-[10px] font-semibold font-['Inter'] ml-4px">{props.collectCount}</div>
                        </div>
                        <div className="flex items-center justify-center ml-10px">
                            <div className="i-my-icons-comment_fill w-11px h-10px"></div>
                            <div className="text-stone-400 text-[10px] font-semibold font-['Inter'] ml-4px">{props.commentCount}</div>
                        </div>
                    </div>
                    {/*头像和名字*/}
                    <div className={"flex items-center fw-400 font-['Inter'] mt-34px ml-2px"}>
                        <div className={"border border-primary rounded-full mr-8px"}>
                            <Image src={props.avatar} alt={"avatar"} width={20} height={20} />
                        </div>
                        <div className="text-black text-[10px] font-normal font-['Inter']">{props.author}</div>
                    </div>
                </div>
                {
                    props.isTop && <div className="absolute top-0 left-0 w-56px h-34px i-my-icons-triangle">
                        <div className="i-my-icons-make_top2 absolute w-15px h-15px top-5px left-6px"></div>
                    </div>
                }
                <div className="absolute right-5px top-0 z-10">
                    <button onClick={handleToTop} className="w-12px h-12px i-my-icons-make_top btn min-h-12px min-w-12px p-2"></button>
                    <button onClick={handleShowDeleteDialog} className="w-14px h-14px i-my-icons-delete_simple ml-5px btn min-h-14px min-w-14px p-2"></button>
                </div>
            </div>
            <dialog ref={deleteCourseRef} className="modal">
                <div className=" w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否删除该课程？
                    </div>
                    <div className="flex flex-row mt-57px">
                        <button onClick={() => {
                            const modal = deleteCourseRef.current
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