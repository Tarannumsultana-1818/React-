import React from 'react'
import { computerData } from '../data/computers'
import NavBar from '../components/NavBar'

function ComputerPage() {
  return (
    <>
      <NavBar />
      <div className='pageSection'>
        {
          computerData.map((item) => {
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

export default ComputerPage
