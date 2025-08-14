export default function Toast(content: string) {
    return (
        <div
            className="fixed z-9999 top-40% left-37% w-462px h-60px border-2px rounded-10px text-base-100 text-14px flex justify-center items-center"
            style={{
                background:
                    "linear-gradient(271deg, rgba(44, 37, 36, 0.90) 21.99%, rgba(83, 66, 62, 0.90) 82.24%)",
                strokeWidth: "2px",
                stroke: "rgba(225, 225, 225, 0.41)",
            }}
        >
            {content}
        </div>
    )
}