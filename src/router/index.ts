import express from "express";

import usuario from "./usuario";
import modalidade from "./modalidade";
import lastupdt from "./lastupdt";
import partida from "./partida";


const router = express.Router();

export default (): express.Router => {
  usuario(router)
  modalidade(router)
  lastupdt(router)
  partida(router)
  return router;
};
