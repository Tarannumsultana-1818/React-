import React from 'react'
import { womanData } from '../data/woman'
import NavBar from '../components/NavBar'

function WomanPage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          womanData.map((item) => {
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

export default WomanPage