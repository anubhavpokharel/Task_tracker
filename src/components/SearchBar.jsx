import React from 'react'

function SearchBar({ value, onChange }) {

  return (
    
      <input
        className='border border-gray-600 rounded-md px-4 py-2 w-full'
        placeholder='Search tasks...'
        value={value}
        onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default SearchBar
