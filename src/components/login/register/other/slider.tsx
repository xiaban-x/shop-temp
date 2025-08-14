"use client"
import React, {useState} from 'react';
import {Range, getTrackBackground} from 'react-range';

const PriceRangeSlider: React.FC<any> = ({onNextMod}) => {
    const [values, setValues] = useState([9]); // 初始范围
    const min = 0; // 最小
    const max = 100; // 最大

    //滑块问题
    const handleValuesChange = (newValues: any) => {
        // console.log(newValues)
        setValues(newValues < 9 ? [9] : (newValues > 84 ? [84] : newValues));
        if (newValues == 90) {
            // console.log("83")
            overSlider()
        }
    };

    //滑块到达终点
    const overSlider = () => {
        // 显示验证完成
        onNextMod();
    };
    return (<>
            <div className="w-full">
                {/* 滑块组件 */}
                <Range
                    step={1}
                    min={min}
                    max={max}
                    values={values}
                    onChange={handleValuesChange}
                    onFinalChange={() => {
                        let zero = 0, duration = 300, start = values[0];
                        requestAnimationFrame(firstFrame);

                        function firstFrame(timeStamp: number) {
                            // console.log(timeStamp)
                            zero = timeStamp;
                            animate(timeStamp);
                        }

                        function easeInOut(t: number) {
                            return t > 0.5 ? 4 * Math.pow((t - 1), 3) + 1 : 4 * Math.pow(t, 3);
                        }

                        function animate(timeStamp: number) {
                            const value = start - easeInOut((timeStamp - zero) / duration) * 100;
                            if (value > 9) {
                                setValues([value]);
                                requestAnimationFrame((t) => animate(t));
                            } else setValues([9]);
                        }
                    }}
                    // 轨道的样式
                    renderTrack={({props, children}) => (
                        <div
                            // onMouseDown={props.onMouseDown}
                            // onTouchStart={props.onTouchStart}
                            // 滑动前样式
                            style={{
                                ...props.style,
                                height: '60px',
                                width: '100%',
                                borderRadius: '10px',
                                backgroundColor: '#ccc',
                            }}
                        >
                            {/* 滑动后样式 */}
                            <div
                                ref={props.ref}
                                style={{
                                    height: '60px',
                                    width: '100%',
                                    borderRadius: '10px',
                                    background: getTrackBackground({
                                        values,
                                        colors: ['#FF5C38', '#ccc'],
                                        min,
                                        max,
                                    }),
                                    alignSelf: 'center',
                                }}
                            >
                                {children}
                            </div>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    color: '#000', // 设置文本颜色
                                    fontSize: '14px', // 设置文本字体大小
                                }}
                            >
                                向右滑动验证
                            </div>
                        </div>
                    )}
                    // 滑块的样式
                    renderThumb={({props}) => (
                        <div
                            {...props}
                            style={{
                                ...props.style,
                                height: '60px',
                                width: '60px',
                                borderRadius: '10px',
                                backgroundColor: '#000',
                                display: 'flex',
                            }}
                        >
                            <svg className='ml-10px mt-20px' xmlns="http://www.w3.org/2000/svg" width="42"
                                 height="16"
                                 viewBox="0 0 42 16" fill="none">
                                <path
                                    d="M41.2071 8.70711C41.5976 8.31658 41.5976 7.68342 41.2071 7.29289L34.8431 0.928932C34.4526 0.538408 33.8195 0.538408 33.4289 0.928932C33.0384 1.31946 33.0384 1.95262 33.4289 2.34315L39.0858 8L33.4289 13.6569C33.0384 14.0474 33.0384 14.6805 33.4289 15.0711C33.8195 15.4616 34.4526 15.4616 34.8431 15.0711L41.2071 8.70711ZM0.5 9H40.5V7H0.5V9Z"
                                    fill="#AAAAAA"/>
                            </svg>
                        </div>
                    )}
                />
            </div>
        </>
    );
};

export default PriceRangeSlider;