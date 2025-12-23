import { useEffect, useRef, useState } from "react";
import "./index.css";


export default function App() {

  const socket = useRef<WebSocket | null>(null)
  const roomidref = useRef<HTMLInputElement | null >(null)
  const usernameref = useRef<HTMLInputElement| null >(null)
  const chatref = useRef<HTMLInputElement | null>(null)

  
      type msg_type = {
        text:string , 
        room:string , 
        sender:string 
      }
 

      const [message, setmessage]  = useState<msg_type[]>([])


  function Join(){
    
    let roomid = roomidref.current?.value;
    let username = usernameref.current?.value;

    socket.current?.send(JSON.stringify({
      type:"join",
      room:roomid, 
      username: username 
    }))
        if (!roomidref.current){return}
      roomidref.current.value = "";

        if (!usernameref.current){return}
      usernameref.current.value = "";

  }

  function Send(){

      let msg = chatref.current?.value ?? "";

      socket.current?.send(JSON.stringify({
        type:"chat",
        text:msg,

      }))
      if (!chatref.current){return}
      chatref.current.value = "";
      

  
  }

  useEffect (()=>{

    socket.current  = new WebSocket("ws://localhost:3030")

    socket.current.onopen=()=>{"An clietn connected successfuly"}

    socket.current.onmessage=(msg_obj)=>{



      try {
          let msge = JSON.parse(msg_obj.data)

         setmessage(prev => [...prev, msge]);    

      } catch(err) {console.log(`Bad message format or empty message sent`)}
  

    }


  },[])

//   useEffect(() => {
//   const box = ;
//   if (box) box.scrollTop = box.scrollHeight;
// }, [message]);










  return (
    <div>
      <div className="absolute right-30 top-5 w-65 h-35 rounded-2xl  bg-amber-50 flex flex-col shadow-2xl ">

        <div className="flex justify-between items-center text-lg text-gray-500 font-black p-5  ">
          <input type="text" placeholder="Room id" ref={roomidref} className=" outline-none " />
        </div>

        <div className="flex justify-between items-center text-lg text-gray-500 font-black p-5  ">
          <input
            type="text"
            ref={usernameref}
            placeholder="Username"
            className=" outline-none "
          />
        </div>

      </div>

      <div className="absolute shadow-2xl right-48 w-28 h-7 flex justify-center top-45 text-xl text-gray-500 font-black  bg-amber-50 rounded-md">
        
        <button className="cursor-pointer" onClick={Join}>
          Join
        </button>

      </div>

      <div className="h-screen w-screen bg-gray-500 flex justify-center items-center">

        <div className="bg-black rounded-2xl border shadow-2xl w-150 h-175 flex flex-col ">

          <div  className="bg-white h-[90vh] overflow-y-auto rounded-t-2xl text-2xl text-black font-bold mb-2 p-6">

          {message.map((m, i) => (
              <p key={i}>
                <strong>{m.sender}: </strong>
                {m.text}
              </p>
            ))}

           
          </div>

          <div className="flex text-2xl text-white font-black justify-center  p-4 ">
            <input
              type="text"
              placeholder="Type a message"
              className="flex-1  outline-none"
              ref={chatref}
              
            />
            <button
              className=" cursor-pointer text-gray-400"
              onClick={Send}
            >
              Send
            </button>
          </div>


        </div>
      </div>
    </div>
  );
}
