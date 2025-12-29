import React from 'react'
import Recipes from './Recipes';

async function page() {
 const res=await fetch("https://dummyjson.com/recipes")
 const  data=await res.json();
//  console.log(data);
  return (
    <div>
        <Recipes recipes={data.recipes}></Recipes>
    </div>
  )
}

export default page
