import React from 'react'

const SamForm = () => {
  return (
    <>
    <h1>Form Task</h1>
    <form>
        <label htmlFor='Username'>Username:</label>
        <input type="text" id="Username" name="Username"/>
        <br />
        <label htmlFor='email'>Email:</label>
        <input type="email" id="email" name="email"/>
        <br />
        <label htmlFor='password'>Password:</label>
        <input type="password" id="password" name="password"/>
        <br />
        <label htmlFor='confirmPassword'>Confirm Password:</label>
        <input type="password" id="confirmPassword" name="confirmPassword"/>
        <br />
        <button type='submit'>Submit</button>
    </form>
    </>
  )
}

export default SamForm