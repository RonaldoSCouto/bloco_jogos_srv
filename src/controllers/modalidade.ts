import pool  from '../db/bloco_jogos';
import express from "express";


// Modelo tabela USUARIO
interface Modalidade {
  modalidade: string;
  jogadores: Map<string, string>;
  pontuação: number;
  vulneravel: boolean;
  contagem: Map<string, string>;
  funcoes: Map<string, string>;
  atualizado: number;
}
const usuarioCampos = ['modalidade', 'jogadores', 'pontuação', 'vulneravel', 'contagem', 'funcoes', 'atualizado'];

//Valida Senha
  /* RETORNOS:
  204 - Tabela modalidade vazia
  200 - OK
  */
export const getmodalidades = async (req: express.Request, res: express.Response) => {
  const query = 'SELECT * FROM modalidade';
    try {
    const result = await pool.query<Modalidade>(query);
    if (result.rowCount == 0) {
      return res.status(204).json({ "erro": "sem_modalidade" }).end();
      }
    //console.log(result.rows);
    const resultado = result.rows;
    return res.status(200).json(resultado).end();
  } catch (error) {
    //console.error('Error executing query:', error);
    throw error;
  }
}