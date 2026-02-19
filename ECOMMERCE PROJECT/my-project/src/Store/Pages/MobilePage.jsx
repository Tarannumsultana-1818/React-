import React from 'react'
import { mobileData } from '../data/mobiles'
import NavBar from '../components/NavBar'


function MobilePage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          mobileData.map((item) => {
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

export default MobilePage