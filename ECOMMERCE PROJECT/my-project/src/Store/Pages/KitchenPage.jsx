import React from 'react'
import NavBar from '../components/NavBar'
import { kitchenData } from '../data/kitchen'

function KitchenPage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          kitchenData.map((item) => {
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

export default KitchenPage