import React from 'react'
import { navbar } from '../../constants'

const Header = () => {
  return (
    <div className='py-0 px-3 border rounded-2xl flex sticky top-5 shadow-md space-x-4'>
      {navbar.map((item) => (
        <div key={item.name} className='py-2 px-3'>
        <a href={item.path}>
          {item.name}
        </a>
        </div>
      ))}
    </div>
  )
}

export default Header
