import { fastify } from "fastify"; // para funcionar deve ser colocado no package.json o "type": "modules" em baixo do main
import { DatabaseMemory } from "./databaseMemory.js";
const server = fastify();
//// so da pra testar outras rotas pelo rest.client pq o navegador só recebe a requisição get
// para o backend entender os dados eu preciso falar que dados ele vai receber
const PORT = 3000;
const db = new DatabaseMemory();

server.post("/Videos", async (req, res) => {
  const { title, description, duration } = req.body;

  await db.Create({
    title,
    description,
    duration,
  });
  console.log(db.List());

  return res.status(201).send();
});

server.get("/Videos", () => {
  const videos = db.List();
  return videos;
});
// :id para modificar um elemento em especifico
server.put("/Videos/:id", (req, res) => {
  const videoID = req.params.id;
  const { title, description, duration } = req.body;

  db.Update(videoID, {
    title,
    description,
    duration,
  });
  return res.status(204).send(); // teve sucesso mas não envia nada
});
server.delete("/Videos/:id", (req, res) => {
  const id = req.params.id;
  db.Delete(id);
  res.status(204).send();
});
server.listen({ port: PORT }, () => {
  console.log("servidor rodando!");
});
