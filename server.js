const express = require('express');
const cors = require('cors'); // 1. Importar cors
const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json'); 
const middlewares = jsonServer.defaults();

// Configurar el dominio permitido por CORS
const allowedOrigin = 'https://pwa-frontend-cliente.vercel.app'; 

server.use(cors({
    origin: allowedOrigin, // 2. Permitir SOLO tu dominio de Vercel
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
}));

server.use(middlewares);
server.use(router);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`JSON Server está corriendo en el puerto ${PORT}`);
  console.log(`Endpoint de Productos: http://localhost:${PORT}/productos`);
});