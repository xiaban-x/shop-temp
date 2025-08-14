"use client"

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import '@wangeditor/editor/dist/css/style.css' // 引入 css

import { Editor, Toolbar } from '@wangeditor/editor-for-react'
import { Boot, DomEditor, IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor'
import parseAttachmentHtml from "@/components/community/personalCircle/dynamic/RenderAttachment";
import { useRouter, usePathname } from "next/navigation";
import { useGetDynamicPublishStatus } from "@/app/api/circle/personalCircel/Dynamic";

interface PostProps {
    postTarget: string[],
    targetId: string,
    dynamicField: string,
    beReprinted: boolean

}

interface CategoryFirstItem {
    content: string
    children: CategorySecondItem[]
}

interface CategorySecondItem {
    content: string
}

export default function EditorPage() {

    const [dynamicField, setDynamicField] = useState<string>();

    function handleDynamicField(event: any, target: string) {
        event.preventDefault();
        if (dynamicField == target) {
            setDynamicField("");
        } else {
            setDynamicField(target);
        }
    }


    const [postTarget, setPostTarget] = useState<string[]>([]);

    function handleDynamicTarget(event: any, target: string) {
        event.preventDefault();
        if (!postTarget.includes(target)) {
            setPostTarget([...postTarget, target]);
        } else {
            setPostTarget(postTarget.filter(item => item !== target));
        }
    }

    const [selectedValue, setSelectedValue] = useState('all');
    const handleChange = (event: any) => {
        setSelectedValue(event.target.value);
    };

    const [reprinted, setReprinted] = useState<string>();
    const [beReprinted, setBeReprinted] = useState<boolean>();
    const handleBeReprinted = (event: any, target: string) => {
        event.preventDefault();
        if (reprinted == target) {
            setReprinted("");
        } else {
            setReprinted(target);
        }
        setBeReprinted(target == "isReprinted")
    }

    const parseHtmlConf = {
        selector: 'span[data-w-e-type="attachment"]',
        parseElemHtml: parseAttachmentHtml,
    }

    Boot.registerParseElemHtml(parseHtmlConf)

    // 编辑器
    // editor 实例
    const [editor, setEditor] = useState<IDomEditor | null>(null)   // TS 语法

    // 编辑器内容
    const [html, setHtml] = useState("")

    // 工具栏配置
    const toolbarConfig: Partial<IToolbarConfig> = {

    }  // TS 语法
    toolbarConfig.toolbarKeys = [
        "headerSelect",
        'bold',
        "italic",
        "underline",
        "blockquote",
        "codeBlock",
        "code",
        "bulletedList",
        "numberedList",
        {
            "key": "group-image",
            "title": "图片",
            "iconSvg": "<svg width=\"27\" height=\"20\" viewBox=\"0 0 27 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M23.6213 15.3077V2.22949H3.47748V12.8571L9.66262 7.40933L16.7767 14.5407L20.5815 10.9735L24.4893 15.3077H23.6213ZM26.6969 0V20H0.296875V0H26.6969Z\" fill=\"#1A1A1A\"/></svg>",
            "menuKeys": [
                "insertImage",
                "uploadImage"
            ]
        },
        "insertVideo",
        {
            "key": "group-video",
            "title": "视频",
            "iconSvg": "<svg viewBox=\"0 0 1024 1024\"><path d=\"M981.184 160.096C837.568 139.456 678.848 128 512 128S186.432 139.456 42.816 160.096C15.296 267.808 0 386.848 0 512s15.264 244.16 42.816 351.904C186.464 884.544 345.152 896 512 896s325.568-11.456 469.184-32.096C1008.704 756.192 1024 637.152 1024 512s-15.264-244.16-42.816-351.904zM384 704V320l320 192-320 192z\"></path></svg>",
            "menuKeys": [
                "insertVideo",
                "uploadVideo"
            ]
        }
    ]

    // 编辑器配置
    const editorConfig: Partial<IEditorConfig> = {    // TS 语法
        placeholder: '正文...',
    }

    // 标题 导语
    const [title, setTitle] = useState<string>('');
    const [introduction, setIntroduction] = useState<string>('');
    const handleTitleInput = (event: any) => {
        setTitle(event.target.value);
    }

    const [category, setCateGory] = useState<CategoryFirstItem[]>([{
        content: "应用程序的生命周期",
        children: [{
            content: "步骤一"
        }]
    }])

    const hanleInsertNode = () => {
        // const node = { type: 'header1', children: [{ text: '模拟插入目录' }] }
        const node = { type: 'attachment', children: [{ text: '' }], onclick: { handleInput } }
        editor?.insertNode(node)
    }

    // 正文
    const [text, setText] = useState<string>('')

    const handleInput = (event: any) => {
        console.log(event.target.innerHTML);
        setText(event.target.innerHTML);
    };

    // 
    const [isEditingTitleOrIntroduce, setIsEditingTitleOrIntroduce] = useState(false);
    const handleTitleOrIntroduceFocus = () => {
        if (editor) {
            const toolbar = DomEditor.getToolbar(editor)
            const curToolbarConfig = toolbar?.getConfig()
            console.log(curToolbarConfig?.toolbarKeys) // 当前菜单排序和分组
        }
        setIsEditingTitleOrIntroduce(true);
    };

    const handleTitleOrIntroduceBlur = () => {
        console.log(isEditingTitleOrIntroduce);
        setIsEditingTitleOrIntroduce(false);
    };

    // 及时销毁 editor ，重要！
    useEffect(() => {
        return () => {
            if (editor == null) return
            editor.destroy()
            setEditor(null)
        }
    }, [editor])

    const postProps: PostProps = {
        postTarget: postTarget,
        targetId: selectedValue,
        dynamicField: dynamicField ? dynamicField : "",
        beReprinted: beReprinted!
    };

    const publishDynamicRef = useRef<HTMLDialogElement>(null);
    let router = useRouter()
    const pathname = usePathname()
    const { togglePublishStatus } = useGetDynamicPublishStatus();
    const handlePublish = () => {
        togglePublishStatus(true)
        const path = pathname.split("/") as string[]
        const url = path.slice(0, 4).join("/")
        router.push(url + "/personal/dynamic");
    }
    return (
        <>
            <div className="flex mt-7px w-full h-full">
                {/* 目录 */}
                <div className="w-190px h-full flex flex-col pl-7px mr-40px mt-23px">
                    <div className="font-600  text-xl lh-24px">目录编辑</div>
                    <div className="flex flex-col mt-15px">
                        {category.map((item, index) => (
                            <div key={index}>
                                <div className="flex items-center ml-1">
                                    <div className="w-1.25 h-1.25 rotate-45 shrink-0 bg-[#292929]"></div>
                                    <div className="font-600 text-3.5 lh-normal ml-11.18px text-#646464">{item.content}</div>
                                </div>
                                {item.children.map((children, index) => (
                                    <div key={index} className="flex items-center justify-start ml-28px w-130.54px h-45px">
                                        <div className="w-1.25 h-1.25 rotate-45 shrink-0 border-rd-1 bg-[#4E4644]"></div>
                                        <div className="font-500 flex justify-center text-3.5 lh-normal ml-11.18px text-#474747">{children.content}</div>
                                    </div>
                                ))}
                                <button onClick={hanleInsertNode} className="w-130.54px h-45px border-1px border-#D9D9D9 rounded-4px ml-28px flex justify-center items-center">
                                    <div className="w-5px h-5px bg-#646464 rotate-45"></div>
                                    <div className="font-500 text-sm lh-17px ml-11.18px text-#646464">插入二级目录</div>
                                </button>
                            </div>
                        ))}
                        <button onClick={hanleInsertNode} className={`w-130.54px h-45px border-1px border-#D9D9D9 rounded-4px mt-14px ${category.length == 0 ? "ml-24px" : "ml-12px"} flex justify-center items-center`}>
                            <div className="w-5px h-5px bg-#646464 rotate-45"></div>
                            <div className="font-500 text-sm lh-17px ml-11.18px text-#646464">插入一级目录</div>
                        </button>
                    </div>
                    <div className="flex mt-46px">
                        <div className=" text-#646464">*</div>
                        <div className="font-500 text-sm lh-17px ml-11.18px text-#646464">使用目录编辑功能将目录插入正文中</div>
                    </div>
                    <div className="flex mt-20px">
                        <div className=" text-#646464">*</div>
                        <div className="font-500 text-sm lh-17px ml-11.18px text-#646464">或者可使用格式功能，直接在正文设置目录</div>
                    </div>
                </div>
                <div className="flex flex-1 h-screen">
                    {/* <Editor /> */}
                    <div className='w-full h-full'>
                        <Toolbar
                            editor={editor}
                            defaultConfig={toolbarConfig}
                            mode="default"
                        />
                        <div className='flex flex-col shadow pt-20px mb-2px bg-#fff  shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]'>
                            <input
                                onFocus={handleTitleOrIntroduceFocus}
                                onBlur={handleTitleOrIntroduceBlur}
                                type="text"
                                value={title}
                                placeholder='标题'
                                onChange={handleTitleInput}
                                className='font-600 text-#000 lh-24px text-xl outline-none pl-20px pb-9.5px' />
                            <div className='bg-#C8C4C4 h-1px w-406px'></div>
                            <textarea
                                onFocus={handleTitleOrIntroduceFocus}
                                onBlur={handleTitleOrIntroduceBlur}
                                placeholder='导语（0/200）'
                                value={introduction}
                                onChange={(e) => setIntroduction(e.target.value)}
                                className='text-#B5B5B5 text-400 text-sm lh-17px pt-20px pb-5px outline-none pl-20px' />
                        </div>
                        <Editor
                            defaultConfig={editorConfig}
                            value={html}
                            onCreated={setEditor}
                            onChange={editor => setHtml(editor.getHtml())}
                            mode="default"
                            className="h-full text-[#000] text-3.5 font-not-italic font-500 lh-normal pl-5px bg-#fff pt-5px"
                        />
                    </div>
                    {/* <MyEditor /> */}
                </div>
                <div className="w-320px h-full flex-col pl-15px">
                    <div className="flex ml-8px mt-13px">
                        <button className="btn min-h-32px h-32px min-w-77px w-77px p-0 text-center lh-32px border-primary text-primary font-500 rounded-2px">
                            退出编辑
                        </button>
                        <button onClick={() => publishDynamicRef.current?.show()} className="ml-10px btn h-32px min-h-32px min-w-200px w-200px p-0 text-center lh-32px bg-primary text-#fff font-600 text-sm rounded-2px">
                            发表
                        </button>
                    </div>
                    <div className="-fulkl h-1px bg-#D6DDE4 mt-18.5px"></div>
                    <form action={"post"} className="flex flex-col pl-6px pt-16px">
                        <div className="font-600 text-base lg-19px">帖子属性设置</div>
                        <div className="font-600 text-sm lh-17px mt-22px text-#767C7C">
                            发表到：
                        </div>
                        {/* 勾选所有人、自己 */}
                        <div className="flex mt-12px">
                            <button
                                name="postTarget"
                                id="circleDynamic"
                                className={`w-20px h-20px border-2 rounded-0 ${postTarget.includes("circleDynamic") ? "border-primary" : "border-#D9D9D9"}`}
                                onClick={(event) => handleDynamicTarget(event, "circleDynamic")}
                            >

                                {postTarget.includes("circleDynamic") && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                            </button>
                            <label htmlFor="circleDynamic" className={`ml-10px font-400 text-sm lh-17px ${postTarget.includes("circleDynamic") ? "text-primary" : "text-#625C5A"}`}>
                                圈子动态
                            </label>
                            <button
                                name="postTarget"
                                id="selfDynamic"
                                className={`w-20px h-20px border-2 rounded-0 ${postTarget.includes("selfDynamic") ? "border-primary" : "border-#D9D9D9"} ml-20px`}
                                onClick={(event) => handleDynamicTarget(event, "selfDynamic")}
                            >
                                {postTarget.includes("selfDynamic") && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                            </button>
                            <label htmlFor="selfDynamic" className={`ml-10px font-400 text-sm lh-17px ${postTarget.includes("selfDynamic") ? "text-primary" : "text-#625C5A"}`}>个人动态</label>
                        </div>

                        <div className="font-600 text-sm lh-17px mt-33px text-#767C7C">
                            发表到圈子：
                        </div>
                        <div className="w-full flex items-center mt-18px">
                            {/* 下拉框绑定label */}
                            <select
                                id="targetId"
                                name="targetId"
                                value={selectedValue}
                                onChange={handleChange}
                                className="w-287px h-35px border-1px border-#D9D9D9 rounded-3px mt-18px pl-22px pr-11px outline-none font-600 text-sm lh-17px text-#767C7C">
                                <option value="1">圈子1</option>
                                <option value="2">圈子2</option>
                                <option value="3">圈子3</option>
                            </select>
                            <label htmlFor="targetId" />
                        </div>
                        <div className="font-600 text-sm lh-17px mt-43px text-#767C7C">
                            动态可见范围：
                        </div>
                        <div className="flex mt-20px">
                            <div className="flex flex-col">
                                <div className="flex">
                                    <button
                                        name="dynamicField"
                                        id="all"
                                        className={`w-20px h-20px border-2 rounded-0 ${dynamicField == "all" ? "border-primary" : "border-#D9D9D9"}`}
                                        onClick={(event) => handleDynamicField(event, "all")}
                                    >
                                        {dynamicField == "all" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                                    </button>
                                    <label htmlFor="all" className="ml-10px flex flex-col">
                                        <div className={`font-400 text-sm lh-17px ${dynamicField == "all" ? "text-primary" : "text-#625C5A"}`}>全站</div>
                                        <div className={`font-400 text-xs lh-15px text-#ABABAB`}>全站可查阅</div>
                                    </label>
                                </div>
                                <div className="flex mt-20px">
                                    <button
                                        name="dynamicField"
                                        id="circelMember"
                                        className={`w-20px h-20px border-2 rounded-0 flex ${dynamicField == "circelMember" ? "border-primary" : "border-#D9D9D9"}`}
                                        onClick={(event) => handleDynamicField(event, "circelMember")}
                                    >
                                        {dynamicField == "circelMember" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                                    </button>
                                    <label htmlFor="circelMember" className="ml-10px flex flex-col">
                                        <div className={`font-400 text-sm lh-17px ${dynamicField == "circelMember" ? "text-primary" : "text-#625C5A"}`}>粉丝</div>
                                        <div className={`font-400 text-xs lh-15px text-#ABABAB`}>关注圈子可查阅</div>
                                    </label>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex">
                                    <button
                                        name="dynamicField"
                                        id="fans"
                                        className={`w-20px h-20px border-2 rounded-0 flex ${dynamicField == "fans" ? "border-primary" : "border-#D9D9D9"} ml-20px`}
                                        onClick={(event) => handleDynamicField(event, "fans")}
                                    >
                                        {dynamicField == "fans" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                                    </button>
                                    <label htmlFor="fans" className="ml-10px flex flex-col">
                                        <div className={`font-400 text-sm lh-17px ${dynamicField == "fans" ? "text-primary" : "text-#625C5A"}`}>圈子成员</div>
                                        <div className={`font-400 text-xs lh-15px text-#ABABAB`}>仅付费成员可查阅</div>
                                    </label>
                                </div>
                                <div className="flex mt-20px">
                                    <button
                                        name="dynamicField"
                                        id="self"
                                        className={`w-20px h-20px border-2 rounded-0 flex ${dynamicField == "self" ? "border-primary" : "border-#D9D9D9"} ml-20px`}
                                        onClick={(event) => handleDynamicField(event, "self")}
                                    >
                                        {dynamicField == "self" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                                    </button>
                                    <label htmlFor="self" className="ml-10px flex flex-col">
                                        <div className={`font-400 text-sm lh-17px ${dynamicField == "self" ? "text-primary" : "text-#625C5A"}`}>仅自己</div>
                                        <div className={`font-400 text-xs lh-15px text-#ABABAB`}>仅自己可查阅</div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="font-600 text-sm lh-17px mt-17.5px text-#767C7C">
                            是否允许转载：
                        </div>
                        <div className="flex mt-19px">
                            <button
                                name="beReprinted"
                                id="isReprinted"
                                className={`w-20px h-20px border-2 rounded-0 ${reprinted == "isReprinted" ? "border-primary" : "border-#D9D9D9"}`}
                                onClick={(event) => handleBeReprinted(event, "isReprinted")}
                            >

                                {reprinted == "isReprinted" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                            </button>
                            <label htmlFor="isReprinted" className={`ml-10px font-400 text-sm lh-17px ${reprinted == "isReprinted" ? "text-primary" : "text-#625C5A"}`}>
                                允许
                            </label>
                            <button
                                name="beReprinted"
                                id="notReprinted"
                                className={`w-20px h-20px border-2 rounded-0 ${reprinted == "notReprinted" ? "border-primary" : "border-#D9D9D9"} ml-20px`}
                                onClick={(event) => handleBeReprinted(event, "notReprinted")}
                            >
                                {reprinted == "notReprinted" && <Image src="/images/community/circle/Vector.png" alt="circleDynamic" width={20} height={20} />}
                            </button>
                            <label htmlFor="notReprinted" className={`ml-10px font-400 text-sm lh-17px ${reprinted == "notReprinted" ? "text-primary" : "text-#625C5A"}`}>
                                不允许
                            </label>
                        </div>
                    </form>
                </div>
            </div>
            <dialog ref={publishDynamicRef} className="modal">
                <div className="w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否保留本次编辑？
                    </div>
                    <div className="flex flex-row mt-57px">
                        <button onClick={() => {
                            const modal = publishDynamicRef.current
                            modal?.close()
                        }} className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white">
                            <div className="text-red-500 text-xs font-medium font-['Inter']">不保留</div>
                        </button>
                        <button onClick={handlePublish} className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0">
                            <div className="text-white text-xs font-medium font-['Inter']">保留</div>
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    )
}