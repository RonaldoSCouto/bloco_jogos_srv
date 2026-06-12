import pool from '../db/config.js'; // Adjust the import path as neededs

/**
 * Example function to retrieve user role by ID.
 * Parameterized queries safeguard against SQL injection.
 */
export async function getUserRole() {
  console.log("AQUI");
  const query = 'SELECT *me FROM usuario';
  //const values = [userId];
  try {
    const result = await pool.query(query);
    console.log(result.rows[0]);
    return ;
    //return result.rows[0];
  } catch (error) {
    console.error('Error executing query:', error);
    throw error;
  }
}

