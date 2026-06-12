import { List } from 'lodash';
import pool from '../db/bloco_jogos';
import express from "express";


// Modelo tabela PARTIDA
interface Partida {
  userid: string;
  key: number;
  modalidade: string;
  jogadores: List<string>;
  equipes: List<string>;
  placar: List<string>;
  qtddjogadores: number;
  isdulpla: boolean;
  pontuacao: number;
  vulneravel: boolean;
  rodadas: Map<string, string>;
  duracao: number;
  contagem: List<string>
  vencedor: string;
  atualizado: number;
}
const partidaCampos = [
  'userid',   // SEMPRE DEVE SER O 1o ELEMENTO
  'key',
  'modalidade',
  'jogadores',
  'equipes',
  'placar',
  'qtddjogadores',
  'isdulpla',
  'pontuacao',
  'vulneravel',
  'rodadas',
  'duracao',
  'contagem',
  'vencedor',
  'atualizado'
];


//Obtem as partidas mais novas que parametro (timestamp)
/* RETORNOS:
400 - Dados errados ou faltantes
204 - partida inexistente
200 - OK
*/
export const getPartidasByTime = async (req: express.Request, res: express.Response) => {
  const { userid, atualizado } = req.body;
  if (userid == undefined || atualizado == undefined) {
    return res.status(400).json({ "erro": "dados_invalidos" }).end();
  }
  var camposTmp = partidaCampos.slice();
  camposTmp.splice(0, 1); // REMOVE 1o Elemento USERID
  const query = ' SELECT ' + camposTmp.join(', ') + ' FROM partida where userid = $1 AND atualizado > $2';
  try {
    const result = await pool.query<Partida>(query, [userid, atualizado]);
    if (result.rows[0] == undefined) {
      return res.status(204).json({ "erro": "sem_partidas_novas" }).end();
    }
    //var retorno = result.rows[0];
    var retorno = result.rows;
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
export const insertPartida = async (req: express.Request, res: express.Response) => {
  const {
    userid,
    key,
    modalidade,
    jogadores,
    equipes,
    placar,
    qtddjogadores,
    isdulpla,
    pontuacao,
    vulneravel,
    rodadas,
    duracao,
    contagem,
    vencedor,
    atualizado
  } = req.body;

  const valores = [
    userid,
    key,
    modalidade,
    jogadores,
    equipes,
    placar,
    qtddjogadores,
    isdulpla,
    pontuacao,
    vulneravel,
    rodadas,
    duracao,
    contagem,
    vencedor,
    atualizado
  ];

  try {
    if (userid == undefined || key == "") {
      return res.status(400).json({ "erro": "dados_invalidos" }).end();
    }
    var queryCreate = 'INSERT INTO partida (userid, key, ';
    queryCreate += 'modalidade, jogadores, equipes, placar, qtddjogadores, ';
    queryCreate += 'isdulpla, pontuacao, vulneravel, rodadas, duracao, contagem, ';
    queryCreate += ' vencedor, atualizado) VALUES ($1, $2, $3, $4, $5, $6, $7, '
    queryCreate += ' $8, $9, $10, $11, $12, $13, $14, $15) RETURNING * ';
    const resultCreate = await pool.query<Partida>(queryCreate, valores);
    if (resultCreate.rowCount == 0) {
      return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
    }
    const dadosUsuario = resultCreate.rows[0];
    return res.status(200).json(dadosUsuario).end();
  } catch (error) {
    throw error;
  }
}


// Atualiza usuario com base no Id
/* RETORNOS:
400 - Dados errados ou faltantes
204 - Usuário inexistente
200 - OK
*/
export const updtPartidaById = async (req: express.Request, res: express.Response) => {
  const {
    userid,
    key,
    modalidade,
    jogadores,
    equipes,
    placar,
    qtddjogadores,
    isdulpla,
    pontuacao,
    vulneravel,
    rodadas,
    duracao,
    contagem,
    vencedor,
    atualizado
  } = req.body;

  const valores = [
    userid,
    key,
    modalidade,
    jogadores,
    equipes,
    placar,
    qtddjogadores,
    isdulpla,
    pontuacao,
    vulneravel,
    rodadas,
    duracao,
    contagem,
    vencedor,
    atualizado
  ];

  try {
    if (userid == undefined || key == "") {
      return res.status(400).json({ "erro": "dados_invalidos" }).end();
    }
    var queryCreate = 'UPDATE partida SET ';
    queryCreate += 'modalidade = $3 , jogadores = $4, equipes = $5, placar = $6, qtddjogadores = $7, ';
    queryCreate += 'isdulpla = $8, pontuacao = $9, vulneravel = $10, rodadas = $11, duracao = $12, ';
    queryCreate += 'contagem = $13, vencedor = $14, atualizado = $15 '
    queryCreate += 'WHERE  (userid = $1 AND key = $2) RETURNING * ';
    const resultCreate = await pool.query<Partida>(queryCreate, valores);
    if (resultCreate.rowCount == 0) {
      return res.status(204).json({ "erro": "usuario_nao_existe" }).end();
    }
    const dadosUsuario = resultCreate.rows[0];
    return res.status(200).json(dadosUsuario).end();
  } catch (error) {
    throw error;
  }
}

