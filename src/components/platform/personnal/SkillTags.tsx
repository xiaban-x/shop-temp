
"use client"
import { useState, useEffect, useRef } from 'react';

const SkillTags = () => {
    const [tags, setTags] = useState<string[]>(['HTML', 'CSS', 'JavaScript']);
    const [hoverIndex, setHoverIndex] = useState(-1);
    const [editIndex, setEditIndex] = useState(-1);
    const editRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (editRef.current && !editRef.current.contains(event.target as Node)) {
                setEditIndex(-1); // 点击非编辑区域时退出编辑模式
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleEditIconClick = () => {
        setEditIndex(-2); // 进入添加标签模式
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const newTags = [...tags];
        newTags[index] = e.target.value;
        setTags(newTags);
    };

    const handleRemoveTag = (index: number) => {
        const updatedTags = tags.filter((_, i) => i !== index);
        setTags(updatedTags);
    };

    const handleAddTag = () => {
        setTags([...tags, '']); // 添加新标签
        setEditIndex(tags.length); // 进入编辑模式
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4">
                <div className="font-bold">技能标签</div>
                <div className="i-my-icons-edit pr-40px" onClick={handleEditIconClick}></div>
            </div>
            <div className="w-full mb-4 flex flex-wrap">
                {tags.map((tag, index) => (
                    <div
                        key={index}
                        className="flex items-center mb-2 mr-2 relative"
                        onMouseEnter={() => setHoverIndex(index)}
                        onMouseLeave={() => setHoverIndex(-1)}
                    >
                        {(editIndex === index) ? (
                            <div ref={editRef}>
                                <input
                                    type="text"
                                    className="btn btn-sm mr-2 h-47px rounded-full"
                                    value={tag}
                                    onChange={(e) => handleInputChange(e, index)}
                                    autoFocus
                                />
                            </div>
                        ) : (
                            <button
                                className="btn btn-md mr-2 h-47px rounded-full pl-25px pr-25px"
                                onClick={() => setEditIndex(index)}
                            >
                                {tag}
                            </button>
                        )}
                        {(hoverIndex === index && editIndex !== index) && (
                            <button
                                className="btn btn-sm btn-circle btn-ghost absolute -top-2 -right-2"
                                onClick={() => handleRemoveTag(index)}
                            >
                                x
                            </button>
                        )}
                    </div>
                ))}
                {(editIndex === -2) && (
                    <button
                        className="btn btn-sm btn-circle btn-ghost"
                        onClick={handleAddTag}
                    >
                        +
                    </button>
                )}
            </div>
        </div>
    );
};

export default SkillTags;
