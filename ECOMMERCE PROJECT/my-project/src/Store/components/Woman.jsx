import React from 'react'
import { womanData } from '../data/woman'

function Woman() {
    const firstFiveImages = womanData.slice(0,5)
   return (
     
     <>
         <div className="proTitle">
         <h2>Woman</h2>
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

export default Woman