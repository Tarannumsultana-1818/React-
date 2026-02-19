import React from 'react'
import { watchData } from '../data/watch'

function Watch() {
   const firstFiveImages = watchData.slice(0,5)
  return (
    
    <>
        <div className="proTitle">
        <h2>watch</h2>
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

export default Watch