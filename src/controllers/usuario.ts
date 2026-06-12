import pool from '../db/bloco_jogos';
import express from "express";
//import bcrypt from 'bcryptjs';

import { userStatus } from '../common/constants';
import { generateRandomString } from '../common/funcoes';
import { generateToken } from '../middlewares/tokens';

// Modelo tabela USUARIO
interface Usuario {
  userid: string;
  email: string;
  nome: string;
  amigos: Map<string, string>;
  config: Map<string, string>;
  atualizado: number;
  token: string;
}
const usuarioCampos = ['userid', 'email', 'nome', 'amigos', 'config', 'atualizado', 'token'];

interface Validacao {
  userid: string;
  codigo: string;
}

//Valida Senha
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário ou senha errada
200 - OK
*/
export const login = async (req: express.Request, res: express.Response) => {
  const { email, senha } = req.body;
  if (email == undefined || senha == undefined) {
    return res.status(400).json({ "erro": "dados_invalidos" }).end();
  }
  const query = 'select * from validasenha($1, $2)';
  try {
    const result = await pool.query<Usuario>(query, [email, senha]);
    if (result.rows[0] == undefined) {
      return res.status(204).json({ "erro": "usuario_ou_senha_errada" }).end();
    }
    var retorno = result.rows[0];
    retorno["token"] = generateToken(retorno.userid);
    console.log(retorno);
    //return res.status(200).json({ "usuario": retorno, "token": generateToken(retorno.userid.toString())}).end();
    return res.status(200).json(retorno).end();
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

//Valida Senha
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário errado
200 - OK
*/
export const updtSenha = async (req: express.Request, res: express.Response) => {
  const { email, senha } = req.body;
  if (email == undefined || senha == undefined) {
    console.log("DEU RUIM");
    return res.status(400).json().end();
  }
  const query = 'UPDATE cofre set senha = $2 where email = $1';
  try {
    const result = await pool.query<Usuario>(query, [email, senha]);
    if (result.rowCount == 0) {
      return res.status(401).json("usuario_invalido").end();
    }
    return res.status(200).json("OK").end();
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

//  Ativa o usuário com o código enviado por email
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário ou codigo inexistente
200 - OK
406 - Erro na ativação
*/
export const ativaUsuario = async (req: express.Request, res: express.Response) => {
  const { userid, codigo } = req.body;
  try {
    if (userid == undefined || userid == "" || codigo == undefined || codigo == "") {
      return res.status(400).json({ "erro": "dados_invalidos" }).end();
    }
    const queryDelete = 'DELETE FROM ativacao WHERE userid = $1 AND codigo = $2';
    const resultDelete = await pool.query<Usuario>(queryDelete, [userid, codigo]);
    if (resultDelete.rowCount == 0) {
      return res.status(204).json({ "erro": "usuario_ou_codigo_errado" }).end();
    }
    const queryUpdate = 'UPDATE usuario SET status = $2 where userid = $1'
    const resultUpdate = await pool.query<Usuario>(queryUpdate, [userid, userStatus.ativo]);
    if (resultDelete.rowCount == 0) {
      return res.status(406).json({ "erro": "erro_ativacao" }).end();
    }
    return res.status(200).json("OK").end();
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

// Cria usuario
/* RETORNOS:
400 - Dados errados ou faltantes
409 - Usuário ja existe
200 - OK
*/
// TODO: Colocar uma proteção contra criação de usuário fora do APP, falso token (Encript email)
export const criaUsuario = async (req: express.Request, res: express.Response) => {
  const { email, nome, atualizado } = req.body;
  const valores = [email, nome, atualizado, userStatus.validar];
  try {
    if (email == undefined || email == "") {
      return res.status(400).json({ "erro": "dados_invalidos" }).end();
    }
    const queryVerifica = 'SELECT email FROM usuario WHERE email = $1';
    const resultVerifica = await pool.query<Usuario>(queryVerifica, [email]);
    if (resultVerifica.rowCount == 1) {
      return res.status(409).json({ "erro": "usuario_ja_existe" }).end();
    }
    await pool.query('BEGIN');
    const queryCreate = 'INSERT INTO usuario (email, nome, atualizado, status)  \
      VALUES ($1, $2, $3, $4) RETURNING *';
    const resultCreate = await pool.query<Usuario>(queryCreate, valores);
    if (resultCreate.rowCount == 0) {
      return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
    }
    const dadosUsuario = resultCreate.rows[0];
    const codigo = generateRandomString(4);
    const queryValidacao = 'INSERT INTO ativacao (userid, codigo) VALUES ($1, $2)';
    const resultValidacao = await pool.query<Validacao>(queryValidacao, [dadosUsuario.userid, codigo]);
    if (resultValidacao.rowCount == 0) {
      await pool.query('ROLLBACK');
      return res.status(409).json({ "erro": "usuario_ja_existe" }).end();
    }
    await pool.query('COMMIT');
    return res.status(200).json(dadosUsuario).end();
  } catch (error) {
    await pool.query('ROLLBACK');
    throw error;
  }
}

// Obtem usuario com base no email
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário inexistente
200 - OK
*/
export const getUsuarioByUserId = async (req: express.Request, res: express.Response) => {
  const { userid } = req.body;
  if (userid == undefined) {
    return res.status(400).json({ "erro": "dados_invalidos" }).end();
  }
  const query = 'SELECT * FROM usuario where userid = $1';
  try {
    const result = await pool.query<Usuario>(query, [userid]);
    if (result.rows[0] == undefined) {
      return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
    }
    var retorno = result.rows[0];
    //delete retorno.;
    return res.status(200).json(retorno).end();
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

// Atualiza usuario com base no Id
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário inexistente
200 - OK
*/
export const updtUsuarioById = async (req: express.Request, res: express.Response) => {
  //console.log("REQUISIÇÃO DE UPDATE DE USUÁRIO");
  const { userid, email, nome, amigos, config, atualizado } = req.body;
  const valores = [userid, email, nome, amigos, config, atualizado];
  var setCamposValores = "";
  Object.entries(req.body).forEach(([key, value]) => {
    if (key == 'userid') {
      return;
    }
    //console.log("VALOR: " + JSON.stringify(value) + " - TIPO: " + typeof value);
    if (typeof value == "object") {
      setCamposValores += ` ${key} = '${JSON.stringify(value)}',`;
    } else {
      setCamposValores += ` ${key} = '${value}',`;
    }

    //console.log(camposAtualizados);
  });
  //Retira ultima vírgula
  setCamposValores = setCamposValores.slice(0, -1);
  //console.log(setCamposValores);
  //return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
  try {
    if (userid == undefined || userid == "") {
      console.log("erro: dados_invalidos");
      return res.status(400).json({ "erro": "dados_invalidos" }).end();
    }
    const query = 'UPDATE usuario SET ' + setCamposValores + ' WHERE "userid" = $1 RETURNING *';
    //console.log(query);
    //const query = 'UPDATE usuario SET email = $2, nome=$3, amigos=$4, config=$5, atualizado=$6 WHERE "userid" = $1 RETURNING *';
    const result = await pool.query<Usuario>(query, [req.body.userid]);
    if (result.rowCount == 0) {
      return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
    }
    return res.status(200).json(result.rows[0]).end();

    //return res.status(200).json("OK").end();
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

