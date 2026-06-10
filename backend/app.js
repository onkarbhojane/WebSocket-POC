import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const PORT = 5000;

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.get("/", (req, res) => {
  res.send("Socket server running...");
});

const connList=[];

io.on("connection", (socket) => {

  console.log(
    `New client connected: ${socket.id}`
  );

  connList.push(socket.id);
  console.log(connList);


  socket.on("message", (data) => {

    if (!data) return;

    console.log(
      `Message received: ${data}`
    );

    // for(let i=0;i<connList.length;i++){
    //   if(connList[i]!==socket.id){
    //     io.to(connList[i]).emit("message", data);
    //   }
    // }

    socket.emit("message", data); // Send back to sender


    console.log(
      `Message broadcasted: ${data}`
    );

  });

  socket.on("disconnect", (reason) => {

    console.log(
      `Client disconnected: ${socket.id}`
    );

    console.log(
      `Reason: ${reason}`
    );

  });

});

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});