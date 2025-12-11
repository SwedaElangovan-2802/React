import React, {useState} from 'react'

const Greetings = () => {

    const [count, setCount] = useState(1);

    const handleAddClick = () => {
        setCount(count + 1);
    }
    const handleSubClick = () => {
        setCount(count - 1);
        if(count<=0){
            setCount(0);
            alert("Counter cannot go below zero");
            return;
        }
    }
    const handleResetClick = () => {
        setCount(0);
    }   

  return (
    <div className ='h-screen flex justify-center items-center'>  

    <div className ='flex flex-col justify-center items-center gap-4'>
        <h2 className ='font-bold text-2xl'>Counter: {count}</h2>
    </div>


    <div className=' flex gap-4'>
    <button onClick={handleAddClick} className='ml-12 text-white bg-green-500 border-2 rounded-2xl cursor-pointer
    px-8' >+ </button>
    <button onClick={handleSubClick} className='ml-12 text-white bg-green-500 border-2 rounded-2xl cursor-pointer
    px-8' >- </button>
    </div>
    <button onClick={handleResetClick} className='ml-12 text-white bg-green-500 border-2 rounded-2xl cursor-pointer
    px-8' >Reset</button>
    </div>
  )
}

export default Greetings
