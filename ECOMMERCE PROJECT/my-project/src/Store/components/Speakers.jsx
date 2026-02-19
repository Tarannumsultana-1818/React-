import React from 'react'
import { speakerData} from '../data/speaker'

function Speakers() {
 const firstFiveImages = speakerData.slice(0,5)
 return (
    
    <>
        <div className="proTitle">
        <h2>Speakers</h2>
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

export default Speakers