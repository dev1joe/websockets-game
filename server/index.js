import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { v4 as uuidv4 } from 'uuid';
import * as url from 'url';

// variables
const port = process.env.PORT || 8000;
const httpServer = createServer();
const wsServer = new WebSocketServer({ server: httpServer });

const connections = {};
const clients = {};


// handlers
function handleMessage(bytes, clientId) {
    const message = JSON.parse(bytes.toString());

    const client = clients[clientId];
    client.state = message;

    console.log(`Received message from ${client.username}, state updated!`);
}

function broadcast() {
    const message = JSON.stringify(clients);

    Object.values(connections).forEach( (connection) => {
        connection.send(message);
    });
}

function handleClose(clientId) {
    console.log(`Client ${clientId} disconnected`);

    delete connections[clientId];
    delete clients[clientId];

    broadcast();
}

function generateRandomUsername() {
    const adjectives = ['Quick', 'Lazy', 'Happy', 'Sad', 'Angry'];
    const nouns = ['Fox', 'Dog', 'Cat', 'Mouse', 'Bird'];
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    return `${randomAdjective}${randomNoun}${Math.floor(Math.random() * 1000)}`;
}

// websocket server setup
wsServer.on('connection', (connection, request) => {
    // handle new client connection
    const clientId = uuidv4();
    const username = url.parse(request.url, true).query.username || generateRandomUsername();
    
    connections[clientId] = connection;
    clients[clientId] = {
        username: username,
        state: { x: 0, y: 0 },
    }

    broadcast();

    console.log(`New client "${username}" connected with id: ${clientId}`);

    // handle incoming messages
    connection.on('message', (message) => {
        handleMessage(message, clientId);

        broadcast();
    });

    // handle client disconnection
    connection.on('close', () => {
        handleClose(clientId);
    });
});

httpServer.listen(port, () => {
    console.log(`WebSocket server is running on port ${port}`);
});