"use client";
import React from 'react'
import ThemeToggle from './ThemeButton';
import Link from 'next/link';
import {Lobster}  from "next/font/google";

  const lobster = Lobster({ subsets: ["latin"], weight: "400" });

export default function NavBar(props) {

  const { children } = props;

  return (<>
    <nav className='nav-bar'>
      <Link href='/' className={'logo ' + lobster.className}>Letter Manager</Link>
      <div className='nav-spacer'></div>
    <Link href='/dashboard' className='button' 
    onClick={()=>{localStorage.setItem('auth','signup')}}>Sign Up</Link>
     <Link href='/dashboard' className='button'
     onClick={()=>{localStorage.setItem('auth','login')}}>Log In</Link>
      <ThemeToggle />
    </nav>
    {children}
    </>
  )
}
