import express from "express";

import { getmodalidades } from "../controllers/modalidade";
import { verifyJWT } from "../middlewares/tokens";


export default (router: express.Router) => {
  router.post("/bloco_jogos/modalidades", verifyJWT, getmodalidades);
}