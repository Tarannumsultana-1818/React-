import React from 'react'
import Header from '../component/Header'
import Cards from '../component/Cards'
import Footer from '../component/Footer'
import Routerapp from '../Routerdom/Routerapp'

function Mainlayout() {
  return (
    <div>
        <Header />
        <br/>
    <Routerapp/>
      <Cards/>
      <br/>

      <Footer/>
      <br/>

      

    </div>
  )
}

export default Mainlayout