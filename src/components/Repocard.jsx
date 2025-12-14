import React from 'react'

function Repocard({repo}) {

    const handleSearch = () => {
      window.open(repo.html_url, "_blank", "noopener,noreferrer")

    }
  return (
    <div className='border border-black rounded-lg flex gap-6 px-4 py-1 justify-between'>
        <h4 className='text-xl font-semibold line-clamp-2'>{repo.name}</h4>
        
        <button className='border rounded-lg text-lg px-2 py-1 bg-indigo-300 hover:bg-indigo-400 transition-all duration-300 shrink-0 whitespace-nowrap' onClick={handleSearch}>Github Link</button>
    </div>
  )
}

export default Repocard