import { useState  ,useCallback , useEffect ,useRef} from 'react'
import {BrowserRouter ,Routes , Route ,Links} from "react-router-dom";
import "tailwindcss";
import './App.css'


function App() {
  const[length, setLength]=useState(8);
  const [numberAllowed ,setNumberAllowed]=useState(false);
  const [characterAllowed ,setCharacterAllowed]=useState(false);
  const [password , setPassword]=useState("")

  //useRef hook
  const passwordRef=useRef(null)
  
  //function for generating random password using useCallback for the purpose of caching or memoization
  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(characterAllowed) str+="!@#$%&*+=-|"


    for(let i=1;i<=length;i++){
       let char=Math.floor(Math.random()*str.length+1)
       pass+=str.charAt(char)


    }

    setPassword(pass)

} , [length , numberAllowed ,characterAllowed , setPassword])

//copying the password to the clipboard
const copyPasswordToClipBoard=useCallback(()=>{


window.navigator.clipboard.writeText(password);
const PasswordRef=passwordRef.current?.select()
alert("Password copied to clipboard..")

} ,[password])


  //calling the password generator function inside the useEffect
  useEffect(()=>{
    passwordGenerator()
  } ,[length , numberAllowed ,characterAllowed  , passwordGenerator]);

 
  return( 
   <>
   
   <div className='w-full  max-w-lg mx-auto shadow-md rounded-lg px-15 py-8 my-20 text-gray-500 bg-gray-900'>
    <h1 className="text-pink-400 my-2 mx-auto text-shadow-lg text-center text-xl">Password Generator By Amber Hasan</h1>


   <div className='flex-shadow rounded-lg overflow-hidden mb-4 flex'>
    <input type="text" value={password} className="outline-none w-full py-2 px-3 bg-white text-gray text-red-500" placeholder="password" readOnly ref={passwordRef}></input>
    <button onClick={copyPasswordToClipBoard} className="bg-blue-500 text-white px-3 hover:bg-blue-900 outline:none">copy</button>
   </div>


   <div className="flex text-sm gap-x-2">
    <div className="flex items-center gap-x-1">
    <input type="range" min={6} max={100} value={length} className="cursor-pointer" onChange={(e)=>{setLength(e.target.value)}} />
    <label className="text-white text-sm" >Length:{length}</label>
    </div>

    <div className="flex items-center gap-x-1">
      <input  type="checkbox" defaultChecked={numberAllowed} id="numberInput" onChange={(e)=>{setNumberAllowed((prev)=>!prev)}}/>
      <label htmlFor="numberInput" className="text-sm text-white">Numbers</label>
    </div>

     <div className="flex items-center gap-x-1">
      <input  type="checkbox" defaultChecked={characterAllowed} id="characterInput" onChange={(e)=>{setCharacterAllowed((prev)=>!prev)}}/>
      <label htmlFor="characterInput" className="text-sm text-white">Characters</label>
    </div>
    </div>
    </div>


  
   
  
   </>
   
  )
    

}



export default App
