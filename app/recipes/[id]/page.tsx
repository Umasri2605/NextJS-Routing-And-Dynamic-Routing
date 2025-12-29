import React from 'react'
import RecipeDetails from './RecipeDetails';

async function page({params}) {
    const {id}=await params;
    const res=await fetch(`https://dummyjson.com/recipes/${id}`)
    const data=await res.json();
  return (
    <div>
      <RecipeDetails recipe={data}></RecipeDetails>
    </div>
  )
}

export default page
