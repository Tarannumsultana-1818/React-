import React from 'react'
import { acData } from '../data/ac'
function Ac() {
    const firstFiveImages = acData.slice(0,5)
  return (
    
    <>
        <div className="proTitle">
        <h2>Ac</h2>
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

export default Ac;
