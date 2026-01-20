
import React, { useState } from 'react'

const App = () => {
 
  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask=[...task]
    copyTask.push({title,details})
    setTask(copyTask)
   
    console.log(copyTask);
    setDetails('')
    setTitle('')
  }
   const  [title, setTitle] = useState('')
   const [details, setDetails] = useState('')
   const [task, setTask] = useState([])
   const deletenote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    console.log("Note deleted")
    setTask(copyTask)
   }
  return (
    <div  class='page1'className='h-screen bg-black  text-amber-50'>
      <h1 className='text-center font-bold text-5xl'>Notes</h1>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex px-5 py-10 justify-between items-start m-5'>
        <div className='flex-col gap-4 iteams-start flex lg:w-1/2'>
        
          <input className='px-5  py-2  w-full  border-2 rounded p-10' type="text"
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
           />
          <textarea className='px-5 py-2 w-full h-40 border-2 rounded'
          placeholder='Enter Details' name=''
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}></textarea>
          
          <button  className='px-5 py-2 w-full border-2 rounded bg-amber-50 text-black active:bg-gray-900'
           
           >Add Notes</button>
        </div>
        <img  className='h-70 'src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" />
        
      </form>
      <div class='page2' >
        <h1 className='p-10 bg-black text-amber-50 font-bold text-3xl'> Your Notes</h1>
      <div   className=" flex p-10 h-screen bg-black gap-6">
        
        {task.map(function(elem,idx){
          return <div key={idx} className="h-70 w-55 bg-amber-50 rounded-2xl text-black p-4 pb-6 gap-2 flex flex-col">
            <div className='flex flex-row gap-3 '>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
            <h1 className='leading-tight font-bold text-3xl underline decoration-2 decoration-black underline-offset-4'>{elem.title}</h1>
            <p className=''>{elem.details}</p>
            <button onClick={()=>{deletenote(idx)}} className='mt-auto w-full h-6 bg-red-600 text-amber-50  rounded-md hover:bg-red-700 transition-all font-bold'>Delete</button>
          </div>
        })}
        
        </div>
        
      </div>
    </div>
  )
}

export default App