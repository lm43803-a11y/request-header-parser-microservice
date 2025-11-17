const express = require("express");
const cors = require("cors");
const app = express();

// Habilitar CORS para los tests de freeCodeCamp
app.use(cors());

// Servir archivos estáticos (por si querés un index.html)
app.use(express.static("public"));

// Ruta raíz opcional
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Ruta principal del proyecto: /api/whoami
app.get("/api/whoami", (req, res) => {
  // IP: usamos x-forwarded-for primero (proxy) y si no, req.ip
  const ipaddress =
    (req.headers["x-forwarded-for"] || "").split(",")[0] ||
    req.ip;

  // Idioma preferido: encabezado Accept-Language
  const language = req.headers["accept-language"];

  // Software / sistema: encabezado User-Agent
  const software = req.headers["user-agent"];

  res.json({
    ipaddress,
    language,
    software
  });
});

// Levantar el servidor
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server is listening on port " + port);
});
