import { WebSocketServer , WebSocket} from "ws";

let rooms : Record<string,WebSocket[]>={}
const wss = new WebSocketServer ({port:3030})

wss.on("connection", socket =>{
    
    let currentroom : string | null | undefined = null ; 
    let username : string | null  = null; 

    socket.on ("message",data=>{

        let msg = JSON.parse(data.toString())

        if(msg.type=== "join")
        {
            currentroom = msg.room ;

            if(!currentroom) {return}

            if(!rooms[currentroom]) {rooms[currentroom]=[]}
            
            rooms[currentroom]?.push(socket)

            username = msg.username;
            console.log("Joined successfully")
        }

        if(msg.type === "chat"){

            if(!currentroom){return}

            rooms[currentroom]?.forEach((c)=>{
                if(c.readyState == WebSocket.OPEN)
                {
                    c.send(JSON.stringify({
                        text:msg.text,
                        room:currentroom,
                        sender : username 
                    }))
                }
            })
        }

    })

    socket.on("close",()=>{console.log("An client disconnected")})
})