# relay-chat
A real-time chat web application built with MERN (mongoDB, Express, React, Node.js) stack. It is designed to demonstrate modern full-stack industry standard patterns and features such as websockets implementation, and scalible frontend components.
This project focuses on showcasisng skills and understanding structure and standard practices rather than using practice or mock implementations.

Relay is and active work in progress and will be displayed as a portfolio project in its earliest usable stage and updates as its lifecycle continues.

# Overview
Relay allows users to participate in one-to-one or many-to-many conversations with real-time message. Messages will be persisted with MongoDB, emitted with websockets (socket.io) and rendered with React
Users will be authenticated and have their own profile as well as being able to customize aspects of their profile including their dispalay name and profile picture
It practices on having the server act as the source of chat state with the client only focusing on presentation and rendering.

# Tech Stack

## Frontend:
- React
- Typescript
- Vite
- CSS
- socket.io-client

## Backend:
- Node.js
- Express.js
- Typescript
- MongoDB
- Mongoose
- socket.io
- JWT

# Current Status:
Relay is in its early stages of development. It has a simple ui and connections with websockets that allows it to connect 2 or more clients in only 1 chat. Each message is styles based on who sent the message and other placeholder ui exists.
The main branch of this repository will reflect the presentable progress of this application

$ Features to add
## Upcoming features include:
- Setup mongoDB connection and chat persistence
- Fetch and receive messages on render and allow users messages to be saved when leaving the page
- Implementation of sidebar. Allwoing users to create, select, and delete chats via the sidebar.
- Authentication via JWT. Stop 'anyone can emit to all' functions and have permissions in group chats
- 'Pretty' UI: Typing indicators, online status, read receipts, optimistic UI, event interupt fixes
- Deployment Polishing: Rate limiting, input validation, error handling, restart behaviour
