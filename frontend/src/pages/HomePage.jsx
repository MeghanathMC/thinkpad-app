import React from 'react'
import toast from 'react-hot-toast'

const HomePage = () => {
  return (
    <div>
        <button onClick={()=>{
            toast.success("welcome to home page")
        }} className="text-red-300 bg-black border-2 p-2 m-3">click me</button>
        HomePage
        
        </div>
  )
}

export default HomePage