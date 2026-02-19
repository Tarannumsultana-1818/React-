import React from 'react'
import { speakerData } from '../data/speaker'
import NavBar from '../components/NavBar'

function SpeakersPage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          speakerData.map((item) => {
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

export default SpeakersPage