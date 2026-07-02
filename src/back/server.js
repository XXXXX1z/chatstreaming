const websocket = require("ws");
const wss = new websocket.Server({ port: 8080 });

// function to establish the connection of the websocket
wss.on("connection", (ws) => {
  console.log("new client connected");

  ws.send(
    JSON.stringify({
      type: "system",
      message: "Welcome to the chat",
      createdAt: new Date().toISOString(),
    }),
  );

  ws.on("message", (data) => {
    const ParseData = JSON.parse(data.toString());

    // if a !json string is passed on the terminal it will call an error and close the server
    const chatmessage = {
      type: "chatmessage",
      username: ParseData.username,
      message: ParseData.message,
      createdAt: new Date().toISOString(),
    };

    console.log(chatmessage);

    wss.clients.forEach((client) => {
      // if the client state is equal to the wensocket that is open the client can send messages
      if (client.readyState === websocket.OPEN) {
        client.send(`Message: ${data}`);
      }
    });
  });

  ws.on("close", () => {
    console.log("client Disconnected");
  });
});
