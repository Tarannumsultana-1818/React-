import React from 'react'
import { fridgeData } from '../data/fridge'

function Fridge() {
       const firstFiveImages = fridgeData.slice(0,5)
  return (
    
    <>
        <div className="proTitle">
        <h2>Fridge</h2>
    </div>
    <div className="proSection">
        {
           firstFiveImages.map((item)=>(
            <div className='imgBox' key={item.id}>
               <img src={item.image} alt={item.model} className='proImg' />

            </div>
           )) 
        }
    </div>
    </>
  )
}


export default Fridge