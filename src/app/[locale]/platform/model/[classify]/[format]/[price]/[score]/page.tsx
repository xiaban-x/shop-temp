import ModelCard from "@/components/platform/other/ModelCard";

export default function Page() {
    const numberOfCards = 30; // 定义要渲染的卡片数量

    // 生成要渲染的 ModelCard 组件数组
    const cardsArray = Array.from({length: numberOfCards}, (_, index) => (
        <ModelCard key={index}/>
    ));

    return (
        <div className={"flex flex-col justify-center items-center"}>
            <div className={"xl:w-full flex justify-center items-center mt-47px"}>
                <div
                    className="xl:w-1600px flex flex-wrap justify-center items-center gap-x-5 md:gap-x-8 xl:gap-x-19px">
                    {cardsArray}
                </div>
            </div>
            <div className={"w-582px h-55px border-1px border-base-200 rounded-5px flex justify-center items-center mb-187px"}>
                <div className="join">
                    <button className="bg-base-100 join-item btn btn-sm"><span
                        className={"bg-base-100 i-my-icons-model_left_arrow"}></span></button>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="1"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="2"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="3"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="4"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="5"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="6"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="7"/>
                    <input className="bg-base-100 join-item btn btn-sm rounded-full" type="radio" name="options"
                           aria-label="8"/>
                    <button className="bg-base-100 join-item btn btn-sm"><span
                        className={"bg-base-100 i-my-icons-model_right_arrow"}></span></button>
                </div>
                <div className={"text-[12px]"}>
                    跳转到
                    <input type="text" maxLength={3} className={"w45px ml8px mr10px bg-base-200 pl15px"}/>
                    确认
                </div>
            </div>
        </div>
    );
}
