import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let events = [];

app.get("/events", (req, res) => {
  res.json({ events });
});

app.post("/events", (req, res) => {
  const newEvent = req.body;

  events.push(newEvent);

  console.log("Nuevo evento recibido:", newEvent);

  res.json({
    status: "ok",
    event: newEvent,
  });
});

app.listen(3000, () => {
  console.log("API Calendario ejecutándose en puerto 3000");
});
