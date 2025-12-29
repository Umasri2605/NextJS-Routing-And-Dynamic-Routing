import React from "react"; 
import Products from "./Products";
async function page() {
   const res= await fetch('https://fakestoreapi.com/products')
   const data = await res.json()
   // console.log(data);
  return (
    <div>
        <Products products={data}></Products>
    </div>
  )
}

export default page
