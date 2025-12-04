import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [products,setProducts]=useState([]);
  const [page,setpage]=useState(1);
   
  const selectpagehandler=(selectedPage)=>{
    if(selectedPage>=1 && selectedPage<=products.length/10 && selectedPage!==page){
    setpage(selectedPage)
    }
  }

  

   const fetchProducts=async()=>{
    const res=await fetch('https://dummyjson.com/products?limit=100')
    const data=await res.json()
 
    if(data && data.products){
    setProducts(data.products)
    }
   }

   useEffect(()=>{
    fetchProducts()
   },[])

  return (
    <>
     {
      products.length>0 && <div className='m-3 grid grid-cols-3  gap-3'>
        {products.slice(page*10-10,page*10).map((prod)=>{
          return (
          <span key={prod.id} className='p-3 bg-gray-100 rounded text-center cursor-pointer'>
            <img src={prod.thumbnail} alt={prod.title} className='w-full h-85 mb-2 object-cover rounded-lg bg-gray-200' />
            <span>{prod.title}</span>
            </span> 
         
        )
          
         
        })}
      </div>
     }
     {
      products.length>0 && <div className='flex justify-center gap-2 p-3  '>
         <span className={`${page>1 ? "":"hidden "} text-blue-500 cursor-pointer`} 
          onClick={()=>selectpagehandler(page-1)}>prev</span>
         {    
          [...Array(products.length/10)].map((_,i)=>{
            return <span onClick={()=>selectpagehandler(i+1)} key={i} className={`${page===i+1 ? "bg-blue-100":""}  cursor-pointer  `}>{i+1}</span>
          })
         }
         <span className={`${page<products.length/10 ? "":"hidden "} text-blue-500 cursor-pointer`} 
         onClick={()=>selectpagehandler(page+1)}>next</span>
      </div>
     }
    </>
  )
}

export default App
//return in single line or () in map
//onsubmit-handle
//onclick-handle()