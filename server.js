const jsonServer = require('json-server');
const cors = require('cors');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Configuración de CORS para permitir peticiones desde cualquier origen (necesario para el frontend)
const allowedOrigins = ['*']; // En producción, se debería restringir a la URL de tu PWA
server.use(cors({
  origin: allowedOrigins,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204
}));

server.use(middlewares);
server.use(router);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`JSON Server está corriendo en el puerto ${PORT}`);
  console.log(`Endpoint de Productos: http://localhost:${PORT}/productos`);
});