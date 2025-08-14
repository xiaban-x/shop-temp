import React, { useEffect, useState } from 'react'

const Editor = () => {
    // 使用useState初始化一个Map类型的状态
    const [toolbarMap, setToolbarMap] = useState(new Map());

    // 初始化toolbarList
    useEffect(() => {
        let list = ["isStrong", "isItalics", "isUnderline", "isH1", "isH2", "isQuote", "isCodeBlock", "isCodeLineBlock", "isUnorderedList", "isOrderedList", "isLink", "isPic", "isVideo"];
        const map = new Map();
        list.forEach(item => {
            map.set(item, false);
        });
        setToolbarMap(map);
    }, []);

    const handleToolBar = (name: string) => {
        const newMap = new Map(toolbarMap);
        newMap.forEach((value, key) => {
            newMap.set(key, key === name ? !value : false);
        });
        setToolbarMap(newMap);
    }

    // 标题 导语
    const [title, setTitle] = useState<string>('');
    const [introduction, setIntroduction] = useState<string>('');
    const handleTitleInput = (event: any) => {
        setTitle(event.target.value);
    }

    // 正文
    const [text, setText] = useState<string>('')

    const handleInput = (event: any) => {
        console.log(event.target.innerHTML);

        setText(event.target.innerHTML);
    };

    const [selectedText, setSelectedText] = useState<string>('');

    function handleSelection() {
        const selection = window.getSelection();
        const text = selection?.toString();
        setSelectedText(text || '');
    }
    return (
        <div className='w-full h-screen bg-#fff flex flex-col'>
            {/* toolbar */}
            <div className='flex w-full h-42px items-center justify-start space-x-40px px-23px py-10px'>
                <button onClick={() => handleToolBar("isStrong")}>
                    {!toolbarMap.get("isStrong") ? <div className={`i-my-icons-strong_text w-13px h-20px`} /> : <div className={`i-my-icons-strong_text_orange w-13px h-20px`} />}
                </button>
                <button onClick={() => handleToolBar("isItalics")}>
                    {!toolbarMap.get("isItalics") ? <div className={`i-my-icons-italics_text w-13px h-20px`} /> : <div className={`i-my-icons-italics_text_orange w-13px h-20px`} />}
                </button>
                <button onClick={() => handleToolBar("isUnderline")}>
                    {!toolbarMap.get("isUnderline") ? <div className={`i-my-icons-underline_text w-17px h-24px`} /> : <div className={`i-my-icons-underline_text_orange w-17px h-24px`} />}
                </button>
                <button onClick={() => handleToolBar("isH1")}>
                    {!toolbarMap.get("isH1") ? <div className={`i-my-icons-h1_title w-27px h-25px`} /> : <div className={`i-my-icons-h1_title_orange w-27px h-25px`} />}
                </button>
                <button onClick={() => handleToolBar("isH2")}>
                    {!toolbarMap.get("isH2") ? <div className={`i-my-icons-h2_title w-27px h-25px`} /> : <div className={`i-my-icons-h2_title_orange w-27px h-25px`} />}
                </button>
                <button onClick={() => handleToolBar("isQuote")}>
                    {!toolbarMap.get("isQuote") ? <div className={`i-my-icons-quote_text w-19px h-16px`} /> : <div className={`i-my-icons-quote_text_orange w-19px h-16px`} />}
                </button>
                <button onClick={() => handleToolBar("isCodeBlock")}>
                    {!toolbarMap.get("isCodeBlock") ? <div className={`i-my-icons-code_block w-26px h-24px`} /> : <div className={`i-my-icons-code_block_orange w-26px h-24px`} />}
                </button>
                <button onClick={() => handleToolBar("isCodeLineBlock")}>
                    {!toolbarMap.get("isCodeLineBlock") ? <div className={`i-my-icons-code_line_block w-32px h-20px`} /> : <div className={`i-my-icons-code_line_block_orange w-32px h-20px`} />}
                </button>
                <button onClick={() => handleToolBar("isUnorderedList")}>
                    {!toolbarMap.get("isUnorderedList") ? <div className={`i-my-icons-unordered_list w-27px h-22px`} /> : <div className={`i-my-icons-unordered_list_orange w-27px h-22px`} />}
                </button>
                <button onClick={() => handleToolBar("isOrderedList")}>
                    {!toolbarMap.get("isOrderedList") ? <div className={`i-my-icons-ordered_list w-27px h-22px`} /> : <div className={`i-my-icons-ordered_list_orange w-27px h-22px`} />}
                </button>
                <button onClick={() => handleToolBar("isLink")}>
                    {!toolbarMap.get("isLink") ? <div className={`i-my-icons-link_text w-23px h-25px`} /> : <div className={`i-my-icons-link_text_orange w-23px h-25px`} />}
                </button>
                <button onClick={() => handleToolBar("isPic")}>
                    {!toolbarMap.get("isPic") ? <div className={`i-my-icons-pic_text w-26px h-20px`} /> : <div className={`i-my-icons-pic_text_orange w-26px h-20px`} />}
                </button>
                <button onClick={() => handleToolBar("isVideo")}>
                    {!toolbarMap.get("isVideo") ? <div className={`i-my-icons-video_text w-25px h-20px`} /> : <div className={`i-my-icons-video_text_orange w-25px h-20px`} />}
                </button>
            </div>
            <div className='w-full h-0.25 bg-[#E6EDF3]' />
            {/* 标题、导语 */}
            <div className='flex flex-col mt-25px shadow'>
                <input
                    type="text"
                    value={title}
                    placeholder='标题'
                    onChange={handleTitleInput}
                    className='font-600 text-#000 lh-24px text-xl outline-none pl-20px pb-9.5px' />
                <div className='bg-#C8C4C4 h-1px w-406px'></div>
                <textarea
                    placeholder='导语（0/200）'
                    value={introduction}
                    onChange={(e) => setIntroduction(e.target.value)}
                    className='text-#B5B5B5 text-400 text-sm lh-17px pt-20px outline-none pl-20px' />
            </div>
            {/* 正文 */}
            <div className='mt-10px'>
                <div
                    onInput={handleInput}
                    contentEditable={true}
                    // dangerouslySetInnerHTML={{ __html: text }}
                    className='pl-20px w-full h-full outline-none' >
                        <p>dsada</p>
                    </div>
            </div>
        </div>
    )
}

export default Editor
