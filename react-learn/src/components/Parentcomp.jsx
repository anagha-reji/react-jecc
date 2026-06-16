import React from 'react'
import Childcomp from './Childcomp'

const Parentcomp = () => {
  return (
    <>
    <h1>College Details</h1>
    <Childcomp name = "Anagha" dept = "CSE" age = "19" place = "Guruvayoor" phone = "1234567890"></Childcomp>
    </>
  )
}

export default Parentcomp