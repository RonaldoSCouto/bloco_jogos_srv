import express from "express";

import { getUsuarioByUserId, login ,updtSenha, updtUsuarioById, ativaUsuario, criaUsuario} from "../controllers/usuario";
import { isOnline } from "../controllers/is_online";
import { verifyJWT } from "../middlewares/tokens";

export default (router: express.Router) => {
  router.post("/bloco_jogos/dados_usuario", verifyJWT, getUsuarioByUserId);
  router.post("/bloco_jogos/login", login);
  router.post("/bloco_jogos/updtUsuarioById", verifyJWT, updtUsuarioById);
  router.post("/bloco_jogos/updtSenha", verifyJWT, updtSenha);
  router.post("/bloco_jogos/ativaUsuario", verifyJWT, ativaUsuario);
  router.post("/bloco_jogos/criaUsuario", criaUsuario);
  router.head("/bloco_jogos/login", isOnline);
};