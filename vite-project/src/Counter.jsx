import { useState } from 'react'
const Counter=()=>{
    let[value,setValue]=useState(0)

    let Inc=()=>{
        if (value<10){
 setValue(value+1)
        }
       
    }
    let  Dec=()=>{
   
        if (value>0) {
                 setValue(value-1)
        }
    }
    return(
        <div>
        <button onClick={Dec} className='dec'>-</button>
        <button className='disp'>{value}</button>
       <button onClick={Inc} className='inc'>+</button>
        </div>
        
    )
}
export default Counter