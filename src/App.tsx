import { useState } from 'react'
// console.log(1)
function App() {
  let [count, setCount] = useState(0)
  // let num:number=6
  // console.log(num)
  return (
      <div className='w-full bg-cyan-400 m-4 p-8 border-2 border-double border-emerald-950 flex justify-evenly items-center'>
        <button className='border-solid w-8 active:bg-amber-400 focus:bg-amber-500 bg-amber-300 border border-fuchsia-800' onClick={()=>setCount(++count)}>+</button>
        <input className='border-2 border-blue-600' type="number" readOnly value={count} name="" id="" />
        <button className='border-solid w-8 active:bg-amber-400 focus:bg-amber-500 border border-fuchsia-800' disabled={count==0} onClick={()=>
          setCount(--count)}>-</button>
      </div>
  )
}
export default App