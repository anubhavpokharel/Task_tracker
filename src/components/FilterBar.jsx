import React from 'react'

function FilterBar({ filter, setFilter, sort, setSort} ) {
  return (
      <div className='flex gap-4'>
        {["All", "Pending", "Done"].map((f) => (
          <button
            key={f}
            className={filter ===f ? "font-bold" : "" }
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}

        <select onChange={(e) => setSort(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
        </select>

      </div>
  )
}

export default FilterBar
