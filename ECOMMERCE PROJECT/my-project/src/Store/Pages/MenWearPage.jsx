import React from 'react'
import { menData } from '../data/men'
import NavBar from '../components/NavBar'

function MenWear() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {menData.map((item) => (
          <div key={item.id}>
            <div className='pageImg'>
              <img src={item.image} alt={item.model} />
            </div>

            <div className='proModel'>
              {item.company}, {item.model}
            </div>

            <div className='proDesc'>
              {item.description}
            </div>
            
          </div>
        ))}
      </div>
    </>
  )
}

export default MenWear
