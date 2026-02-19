import React from 'react'
import { menData } from '../data/men'

function Men() {
const firstFiveImages = menData.slice(0,5)
    return (
    
    <>
        <div className="proTitle">
        <h2>MEN</h2>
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

export default Men