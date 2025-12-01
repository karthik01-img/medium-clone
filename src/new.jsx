// import React from 'react'
// function New(){
// return(
//     <div>
// this is profile
//     </div>
// )
// }

// export default New
// import React from 'react'
// import { useState,useEffect } from 'react'
// import {BrowserRouter,Route,Routes} from "react-router-dom"
// import {toast,ToastContainer} from "react-toastify"

// function App(){
//     var [Cart,setcart]= useState([])
//     var [data,setdata] = useState([])
//     var [search,setsearch] = useState("")

// async function fetchdata(){
//     var a = await fetch("https://fakestoreapi.com/products")
//     var b = await a.json()
//     setdata(b) 
// }   
// useEffect(()=>{
//     fetchdata()
// },[]);
// function Addtocart(myitem){
//     var adding = Cart.find(item=> item.id == myitem.id)
//     if(!adding){
//         setcart([...Cart,{...myitem,quantity : 1}]) 
//         toast.success(`${myitem.title.slice(0,25)} added to cart`)
//     }
//     else{
//         toast.warn("already in cart")
        
//     }
// }
// function decreasequantity(id){
//     setcart(Cart.map((item)=>item.id == id && item.quantity ? {...item,quantity: item.quantity - 1 }: item))
// }
// function increasequantity(id){
//     setcart(Cart.map((item)=>item.id == id ? {...item,quantity:item.quantity+1}:item))
// }
// function removeitem(myitem){
//     var newcart = Cart.filter(item=> item.id !== myitem.id)
//     setcart(newcart)
//     toast.error(`${item.title.slice(0,20)} removed from cart`)
// }
//     return(
//         <div>
            
//             <ToastContainer/>
//             <input type="text" placeholder='searchhere...' value={search} onChange={(e)=>{setsearch(e.target.value)}} />
//             <div>
//             {
                
//                 data.filter((item)=>item.title.toLowerCase().includes(search.toLowerCase())).map((item)=>{
//                     return(
//                         <div key={item.id}>
//                             <h1>{item.id}</h1>
//                             <img src={item.image} alt="product images" />
//                             <h1>{item.title}</h1>
//                             <h1>${item.price}</h1>
//                             <button onClick={()=>{Addtocart(item)}}>AddToCart</button>
            
//                         </div>
//                     )
//                 })
//             }
//             </div>
//             <div>
//                 {
                    
//                     Cart.map((item)=>{
//                         return(
//                             <div key={item.id}>
//                                 <h1>{item.id}</h1>
//                                 <h1>{item.title}</h1>
//                                 <img src={item.image} alt="" />
//                                 <h1>${item.price}</h1>
//                                 <div>
//                                     <button onClick={()=>{decreasequantity(item.id)}}>-</button>
//                                     <span>{item.quantity}</span>
//                                     <button onClick={()=>{increasequantity(item.id)}}>+</button>
//                                 </div>
//                                     <button onClick={()=>{removeitem(item)}}>Removeitem</button>
//                             </div>
//                         )
//                     })
//                 }
//             </div>

//         </div>
//     )
// }

// export default App