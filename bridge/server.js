import net from 'net';

const PORT = 5000;
const HOST = '127.0.0.1';

const server = net.createServer((socket) => {
  console.log('Game Bridge connected');

  socket.on('data', (data) => {
    const request = JSON.parse(data.toString());
    console.log('Received request:', request);

    // This is where we will eventually call the SKSE plugin
    const response = {
      status: 'success',
      data: {
        message: "Bridge received request",
        simulated_data: {
          position: { x: 100, y: 200, z: 50 },
          quest_id: "q_dragon_born_01",
          inventory: ["Iron Sword", "Health Potion"]
        }
      }
    };

    socket.write(JSON.stringify(response));
  });

  socket.on('end', () => console.log('Game Bridge disconnected'));
  socket.on('error', (err) => console.error('Bridge socket error:', err));
});

server.listen(PORT, HOST, () => {
  console.log(`Game Bridge listening on ${HOST}:${PORT}`);
});
