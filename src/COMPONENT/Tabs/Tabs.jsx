import React from 'react'

const Tabs = () => {
const [active, setActive]=useState();

function activate(){
    setActive(e.value.target)
}

  return ( <>
    <div className='text-center font-extrabold ' >Tabs</div>
    <div  className='flex flex-row'>
        <button className='bg-cyan-400 p-2 border' >TAB 1</button>
        <button className='bg-cyan-400 p-2 border' >TAB 2</button>
        <button className='bg-cyan-400 p-2 border' >TAB 3</button>

    </div>
  </>
  )
}

export default Tabs