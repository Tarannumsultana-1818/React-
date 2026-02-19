import React from 'react'
import { furnitureData} from '../data/furniture'

function Furniture() {
         const firstFiveImages = furnitureData.slice(0,5)

         return (
    
    <>
        <div className="proTitle">
        <h2>Furniture</h2>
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

export default Furniture