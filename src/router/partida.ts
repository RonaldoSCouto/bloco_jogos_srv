import express from "express";

import { getPartidasByTime, updtPartidaById, insertPartida } from "../controllers/partida";
import { verifyJWT } from "../middlewares/tokens";

export default (router: express.Router) => {
  router.post("/bloco_jogos/getPartidas", verifyJWT, getPartidasByTime);
  router.post("/bloco_jogos/updtPartidaById", verifyJWT, updtPartidaById);
  router.post("/bloco_jogos/insertPartida", verifyJWT, insertPartida);
};