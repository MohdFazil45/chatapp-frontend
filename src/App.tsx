import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState<string[]>([])
  const wsRef = useRef<WebSocket | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const ws = new WebSocket("http://localhost:8080")
    ws.onmessage = (e) => {
      setMessage(m => [...m, e.data])
    }
    wsRef.current = ws

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type:"join",
        payload: {
          roomId: "red"
        }
      }))
    }

    return () => {
      ws.close()
    }
  }, [])
  

  return (
    <>
      <div className='h-screen bg-black flex items-center justify-end p-4 flex-col'>
        <div className='w-full h-full p-3'>
          {message.map(message  => <div className='m-6'> 
          <span className='bg-white text-black rounded p-2 '>            
            {message} 
          </span>
        </div>)}
        </div>
      <div className='w-1/2 bg-white flex rounded-2xl'>
        <input ref={inputRef} id="message" className="flex-1 p-3 outline-0 text-gray-700" placeholder='Send Messages...'></input>
        <button  className='bg-purple-600 text-white p-3 rounded-r-2xl hover:bg-purple-400 hover:text-black' onClick={() => {
          const message = inputRef.current?.value
          wsRef.current?.send(JSON.stringify({
            type: "chat",
            payload: {
              message: message
            }
          }))
         if (inputRef.current?.value) {
            inputRef.current.value = ''
         }
        }}>
          Send message
        </button>
      </div>
    </div>
    </>
  )
}

export default App
