import React from 'react'
import { acData } from '../data/ac'
import NavBar from '../components/NavBar'

function AcPage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          acData.map((item) => {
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

export default AcPage