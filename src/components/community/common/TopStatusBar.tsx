"use client"
import Image from 'next/image'
import ModelModal from "@/components/platform/other/ModelModal";
import React, { ChangeEvent, useEffect, useState } from "react";
import shoppingCartStore from "@/stores/shoppingCartStore";
import { reaction } from "mobx";
import { Message } from "@/app/[locale]/community/service/[list]/detail/chat/page";
import ChatForMessage from "@/components/community/common/ChatForMessage";
import {
    LoginReqDataClass, logout,
    RegReqDataClass,
    ResetPWReqDataClass,
    register,
    resetPassword
} from "@/app/api/auth/auth";
import { usePathname, useRouter } from "next/navigation";
import NavigationLink from "@/components/NavigationLink";

interface CartInfoClass {
    id: number,
    image: string,
    name: string,
    price: number,
    quantity: number,
    selected: boolean
}
interface SystemMesClass {
    id: number,
    title: string,
    content: string,
    pubTime: string,
    readOrNot: boolean,
}
interface MessageListClass {
    id?: number,
    avatar?: string,
    name?: string,
    messages?: Message[],
    isTop?: boolean,
}
interface LikeUsersClass {
    id: number,
    name: string,
    avatar: string,
}
interface LikeClass {
    id: number,
    users: LikeUsersClass[],
    pubTime: string,
}
interface CommentClass {
    id: number,
    avatar: string,
    name: string,
    content: string,
    pubTime: string,
    //0代表评论的是文章，1代表的是回复评论
    commentType: number,
    //评论的文章的id或评论的id
    commentId: number,
}
interface CollectClass {
    id: number,
    avatar: string,
    name: string,
    collectTime: string,
    //0是文章，1是商品，2是课程，3是服务
    collectType: number,
}
//系统消息
const systemMes: SystemMesClass[] = [
    {
        id: 1,
        title: "今天是1克钛新闻发布会",
        content: "处理器性能:处理器性能是衡量计算机系统速度和效能的重要指标之一、主要指标包括时钟频率、微指令执行速度、浮点运算能力等。处理器性能的提产品性能是指产品具有适合用户要求的物理、化学或技术特性，如强度、化学成份、纯度、功率、转速等。而通常所说的产品性能，实际上是指产品的功能和质量两个方面。功能是构成竞争力的首要要素。用户购买某个产品，首先是购买它的功能，也就是实现其所需要的某",
        pubTime: "2023-04-12",
        readOrNot: true,
    },
    {
        id: 2,
        title: "今天是1克钛新闻发布会",
        content: "处理器性能:处理器性能是衡量计算机系统速度和效能的重要指标之一、主要指标包括时钟频率、微指令执行速度、浮点运算能力等。处理器性能的提产品性能是指产品具有适合用户要求的物理、化学或技术特性，如强度、化学成份、纯度、功率、转速等。而通常所说的产品性能，实际上是指产品的功能和质量两个方面。功能是构成竞争力的首要要素。用户购买某个产品，首先是购买它的功能，也就是实现其所需要的某",
        pubTime: "2023-04-12",
        readOrNot: true,
    },
    {
        id: 3,
        title: "今天是1克钛新闻发布会",
        content: "处理器性能:处理器性能是衡量计算机系统速度和效能的重要指标之一、主要指标包括时钟频率、微指令执行速度、浮点运算能力等。处理器性能的提产品性能是指产品具有适合用户要求的物理、化学或技术特性，如强度、化学成份、纯度、功率、转速等。而通常所说的产品性能，实际上是指产品的功能和质量两个方面。功能是构成竞争力的首要要素。用户购买某个产品，首先是购买它的功能，也就是实现其所需要的某",
        pubTime: "2023-04-12",
        readOrNot: true,
    },
    {
        id: 4,
        title: "今天是1克钛新闻发布会",
        content: "处理器性能:处理器性能是衡量计算机系统速度和效能的重要指标之一、主要指标包括时钟频率、微指令执行速度、浮点运算能力等。处理器性能的提产品性能是指产品具有适合用户要求的物理、化学或技术特性，如强度、化学成份、纯度、功率、转速等。而通常所说的产品性能，实际上是指产品的功能和质量两个方面。功能是构成竞争力的首要要素。用户购买某个产品，首先是购买它的功能，也就是实现其所需要的某",
        pubTime: "2023-04-12",
        readOrNot: true,
    },
]
//具体用户的聊天窗消息
const messages: Message[] = [
    {
        name: "我的城市没有海",
        content: "课程还会更新吗",
        sender: "other",
        readOrNot: true,
        pubTime: "20分钟前",
    },
    {
        name: "我的城市没有海",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other",
        readOrNot: false,
        pubTime: "20分钟前",
    }
]
//消息列表
const messageList: MessageListClass[] = [
    {
        id: 1,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 2,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 3,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 4,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 5,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 6,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 7,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 8,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 9,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 10,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
    {
        id: 11,
        avatar: "/images/platform/model/Avatar.png",
        name: "我的城市没有海",
        messages: messages,
        isTop: false
    },
]
//点赞的人
const likeUsers: LikeUsersClass[] = [
    {
        id: 1,
        name: "一克钛",
        avatar: "/images/platform/model/Avatar.png",
    },
    {
        id: 2,
        name: "秋去冬来",
        avatar: "/images/platform/model/Avatar.png",
    },
    {
        id: 3,
        name: "哈哈",
        avatar: "/images/platform/model/Avatar.png",
    },
    {
        id: 4,
        name: "显示",
        avatar: "/images/platform/model/Avatar.png",
    },
    {
        id: 5,
        name: "形式",
        avatar: "/images/platform/model/Avatar.png",
    },
]
//点赞的人2
const likeUsers2: LikeUsersClass[] = [
    {
        id: 1,
        name: "一克钛",
        avatar: "/images/platform/model/Avatar.png",
    },
]
//点赞列表数据
const likes: LikeClass[] = [
    {
        id: 1,
        users: likeUsers,
        pubTime: "2021-03-25",
    },
    {
        id: 2,
        users: likeUsers,
        pubTime: "2021-03-25",
    },
    {
        id: 3,
        users: likeUsers2,
        pubTime: "2021-03-25",
    },
    {
        id: 4,
        users: likeUsers,
        pubTime: "2021-03-25",
    },
]
//评论列表数据
const comments: CommentClass[] = [
    {
        id: 1,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        content: "你的课程我看了，老师讲解的不错，课程分析的很到位哈哈哈哈",
        pubTime: "2021-03-25",
        commentType: 0,
        commentId: 1
    },
    {
        id: 2,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        content: "你的课程我看了，老师讲解的不错，课程分析的很到位哈哈哈哈",
        pubTime: "2021-03-25",
        commentType: 1,
        commentId: 2
    },
    {
        id: 3,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        content: "你的课程我看了，老师讲解的不错，课程分析的很到位哈哈哈哈",
        pubTime: "2021-03-25",
        commentType: 0,
        commentId: 2
    },
    {
        id: 4,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        content: "你的课程我看了，老师讲解的不错，课程分析的很到位哈哈哈哈",
        pubTime: "2021-03-25",
        commentType: 0,
        commentId: 1
    },
    {
        id: 5,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        content: "你的课程我看了，老师讲解的不错，课程分析的很到位哈哈哈哈",
        pubTime: "2021-03-25",
        commentType: 0,
        commentId: 1
    },
]
//收藏列表数据
const collections: CollectClass[] = [
    {
        id: 1,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        collectTime: "2021-03-25",
        collectType: 0
    },
    {
        id: 2,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        collectTime: "2021-03-25",
        collectType: 1
    },
    {
        id: 3,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        collectTime: "2021-03-25",
        collectType: 2
    },
    {
        id: 4,
        avatar: "/images/platform/model/Avatar.png",
        name: "一克钛",
        collectTime: "2021-03-25",
        collectType: 3
    },
]
//最近搜索数据
const searchData: string[] = [
    "机器人模型",
    "大数据课程",
    "设计绘画服务",
    "Java基础课",
    "圣诞树模型",
    "发光材质图",
    "UX资深课程",
    "UI高级课程",
    "沙漠地图",
    "从0到资深Python课程"
]
//搜索联想数据
const searchAssociateData: string[] = [
    "机器人大数据课程",
    "机器人模型",
    "机器人深入学习模型",
    "机器人PHP编程语言模型",
    "机器人材质贴图",
    "机器人发光材质",
    "机器人3D模型"
]
const registerData: RegReqDataClass = {
    username: "hahahj12",
    nickname: "hehe",
    password: "12345aZ@",
    plainPassword: "12345aZ@"
};
const loginData: LoginReqDataClass = {
    credential: "hahahj12",
    password: "12345aZ@"
};
const resetPasswordData: ResetPWReqDataClass = {
    oldPassword: "12345aZ@",
    password: "12345aZ@2",
    plainPassword: "12345aZ@2"
};

const TopStatusBar = () => {

    // 定义一个栈
    const [routeStack, setRouteStack] = useState<string[]>()

  const handleGoBack = () => {
    const currentHostname = window.location.hostname;

    // 如果上一页的域名与当前域名相同，回退到上一页
    window.history.back();
  };


    const router = useRouter()
    const pathname = usePathname();
    const [cartInfo, setCartInfo] = useState<CartInfoClass[]>([
        { id: 1, image: "/images/community/title/ShoppingCartImage.png", name: '机器人模型大数据模型初级课程', price: 10, quantity: 1, selected: false },
        { id: 2, image: "/images/community/title/ShoppingCartImage.png", name: '模型123123', price: 15, quantity: 1, selected: false },
    ]);

    const [cartInfo2, setCartInfo2] = useState<CartInfoClass[]>([
        { id: 1, image: "/images/community/title/ShoppingCartImage.png", name: '模型123123', price: 10, quantity: 1, selected: false },
        { id: 2, image: "/images/community/title/ShoppingCartImage.png", name: '模型123123', price: 15, quantity: 1, selected: false },
    ]);

    const [cartInfo3, setCartInfo3] = useState<CartInfoClass[]>([
        { id: 1, image: "/images/community/title/ShoppingCartImage.png", name: '开发一克钛平台', price: 10, quantity: 1, selected: false },
        { id: 2, image: "/images/community/title/ShoppingCartImage.png", name: '开发一克钛平台', price: 15, quantity: 1, selected: false },
        { id: 3, image: "/images/community/title/ShoppingCartImage.png", name: '开发一克钛平台', price: 15, quantity: 1, selected: false },
        { id: 4, image: "/images/community/title/ShoppingCartImage.png", name: '开发一克钛平台', price: 15, quantity: 1, selected: false },
    ]);

    //控制打开购物车
    const [openCart, setOpenCart] = useState<boolean>(shoppingCartStore.isOpenCart);
    useEffect(() => {
        // 设置一个reaction以在isOpenCart变化时更新本地状态
        const disposer = reaction(
            () => shoppingCartStore.isOpenCart,
            (isOpenCart) => {
                setOpenCart(isOpenCart);
            }
        );

        // 当组件卸载时清理reaction
        return () => {
            disposer();
        };
    }, [shoppingCartStore]);
    //实际上渲染的商品信息列表
    const [cartItems, setCartItems] = useState<CartInfoClass[]>(cartInfo);

    const [selectAll, setSelectAll] = useState(false);
    const [totalPrice, setTotalPrice] = useState(0);
    const [selectedItemCount, setSelectedItemCount] = useState(0);
    const [variety, setVariety] = useState('课程');
    //控制消息中心抽屉的开关
    const [isOpenMessage, setIsOpenMessage] = useState<boolean>(false);
    //控制点击头像后的弹窗的开关
    const [isOpenAvatarInfo, setIsOpenAvatarInfo] = useState<boolean>(false);
    useEffect(() => {
        setIsOpenAvatarInfo(false);
    },[pathname])
    //控制消息中心的导航栏
    const [messageNav, setMessageNav] = useState("消息列表");
    //控制系统信息的详情的展开
    const [isOpenSystemInfo, setIsOpenSystemInfo] = useState<boolean>(false);
    //控制系统消息文字的展开收缩状况
    const [expandedStates, setExpandedStates] = useState(new Array(systemMes.length).fill(false));
    //新增状态来跟踪当前聊天对象
    const [currentChat, setCurrentChat] = useState<MessageListClass>();
    //管理点击具体用户后聊天窗的消息
    const [messagesForChat, setMessagesForChat] = useState<Message[]>(messageList[0].messages!);
    //管理用户在圈子聊天界面输入框的状态
    const [inputMessage, setInputMessage] = useState(""); // 用户输入
    //管理likes的状态
    const [likesState, setLikesState] = useState<LikeClass[]>(likes);
    //控制点赞界面的删除按钮
    const [showDelLike, setShowDelLike] = useState(Array(likes.length).fill(false));
    //管理comments的状态
    const [commentsState, setCommentsState] = useState<CommentClass[]>(comments);
    //控制评论界面的删除按钮
    const [showDelComment, setShowDelComment] = useState(Array(likes.length).fill(false));
    //管理collections的状态
    const [collectionsState, setCollectionsState] = useState<CollectClass[]>(collections);
    //管理收藏界面的删除按钮
    const [showDelCollection, setShowDelCollection] = useState(Array(likes.length).fill(false));
    //管理当前搜索框输入的内容
    const [searchTerm, setSearchTerm] = useState<string>("");
    //管理最近搜索框的展开收缩状态
    const [showRecentSearches, setShowRecentSearches] = useState<boolean>(false);
    //管理推荐搜索框的展开收缩状态
    const [showCorrelationSearch, setShowCorrelationSearch] = useState<boolean>(false);
    //管理推荐搜索框的内容
    const [searchAssociateDataState, setSearchAssociateDataState] = useState<string[]>(searchAssociateData);
    //管理登录状态
    const [isLogin, setIsLogin] = useState<boolean>(localStorage.getItem('token') !== null);
    const toggleExpansion = (index: number) => {
        const newExpandedStates = [...expandedStates];
        newExpandedStates[index] = !newExpandedStates[index];
        setExpandedStates(newExpandedStates);
    };
    const openChat = (message: MessageListClass) => {
        setCurrentChat(message); // 设置当前聊天对象
        setMessagesForChat(message.messages!); // 设置聊天消息
    };
    useEffect(() => {
        switch (variety) {
            case '课程':
                setCartItems(cartInfo);
                break;
            case '数字商品':
                setCartItems(cartInfo2);
                break;
            case '服务':
                setCartItems(cartInfo3);
                break;
        }
    }, [variety, cartInfo, cartInfo2, cartInfo3]);

    useEffect(() => {
        const selectedItems = cartItems.filter(item => item.selected);
        const totalPrice = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setTotalPrice(totalPrice);
        setSelectedItemCount(selectedItems.length);
    }, [cartItems, variety]);

    // const handleSelectAll = () => {
    //     const updatedCart = cartItems.map(item => ({ ...item, selected: !selectAll }));
    //     setCartItems(updatedCart);
    //     setSelectAll(!selectAll);
    // };
    const handleSelectAll = () => {
        setCartItems(prevCartItems => {
            const updatedCart = prevCartItems.map(item => ({ ...item, selected: !selectAll }));
            setSelectAll(!selectAll);
            return updatedCart;
        });
    };
    const handleSelectVariety = (label: string) => {
        setVariety(label);

    }
    const handleSelectItem = (id: number) => {
        const updatedCart = cartItems.map(item =>
            item.id === id ? { ...item, selected: !item.selected } : item
        );
        setCartItems(updatedCart);
    };
    const handleRemoveItem = (id: any) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        setSelectAll(false);
    };
    // 删除点赞消息
    const handleDelLike = (index: number) => {
        const newLikesState = [...likesState];
        newLikesState.splice(index, 1);
        setLikesState(newLikesState)
    }
    // 删除评论消息
    const handleCommentLike = (index: number) => {
        const newCommentState = [...commentsState];
        newCommentState.splice(index, 1);
        setCommentsState(newCommentState)
    }
    // 删除收藏信息
    const handleDelCollection = (index: number) => {
        const newCollectionState = [...collectionsState];
        newCollectionState.splice(index, 1);
        setCollectionsState(newCollectionState)
    }
    //收藏模块根据不同收藏类型渲染不同的字
    const renderCollectionText = (collectType: number) => {
        switch (collectType) {
            case 0:
                return <span className={"text-#999"}>收藏了我的文章</span>
            case 1:
                return <span className={"text-#999"}>收藏了我的商品</span>
            case 2:
                return <span className={"text-#999"}>收藏了我的课程</span>
            case 3:
                return <span className={"text-#999"}>收藏了我的服务</span>
        }
    }

    //搜索框的输入事件，
    //根据输入的内容，显示相关搜索内容
    //如果为空，显示最近搜索内容
    //如果输入不为空，根据输入的内容，与searchAssociateData匹配显示相关搜索内容
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value: string = event.target.value;
        setSearchTerm(value);
        setShowRecentSearches(value === "");
        setShowCorrelationSearch(value !== "");
        const filteredData: string[] = searchAssociateData.filter((item) => item.includes(value));
        setSearchAssociateDataState(filteredData);
    };

    //搜索框的回车事件
    const handleSearch = () => {
        console.log("要搜索:", searchTerm);
    };

    //点击最近搜索的item时，
    //将点击的item赋值给searchTerm，并更新searchAssociateDataState
    //同时关闭最近搜索列表，开启推荐搜索列表
    const handleRecentSearchClick = (currentClickItem: string) => {
        setSearchTerm(currentClickItem);
        const filteredData: string[] = searchAssociateData.filter((item) => item.includes(currentClickItem));
        setSearchAssociateDataState(filteredData);
        setShowRecentSearches(false);
        setShowCorrelationSearch(true);
    };



    const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (
            !target.closest('.search-container') &&
            !target.closest('.suggestions-container')
        ) {
            setShowRecentSearches(false);
            setShowCorrelationSearch(false);
        }
    };
    // 点击搜索框，最近搜索，推荐搜索以外的其他地方都会关闭掉最近搜索框和推荐搜索框
    useEffect(() => {
        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    //点击搜索框时，如果内容为空，则显示最近搜索的内容，否则显示相关搜索的内容
    const handleInputClick = () => {
        if (searchTerm === "") {
            setShowRecentSearches(true);
        } else {
            setShowCorrelationSearch(true);
        }
    }

    useEffect(() => {
    }, [searchAssociateDataState, showCorrelationSearch]);

    const clickAvatar = () => {
        setIsOpenAvatarInfo(!isOpenAvatarInfo)
    }
    const loginAfterClickAvatar = () => {
        const url = pathname.slice(0, 4) + "/login"
        router.push(url)
    }

    const exit = () => {
        if (isLogin) {
            logout().then(r => {
                setIsLogin(false);
                setIsOpenAvatarInfo(false);
            });
        }
    }
    return (
        <div className={"flex w-full h-40px items-center font-['PangFang+SC'] fixed top-0 z-100 bg-base-100"} >
            {/*logo*/}
            <div className={"flex justify-center items-center text-3xl font-extralight left-5px"}>
                <Image src="/images/community/title/LOGO.png" width={59.21} height={21.9} alt={"LOGO"} />
            </div>
            <button
                onClick={handleGoBack}
                className={"flex items-center justify-center h-24px w-130px btn min-h-30px min-w-130px px-2 py-2px gap-0 ml-27px bg-#fff"}>
                <div className='h-19.5px w-19.5px flex justify-center items-center'>
                    <div className='h-full w-full i-my-icons-circle_path flex justify-center items-center'>
                        <div className='i-my-icons-circle_arrow w-7.45px h-13.4px' />
                    </div>
                </div>
                <div className="text-sm	font-400 lh-17px ml-4.5px h-17px mb-1px">返回上一页</div>
            </button>
            {/* 搜索栏 */}
            <div className={"h-32px search-container absolute left-18vw w-23vw"}>
                <div className={"h-32px pl-11px p-4px flex items-center bg-gray-50 rounded-sm shadow-inner border border-zinc-100 absolute w-23vw"}>
                    <span className={"i-my-icons-gray_search mr-11px w-16px h-16px"}></span>
                    <input
                        className={"bg-#F9F9F9 w-23vw text-sm outline-none"}
                        type="text"
                        placeholder={"程序员集中营"}
                        value={searchTerm}
                        onClick={() => handleInputClick()}
                        onChange={handleInputChange}
                        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    />
                </div>
                {showRecentSearches && (
                    <div className={"suggestions-container absolute top-40px w-23vw bg-base-100 border border-#D8D8D8 rounded-2px pl-12px py-15px"}>
                        <div className={"flex justify-between mb-10px pr-12px"}>
                            <span className={"text-14px text-#999"}>最近搜索</span>
                            <span className={"w-14px h-14px i-my-icons-trash_can_search_record"}></span>
                        </div>
                        <div className={"flex flex-wrap"}>
                            {searchData.map((item, index) => (
                                <span
                                    key={index}
                                    className={"mr-12px mb-12px px-11px py-8px text-14px bg-#F5F5F5 rounded-3px cursor-pointer"}
                                    onClick={() => handleRecentSearchClick(item)}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {showCorrelationSearch && searchAssociateDataState.length > 0 && (
                    <div className={"flex flex-col suggestions-container absolute top-40px w-23vw bg-base-100 border border-#D8D8D8 rounded-2px pl-12px py-15px"}>
                        {searchAssociateDataState.map((item, index) => (
                            <div key={index} className={"cursor-pointer mb-10px text-14px"}>
                                {item.split(new RegExp(`(${searchTerm})`, 'i')).map((part, i) => (
                                    i % 2 === 0 ? (
                                        <span key={i} className={"text-#999"}>{part}</span>
                                    ) : (
                                        <span key={i} className={"text-primary"}>{part}</span>
                                    )
                                ))}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className={"flex justify-center items-center fixed right-25px"}>
                {/*右侧三个功能键*/}
                <div className={"flex justify-center items-center"}>
                    {/*购物车*/}
                    <button onClick={() => setOpenCart(true)} className={"relative"}>
                        {/*<Image src={"/images/common/ShoppingCart.png"} alt={"shoppingCart"} width={22} height={20}></Image>*/}
                        <span className={"w-22px h-20px i-my-icons-shopping_cart_top"}></span>
                        <span className={"w-8px h-8px i-my-icons-red_point absolute top-2px left-17px"}></span>
                    </button>
                    {/*消息中心*/}
                    <button className={"relative  ml-45px mr-45px"}
                        onClick={() => setIsOpenMessage(!isOpenMessage)}>
                        <span className={"i-my-icons-email w-20px h-16.65px"}></span>
                        <span className={"flex justify-center items-center text-10px fw-400 text-base-100 px-5px rounded-full h-11px bg-#FF3838 absolute top-3px left-13px"}>99+</span>
                    </button>
                    {/*设置*/}
                    <button className={"mr-43px"}>
                        <span className={"i-my-icons-setting w-20px h-18.9px"}></span>
                    </button>
                    {/*头像*/}
                    <button onClick={() => clickAvatar()}>
                        <Image src={localStorage.getItem("token") ? "/images/platform/model/Avatar.png" : "/images/common/NoLoginAvatarRightTop.png"}
                            alt={"Avatar"}
                            className={"border border-primary rounded-full mt-4px"}
                            width={22}
                            height={22}></Image>
                    </button>
                </div>
            </div>
            {/*购物车界面*/}
            <ModelModal isOpen={openCart} handleClose={() => { setOpenCart(false) }}>
                {/* 购物车页面 */}
                <div className={"w-869px h-638px"}>
                    <div className={"pl-16px pt-28px border-b border-#D4D4D4 z-2 mb-14px"}>
                        <div className="font-semibold mb-21px">
                            我的购物车
                        </div>
                        {/*选择商品种类*/}
                        <div className={"space-x-69px fw-400 text-#666 relative z-3 ml-31px"}>
                            <button className={"pb-10px " + `${variety === '课程' ? "text-primary border-b-2px border-primary" : ""}`}
                                onClick={() => { handleSelectVariety('课程') }}>课程</button>
                            <button className={"pb-10px " + `${variety === '数字商品' ? "text-primary border-b-2px border-primary" : ""}`}
                                onClick={() => { handleSelectVariety('数字商品') }}>数字商品</button>
                            <button className={"pb-10px " + `${variety === '服务' ? "text-primary border-b-2px border-primary" : ""}`}
                                onClick={() => { handleSelectVariety('服务') }}>服务</button>
                        </div>
                    </div>
                    <div>
                        <div className="fw-400 text-14px text-#292929 w-full h-500px">
                            {/*标题栏*/}
                            <div className={"flex h-40px"}>
                                <div className="text-center w-130px">
                                    <label className="flex items-center pl-42px">
                                        <input type="checkbox" onChange={handleSelectAll} checked={selectAll} />
                                        <span className='ml-10px'>全选</span>
                                    </label>
                                </div>
                                <div className="text-start w-146px ml-78px">预览图</div>
                                <div className="text-start w-282px">名称</div>
                                <div className="text-start w-145px">价格</div>
                                <div className="text-start w-145px">操作</div>
                            </div>
                            <div className={"max-h-475px overflow-auto"}>
                                {cartItems.map((item, index) => (
                                    <div key={index} className={"flex items-center h-88px " + `${item.selected ? "bg-#FFF8F6" : ""}`}>
                                        <div className="pl-42px">
                                            <input type="checkbox" onChange={() => handleSelectItem(item.id)} checked={item.selected} />
                                        </div>
                                        <div className="text-start ml-140px w-146px">
                                            <Image src={item.image}
                                                alt={"product"}
                                                className={"rounded"}
                                                width={74}
                                                height={74}></Image>
                                        </div>
                                        <div className="text-start w-282px whitespace-normal">{item.name}</div>
                                        <div className="text-start w-145px text-primary font-semibold">
                                            <span>￥</span>
                                            <span className={"text-20px"}>{item.price}</span>
                                        </div>
                                        <div className="text-start w-145px text-#999999">
                                            <button onClick={() => handleRemoveItem(item.id)}>删除</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/*底部付款部分*/}
                        <div className="bg-base-100 flex w-full border-t border-#ABABAB items-center justify-between text-20px absolute bottom-0">
                            <div className={"ml-51px fw-500"}>
                                <span>共</span>
                                <span className={"text-primary"}>{cartItems.length}</span>
                                <span>件商品</span>
                            </div>
                            <div className={"ml-50px"}>
                                <span className={"font-semibold"}>共计：</span>
                                <span className={"text-primary ml-9px"}>￥{totalPrice}</span>
                            </div>
                            <button className={"text-base-100 font-semibold rounded w-308px h-73px " + `${totalPrice !== 0 ? "bg-primary" : "bg-#292929"}`}>马上付款</button>
                        </div>
                    </div>
                </div>
            </ModelModal>
            {/*消息中心界面*/}
            {
                isOpenMessage &&
                <div className={"fixed top-40px right-0 flex z-5 bg-base-100 h-100%"}>
                    <div className={"w-366px shadow border-t border-r border-#EDEDED"}>
                        {messageNav === "消息列表" && (
                            isOpenSystemInfo
                                ?
                                <div className={"h-100% overflow-y-auto pb-80px"}>
                                    <div className={"pb-35.5px pl-22px mt-30px border-b border-#EDEDED flex items-center"}>
                                        <button onClick={() => setIsOpenSystemInfo(false)}>
                                            <span className={"w-8px h-16px i-my-icons-left_arrow"}></span>
                                        </button>
                                        <span className={"ml-10px mt-3px"}>系统消息</span>
                                    </div>
                                    <div className={"space-y-16px mt-15.5px pl-22px pr-18px"}>
                                        {systemMes.map((item, index) => (
                                            <div key={index} className={"px-14px py-11px bg-#F9F9F9 rounded-3px"}>
                                                {/*系统消息上部分*/}
                                                <div className={"flex justify-between items-center text-#333 mb-15px"}>
                                                    <span>{item.title}</span>
                                                    <span className={"i-my-icons-top_toolbar"}></span>
                                                </div>
                                                {/* 内容 */}
                                                <div
                                                    className={`w-290px text-13px text-#6D6D6D leading-20px line-clamp-3 overflow-hidden ${expandedStates[index] ? "line-clamp-none" : ""} transition-max-h duration-300`}
                                                    onClick={() => toggleExpansion(index)}
                                                >
                                                    {item.content}
                                                </div>
                                                {/* 底部 */}
                                                <div className="flex justify-between mt-12px text-12px">
                                                    <span className="text-primary cursor-pointer" onClick={() => toggleExpansion(index)}>
                                                        {expandedStates[index] ? "全部收齐" : "全部展开"}
                                                    </span>
                                                    <span className="text-#999">{item.pubTime}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                :
                                (
                                    currentChat
                                        ?
                                        <div className={"h-82%"}>
                                            {/* 显示当前聊天对象的信息，以及聊天内容 */}
                                            <div className={"h-full mt-23px"}>
                                                <div className={"flex justify-between items-center ml-19px mb-9.5px mr-18px pb-20.5px border-b border-#EDEDED"}>
                                                    <div className={"flex items-center"}>
                                                        {/* 返回按钮 */}
                                                        <button onClick={() => setCurrentChat(undefined)}>
                                                            <span className={"w-8px h-16px i-my-icons-left_arrow mr-10px"}></span>
                                                        </button>
                                                        <Image src={currentChat.avatar!} alt={"avatar"} width={39} height={39}></Image>
                                                        <span className={"ml-10px mt-3px"}>{currentChat.name}</span>
                                                    </div>
                                                    <span className={"i-my-icons-top_toolbar"}></span>
                                                </div>
                                                {/* 聊天内容展示 */}
                                                <div className={"h-full"}>
                                                    {ChatForMessage(messagesForChat!, setMessagesForChat, inputMessage, setInputMessage)}
                                                </div>
                                            </div>
                                        </div>
                                        :
                                        <div className={"h-100% overflow-y-auto space-y-30px pt-23px pl-22px"}>
                                            <button className={"flex items-center"}
                                                onClick={() => setIsOpenSystemInfo(true)}>
                                                <span className={"w-39px h-39px i-my-icons-system_message"}></span>
                                                <div className={"w-143px truncate ml-10px mr-55px text-start"}>
                                                    <div className={"text-14px"}>系统消息</div>
                                                    <div className={"text-12px text-#666"}>你的账户充值了30元</div>
                                                </div>
                                                <div className={"text-12px text-#999"}>30分钟前</div>
                                            </button>
                                            {messageList.map((item, index) => (
                                                <button key={index} className={"flex items-center"}
                                                    onClick={() => openChat(item)}>
                                                    <Image src={item.avatar!} alt={"avatar"} width={39} height={39}></Image>
                                                    <div className={"w-143px truncate ml-10px mr-55px text-start"}>
                                                        <div className={"text-14px"}>{item.name}</div>
                                                        <div className={"text-12px text-#666"}>{item.messages![0].content}</div>
                                                    </div>
                                                    <div className={"text-12px text-#999"}>{item.messages![0].pubTime}</div>
                                                    {item.messages!.filter(message => message.readOrNot === false).length !== 0 &&
                                                        <div className={"flex justify-center items-center text-10px fw-400 text-base-100 min-w-18px h-11px px-3px rounded-full bg-#FF3838 ml-7px"}>
                                                            {item.messages!.filter(message => message.readOrNot === false).length}
                                                        </div>
                                                    }
                                                </button>
                                            ))}
                                        </div>
                                )
                        )}

                        {messageNav === "点赞" && (
                            likesState.length == 0
                                ?
                                <div className={"h-90% flex flex-col justify-center items-center"}>
                                    <Image src={"/images/community/title/message/LikeMessage.png"} alt={"pic"} width={122} height={122}></Image>
                                    <div className={"text-14px text-#999 mt-14px"}>还没有收到赞奥</div>
                                </div>
                                :
                                <div className={"mt-8px h-100% overflow-y-auto"}>
                                    {likesState.map((item, index) => (
                                        <div key={index} className={`flex pt-15px pb-14px px-22px relative ${showDelLike[index] ? "bg-#F4F4F4" : ""}`}
                                            onMouseEnter={() => {
                                                setShowDelLike(prevState => {
                                                    const newState = [...prevState];
                                                    newState[index] = true;
                                                    return newState;
                                                });
                                            }}
                                            onMouseLeave={() => {
                                                setShowDelLike(prevState => {
                                                    const newState = [...prevState];
                                                    newState[index] = false;
                                                    return newState;
                                                });
                                            }}>
                                            <div>
                                                {item.users.length > 1
                                                    ?
                                                    <div className={"flex relative w-59px"}>
                                                        <Image src={item.users[0].avatar} alt={"avatar"} width={39} height={39} className={"border rounded-full border-primary"} />
                                                        <Image src={item.users[1].avatar} alt={"avatar"} width={39} height={39} className={"absolute left-19px border rounded-full border-primary"} />
                                                    </div>
                                                    :
                                                    <Image src={item.users[0].avatar} alt={"avatar"} width={39} height={39} className={"border rounded-full border-primary"} />
                                                }
                                            </div>
                                            <div className={"ml-13px mr-13px"}>
                                                <div className={"text-14px"}>
                                                    {item.users.length > 1
                                                        ?
                                                        <div>{item.users[0].name}、{item.users[1].name}等{item.users.length}人</div>
                                                        :
                                                        <div>{item.users[0].name}</div>
                                                    }
                                                </div>
                                                <div className={"text-12px text-#999999"}>{item.pubTime}</div>
                                            </div>
                                            <div className={"text-14px text-#999999"}>赞了你的评论</div>
                                            <div className={"absolute bottom-12px right-10px"}>
                                                {showDelLike[index] &&
                                                    <button onClick={() => handleDelLike(index)}>
                                                        <span className={"w-13.3px h-14px i-my-icons-trash_can"}></span>
                                                        <span className={"text-12px text-#999"}>删除</span>
                                                    </button>}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                        )}
                        {messageNav === "评论" && (
                            commentsState.length == 0
                                ?
                                <div className={"h-90% flex flex-col justify-center items-center"}>
                                    <Image src={"/images/community/title/message/CommentMessage.png"} alt={"pic"} width={122} height={122}></Image>
                                    <div className={"text-14px text-#999 mt-14px"}>还未有人给你评论或回复奥</div>
                                </div>
                                :
                                <div className={"mt-8px h-100% overflow-y-auto"}>
                                    {commentsState.map((item, index) => (
                                        <div key={index}>
                                            <div key={index} className={`flex mx-10px py-10px px-10px  relative ${showDelComment[index] ? "bg-#F4F4F4" : ""}`}
                                                onMouseEnter={() => {
                                                    setShowDelComment(prevState => {
                                                        const newState = [...prevState];
                                                        newState[index] = true;
                                                        return newState;
                                                    });
                                                }}
                                                onMouseLeave={() => {
                                                    setShowDelComment(prevState => {
                                                        const newState = [...prevState];
                                                        newState[index] = false;
                                                        return newState;
                                                    });
                                                }}>
                                                <div>
                                                    <Image src={item.avatar} alt={"avatar"} width={39} height={39} className={"border rounded-full border-primary"} />
                                                </div>
                                                <div className={"ml-13px mr-36px w-168px text-14px"}>
                                                    <div className={"mb-4px"}>
                                                        <span className={"mr-13px"}>{item.name}</span>
                                                        {item.commentType === 0
                                                            ?
                                                            <span className={"text-#999"}>评论了我的文章</span>
                                                            :
                                                            <span className={"text-#999"}>回复了我的评论</span>}
                                                    </div>
                                                    <div style={{
                                                        display: '-webkit-box',
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                        WebkitLineClamp: 2,
                                                        lineHeight: '1.4'
                                                    }}>{item.content}</div>
                                                    <div className={"text-12px text-#999 mt-4px"}>{item.pubTime}</div>
                                                </div>
                                                <div className={"w-66px h-75px py-6px pl-5px pr-3px text-11px text-#999 border-0.5 border-#D8D8D8 rounded-3px font-medium"}>
                                                    <div className={"h-60px"}
                                                        style={{
                                                            display: '-webkit-box',
                                                            WebkitBoxOrient: 'vertical',
                                                            overflow: 'hidden',
                                                            WebkitLineClamp: 4,
                                                            lineHeight: '1.4', // 调整行高
                                                            maxHeight: "70px"
                                                        }}>
                                                        ChatGPT规模化服务的经验与教训科技的哈哈啊哈哈哈哈
                                                    </div>
                                                </div>

                                                <div className={"absolute bottom-9px left-139px"}>
                                                    {showDelComment[index] &&
                                                        <button onClick={() => handleCommentLike(index)}>
                                                            <span className={"w-13.3px h-14px i-my-icons-trash_can"}></span>
                                                            <span className={"text-12px text-#999"}>删除</span>
                                                        </button>}
                                                </div>
                                            </div>
                                            <div className={"border-t-0.5 border-#D8D8D8 mx-22px mt-10px"}></div>
                                        </div>
                                    ))}
                                </div>
                        )}
                        {messageNav === "收藏" && (
                            collectionsState.length == 0
                                ?
                                <div className={"h-90% flex flex-col justify-center items-center"}>
                                    <Image src={"/images/community/title/message/CollectionMessage.png"} alt={"pic"} width={122} height={122}></Image>
                                    <div className={"text-14px text-#999 mt-14px"}>你的收藏为空，赶紧去看看吧</div>
                                </div>
                                :
                                <div className={"mt-8px h-100% overflow-y-auto"}>
                                    {collectionsState.map((item, index) => (
                                        <div key={index} className={`flex items-center mx-10px py-12px px-10px  relative ${showDelCollection[index] ? "bg-#F4F4F4" : ""}`}
                                            onMouseEnter={() => {
                                                setShowDelCollection(prevState => {
                                                    const newState = [...prevState];
                                                    newState[index] = true;
                                                    return newState;
                                                });
                                            }}
                                            onMouseLeave={() => {
                                                setShowDelCollection(prevState => {
                                                    const newState = [...prevState];
                                                    newState[index] = false;
                                                    return newState;
                                                });
                                            }}>
                                            <div>
                                                <Image src={item.avatar} alt={"avatar"} width={39} height={39} className={"border rounded-full border-primary"} />
                                            </div>
                                            <div className={"ml-13px mr-36px w-168px text-14px"}>
                                                <div className={"mb-4px"}>
                                                    <span className={"mr-13px"}>{item.name}</span>
                                                    {renderCollectionText(item.collectType)}
                                                </div>
                                                <div className={"text-12px text-#999 mt-4px"}>{item.collectTime}</div>
                                            </div>
                                            <div className={"w-66px h-75px py-6px pl-5px pr-3px text-11px text-#999 border-0.5 border-#D8D8D8 rounded-3px font-medium"}>
                                                <div className={"h-60px"}
                                                    style={{
                                                        display: '-webkit-box',
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                        WebkitLineClamp: 4,
                                                        lineHeight: '1.4', // 调整行高
                                                        maxHeight: "70px"
                                                    }}>
                                                    ChatGPT规模化服务的经验与教训科技的哈哈啊哈哈哈哈
                                                </div>
                                            </div>

                                            <div className={"absolute bottom-27px left-139px"}>
                                                {showDelCollection[index] &&
                                                    <button onClick={() => handleDelCollection(index)}>
                                                        <span className={"w-13.3px h-14px i-my-icons-trash_can"}></span>
                                                        <span className={"text-12px text-#999"}>删除</span>
                                                    </button>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                        )}
                    </div>
                    {/*导航栏*/}
                    <div className={" w-279px pl-21px border-t border-#EDEDED shadow pt-23px"}>
                        <div className={"flex items-center fw-500"}>
                            <span className={"w-19px h-19px i-my-icons-message_bell mr-5px"}></span>
                            <span>消息中心</span>
                        </div>
                        <div className={"text-14px fw-400 space-y-8px mt-33px"}>
                            <button className={`${messageNav === "消息列表" ? "text-16px text-primary font-semibold bg-#FFF5F3 " : ""}" py-11px pl-18px w-123px flex justify-start"`}
                                onClick={() => setMessageNav("消息列表")}>
                                <span>消息列表</span>
                                <span className={"flex justify-center items-center text-10px fw-400 text-base-100 px-5px rounded-full h-11px bg-#FF3838"}>99+</span>
                            </button>
                            <button className={`${messageNav === "点赞" ? "text-16px text-primary font-semibold bg-#FFF5F3 " : ""}" py-11px pl-18px w-123px flex justify-start"`}
                                onClick={() => setMessageNav("点赞")}>
                                <span>点赞</span>
                                <span className={"flex justify-center items-center text-10px fw-400 text-base-100 px-5px rounded-full h-11px bg-#FF3838"}>99+</span>
                            </button>
                            <button className={`${messageNav === "评论" ? "text-16px text-primary font-semibold bg-#FFF5F3 " : ""}" py-11px pl-18px w-123px flex justify-start"`}
                                onClick={() => setMessageNav("评论")}>
                                <span>评论</span>
                                <span className={"flex justify-center items-center text-10px fw-400 text-base-100 px-5px rounded-full h-11px bg-#FF3838"}>99+</span>
                            </button>
                            <button className={`${messageNav === "收藏" ? "text-16px text-primary font-semibold bg-#FFF5F3 " : ""}" py-11px pl-18px w-123px flex justify-start"`}
                                onClick={() => setMessageNav("收藏")}>
                                <span>收藏</span>
                                <span className={"flex justify-center items-center text-10px fw-400 text-base-100 px-5px rounded-full h-11px bg-#FF3838"}>99+</span>
                            </button>
                        </div>
                    </div>
                </div>
            }
            {/*消息中心界面*/}
            {
                isOpenAvatarInfo &&
                <div className={"fixed top-48px right-28px z-5 bg-base-100 w-220px h-274px " +
                    "rounded-10px border border-#D8D8D8 shadow-[0px_1px_1px_0px_rgba(252,252,252,0.25)_inset] " +
                    "pt-12px px-10px pb-17px text-14px"}>
                    {
                        localStorage.getItem("token")
                            ?
                            <div className={"flex items-center mx-2px cursor-pointer"}>
                                <Image src={"/images/platform/model/Avatar.png"}
                                    alt={"avatar"} width={39} height={39}
                                    className={"mr-5px"}></Image>
                                <div className={"text-[#292929] font-Inter text-3.5 font-not-italic font-600 lh-normal"}>
                                    用户123
                                </div>
                            </div>
                            :
                            <div className={"flex items-center mx-2px cursor-pointer"} onClick={() => loginAfterClickAvatar()}>
                                <Image src={"/images/common/NoLoginAvatarAfterClick.png"}
                                    alt={"avatar"} width={39} height={39}
                                    className={"mr-5px"}></Image>
                                <div>
                                    <div className={"text-[#292929] font-Inter text-3.5 font-not-italic font-600 lh-normal"}>未登录</div>
                                    <div className={"text-[#666] font-Inter text-2.5 font-not-italic font-500 lh-normal"}>登录后，即可购买商品课程等服务</div>
                                </div>
                            </div>
                    }
                    <div className={"mt-10px w-full"}>
                        <NavigationLink href={"/community/collection"} className={"flex w-full items-center justify-between pl-11px pb-8px pt-7px pr-12px bg-#f8f8f8 rounded-5px"}>
                            <span className={"flex items-center"}>
                                <Image src={"/images/common/MyCollection.png"} alt={"collection"} width={12.5} height={12.19}></Image>
                                <span className={"ml-9.25px"}>我的收藏</span>
                            </span>
                            <Image src={"/images/common/ArrowRight.png"} alt={"arrow"} width={3.5} height={7}></Image>
                        </NavigationLink>
                    </div>
                    <div className={"mt-7px w-full"}>
                        <NavigationLink href={"/community/order"} className={"flex w-full items-center justify-between pl-11px pb-8px pt-7px pr-12px bg-#f8f8f8 rounded-5px"}>
                            <span className={"flex items-center"}>
                                <Image src={"/images/common/MyOrder.png"} alt={"order"} width={12.5} height={12.5}></Image>
                                <span className={"ml-9.25px"}>我的订单</span>
                            </span>
                            <Image src={"/images/common/ArrowRight.png"} alt={"arrow"} width={3.5} height={7}></Image>
                        </NavigationLink>
                    </div>
                    <div className={"mt-7px w-full"}>
                        <NavigationLink href={"/community/personal-homepage/dynamic"} className={"flex w-full items-center justify-between pl-11px pb-8px pt-7px pr-12px rounded-5px"}>
                            <span className={"flex items-center"}>
                                <Image src={"/images/common/CenterMajorWork.png"} alt={"centerMajorWord"} width={15} height={15}></Image>
                                <span className={"ml-9.25px"}>中心主页</span>
                            </span>
                            <Image src={"/images/common/ArrowRight.png"} alt={"arrow"} width={3.5} height={7}></Image>
                        </NavigationLink>
                    </div>
                    <div className={"mt-7px w-full"}>
                        <NavigationLink href={"/community/help"} className={"flex w-full items-center justify-between pl-11px pb-8px pt-7px pr-12px rounded-5px"}>
                            <span className={"flex items-center"}>
                                <Image src={"/images/common/HelpCenter.png"} alt={"helpCenter"} width={17.5} height={17.5}></Image>
                                <span className={"ml-9.25px"}>帮助中心</span>
                            </span>
                            <Image src={"/images/common/ArrowRight.png"} alt={"arrow"} width={3.5} height={7}></Image>
                        </NavigationLink>
                    </div>
                    <div className={"border-t w-179px border-#d2d2d2 ml-9px"}></div>
                    <div className={"mt-7px w-full"}>
                        <button className={"flex w-full items-center justify-between pl-11px pb-8px pt-7px pr-12px rounded-5px"} onClick={() => exit()}>
                            <span className={"flex items-center"}>
                                <Image src={"/images/common/ExitLogin.png"} alt={"exitLogin"} width={16.75} height={17.5}></Image>
                                <span className={"ml-9.25px"}>退出登录</span>
                            </span>
                            <Image src={"/images/common/ArrowRight.png"} alt={"arrow"} width={3.5} height={7}></Image>
                        </button>
                    </div>
                </div>
            }
        </div>
    )
}

export default TopStatusBar
