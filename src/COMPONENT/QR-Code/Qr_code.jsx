import React, { useState } from 'react'
import QRcode from 'react-qr-code'

const Qr_code = () => {

    const [input,setInput]=useState("");
    const[qrCode,setQrCode]=useState("")

     
  return (
    <div className='flex flex-col justify-center m-10 bg-cyan-100'>

    <div  className='flex flex-row p-5 m-2'>
    <input
    className='border border-black text-center p-1 m-2'
    onChange={(e)=>{setInput(e.target.value)}
    }
     type="text"
     name='qr-code' 
     placeholder='qr code generation' />
   
    <button 
     className={`px-4 py-2 rounded ${
      input.trim()
        ? "bg-green-500 hover:bg-green-600 text-white"
        : "bg-gray-300 cursor-not-allowed"
    }`}
    disabled={!input.trim()}
    onClick={()=> setQrCode(input)}
    >Generate </button>
    </div>

    <QRcode
    id='qrcodevalue' 
    value={qrCode}
    size={400}
    bgcolor='#fff'
    ></QRcode>
    </div>
  )
}

export default Qr_code