import React, { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react'
const App = () => {
  const [userdata, setUserdata] = useState([])
  const [index, setindex] = useState(1)
  console.log(index);
  const getData=async()=>{
    console.log("data aa gaya")
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`,
    {username:'ranjith',password:'ranjithishere'})
    
    setUserdata(response.data);
    console.log(response.data);

  }
  useEffect(function(){
    getData()
  },[index])
  let printUserData='No user available'
  if(userdata.length>0){
    printUserData=userdata.map(function(elem,idx){
      return <div key={idx}>     
        <a href={elem.url } target='_blank'>
        <div className='h-40 w-62 bg-black rounded-2xl'>
          <img className='h-full w-full rounded-2xl'src={elem.download_url} alt="" />
        </div>
        <h2 className='font-bold text-lg'>{elem.author}</h2>
        </a>
      </div>


    })
  }
  return (
    <div className="bg-black h-screen text-white overflow-auto ">
   <div className="py-10">
  <h1 className="text-4xl md:text-5xl font-serif font-semibold text-center tracking-wide text-white">
    Ranjith Art Gallery
  </h1>
  
</div>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
        {printUserData}
      </div>
    <div className="flex justify-center sm:justify-between md:justify-between gap-6 mt-8 px-6">
  <button className="px-8 py-2 h-12  text-lg font-bold rounded-2xl bg-yellow-500 text-black hover:bg-yellow-700 shadow-lg transition border-2 border-amber-50"
    onClick={()=>{
      if(index>0){
        setindex(index-1)
        console.log("index prev")
      }

    }}>
    Prev
  </button>
  <h1 className='px-8 py-4  border-amber-50 text-xl font-bold rounded-full'> Page {index}</h1>
  <button className="px-8 py-2  h-12  text-lg font-bold rounded-2xl bg-yellow-500 text-black hover:bg-yellow-700 shadow-lg transition border-2 border-amber-50"
  onClick={()=>{
      if(index>0){
        console.log("index....")
        setindex(index+1)
      }}}>
    Next
  </button>
</div>



    </div>
  );
};

export default App;
