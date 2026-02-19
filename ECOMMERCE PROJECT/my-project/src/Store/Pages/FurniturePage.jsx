import React from 'react'
import { furnitureData } from '../data/furniture'
import NavBar from '../components/NavBar'

function FurniturePage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          furnitureData.map((item) => {
            return (
              <div>

                <div className='pageImg' key={item.id}>
                  <img src={item.image} alt={item.model} />

                </div>
                <div className='proModel'>
                  {item.company} , {item.model}
                </div>
                <div className='proDesc'>
                  {item.description}
                </div>
              </div>


            )
          })
        }


      </div>

    </>
  )
}

export default FurniturePage