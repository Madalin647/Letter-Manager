import React from 'react'

export default function Main(props) {

const { children } = props;

  return (
    <main className='page-body'>
      {children}
    </main>
  )
}
