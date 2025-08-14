"use client"
import { useState } from 'react';
import { Range, getTrackBackground } from 'react-range';

const PriceRangeSlider = () => {
    const [values, setValues] = useState([20, 80]); // 初始价格范围
    const min = 0; // 最小价格
    const max = 100; // 最大价格

    const handleValuesChange = (newValues:any) => {
        setValues(newValues);
    };

    return (
        <div className="w-full">
            <div className="text-center">
                <p>价格范围: ${values[0]} - ${values[1]}</p>
            </div>
            <Range
                step={1}
                min={min}
                max={max}
                values={values}
                onChange={handleValuesChange}
                renderTrack={({ props, children }) => (
                    <div
                        onMouseDown={props.onMouseDown}
                        onTouchStart={props.onTouchStart}
                        style={{
                            ...props.style,
                            height: '6px',
                            width: '100%',
                            backgroundColor: '#ccc',
                        }}
                    >
                        <div
                            ref={props.ref}
                            style={{
                                height: '10px',
                                width: '100%',
                                borderRadius: '4px',
                                background: getTrackBackground({
                                    values,
                                    colors: ['#ccc', '#FF5C38', '#ccc'],
                                    min,
                                    max,
                                }),
                                alignSelf: 'center',
                            }}
                        >
                            {children}
                        </div>
                    </div>
                )}
                renderThumb={({ props }) => (
                    <div
                        {...props}
                        style={{
                            ...props.style,
                            height: '24px',
                            width: '24px',
                            borderRadius: '50%',
                            backgroundColor: '#fff',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            boxShadow: '0px 2px 6px #AAA',
                        }}
                    >
                        <div
                            style={{
                                height: '8px',
                                width: '8px',
                                borderRadius: '50%',
                                backgroundColor: '#fff',
                            }}
                        />
                    </div>
                )}
            />
        </div>
    );
};

export default PriceRangeSlider;
