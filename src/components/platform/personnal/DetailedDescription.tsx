"use client"
import { useState } from 'react';

const DetailedDescription = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [userInput, setUserInput] = useState('中国电子科技集团有限公司（China Electronics Technol\n' +
        'ogyGroupCorporation，中文简称中国电科、中电科，英\n' +
        '文简称CETC）成立于2002年3月1日，是中央直接管理的\n' +
        '国有重要骨干企业，是中国军工电子主力军、网信事业国\n' +
        '家队、国家战略科技力量。 [1]  中国电科拥有电子信息领\n' +
        '域相对完备的科技创新体系，在电子装备、网信体系、产\n' +
        '业基础、网络安全等领域占据技术主导地位，肩负着支撑\n' +
        '科技自立自强、推进国防现代化、加快数字经济发展、服\n' +
        '务社会民生的重要职责。');

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setUserInput(e.target.value);
    };

    const handleEditClick = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        setIsEditing(false);
        // 在这里可以添加保存编辑后内容的逻辑，比如将内容传递给后端或执行其他操作
    };

    const separateCharacters = (text: string) => {
        return text.split(/([\u4e00-\u9fa5]+)/);
    };
    return (
        <div className="max-w-[356px]">
            <div className="flex justify-between items-center mb-4">
                <div className="fw-600">详细描述</div>
                {!isEditing ? (
                    <div
                        className="i-my-icons-edit cursor-pointer"
                        onClick={handleEditClick}
                    ></div>
                ) : (
                    <div></div>
                )}
            </div>
            {isEditing ? (
                <textarea
                    className="w-full p-2 border rounded-md resize-none"
                    placeholder="在这里输入文本..."
                    value={userInput}
                    onChange={handleInputChange}
                    onBlur={handleSave}
                    autoFocus
                    rows={5} // 设置textarea显示的行数
                />
            ) : (
                <div className="w-full">
                    {separateCharacters(userInput).map((part, index) => {
                        return /[\u4e00-\u9fa5]/.test(part) ? (
                            <span key={index} className="text-black">
                {part}
              </span>
                        ) : (
                            <span key={index} className="text-[#292929] fw-200">
                {part}
              </span>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default DetailedDescription;
