"use client"
import Main from './Main'
import React, { useContext } from 'react'
import Link from 'next/link'
import '../styles/authPage.css'
import { useState } from 'react'
import { ThemeContext } from './ThemeContext'

export default function SignUp() {

  const {theme} = useContext(ThemeContext);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState("password");

  const Submit = (e) => {
    e.preventDefault();
    // Handle sign up logic here
    console.log('Username:', username);
    console.log('Password:', password);
  }


  return (
    <Main>
      <div className='centerer'>
      <section className='auth-card'>
        <h1 >Sign Up</h1>
        <form className='credentials' onSubmit={Submit}>
          <input type="text" placeholder='Username' className='input-field'
          onChange={(e) => setUsername(e.target.value)}
          />
          <div className='password-field'>
 <input type={showPassword} placeholder='Password' className='input-field password-input'
          onChange={(e) => setPassword(e.target.value)}
          />
          <button className='show-button' onClick={() => setShowPassword(showPassword === "password" ? "text" : "password")}><img src={theme === 'dark' ? '/eye-light.svg' : '/eye-dark.svg'}></img></button>
          </div>
         
          <button className='auth-button' type='submit'>Create Account</button>
        </form>
        <p className='change-auth'>Already have an account ? <Link href="/dashboard" onClick={()=>{
          localStorage.setItem('auth','login')
        }} className='link'> Login</Link></p>
      </section>
      </div>

    </Main>
  )
}
