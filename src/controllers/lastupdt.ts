import pool from '../db/bloco_jogos';
import express from "express";


// Modelo tabela LASTUPDT
interface LastUpdt {
  userid: string;
  usuario: number;
  partida: number;
}
const usuarioCampos = ['userid', 'usuario', 'partida'];

//Valida Senha
/* RETORNOS:
204 - Tabela modalidade vazia
200 - OK
*/
export const getLastUpdtByUserid = async (req: express.Request, res: express.Response) => {
  const { userid } = req.body;
  if (userid == undefined) {
    return res.status(400).json({ "erro": "dados_invalidos" }).end();
  }
  const query = 'SELECT * FROM lastupdate where userid = $1';
  //console.log(query);
  try {
    const result = await pool.query<LastUpdt>(query, [userid]);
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