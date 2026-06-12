import express from "express";

import { getLastUpdtByUserid } from "../controllers/lastupdt";
import { verifyJWT } from "../middlewares/tokens";


export default (router: express.Router) => {
  router.post("/bloco_jogos/lastupdate", verifyJWT, getLastUpdtByUserid);
}