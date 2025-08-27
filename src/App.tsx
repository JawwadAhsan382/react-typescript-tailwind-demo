import { useState } from 'react'
function App() {
  let [count, setCount] = useState(0)

  return (
      <div className='w-full bg-cyan-400 m-4 p-8 border-2 border-double border-b-emerald-950 flex justify-evenly items-center'>
        <button className='border-solid w-8 active:bg-amber-400 focus:bg-amber-500 bg-amber-300 border border-b-fuchsia-800' onClick={()=>setCount(++count)}>+</button>
        <input type="number" readOnly value={count} name="" id="" />
        <button className='border-solid w-8 active:bg-amber-400 focus:bg-amber-500 border border-b-fuchsia-800' disabled={count==0} onClick={()=>
          setCount(--count)}>-</button>
      </div>
  )
}
export default App