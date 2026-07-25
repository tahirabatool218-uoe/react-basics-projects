import React, { useState } from 'react'

function BackgroundChanger() {
    const [color, setColor] = useState('magenta')
    return (
        <div
            className='min-h-screen duration-300  flex justify-center items-center '
            style={{ background: color }}>
            <div className='fixed bottom-10 inset-x-0  flex justify-center items-center'>
                <div className=" bg-white px-4 py-3 rounded-lg shadow-lg flex gap-3 flex-wrap">
                    <button
                        onClick={() => setColor('red')}
                        className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Red
                    </button>
                    <button
                        onClick={() => setColor('blue')}
                        className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Blue
                    </button>

                    <button
                        onClick={() => setColor('orange')}
                        className='bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Orange
                    </button>
                    <button
                        onClick={() => setColor('green')}
                        className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Green
                    </button>
                    <button
                        onClick={() => setColor('gray')}
                        className='bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Gray
                    </button>
                    <button
                        onClick={() => setColor('yellow')}
                        className='bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                       yellow
                    </button>
                    
                    <button
                        onClick={() => setColor('black')}
                        className='bg-black  text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Black
                    </button>
                    <button
                        onClick={() => setColor('white')}
                        className='bg-white-500 hover:shadow-2xs text-black border border-black px-3 py-1 rounded-lg cursor-pointer'>
                        White
                    </button>
                    <button
                        onClick={() => setColor('purple')}
                        className='bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                        Purple
                    </button>
                     <button
                        onClick={() => setColor('pink')}
                        className='bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded-lg cursor-pointer'>
                    Pink
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BackgroundChanger