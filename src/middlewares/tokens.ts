import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
//import express from "express";
//import { get, identity, merge } from "lodash";

// Load environment variables from .env file
dotenv.config();

export const generateToken = (userid: string) => {
  console.log("Gerando token para userid: " + userid);
  const accessToken = jwt.sign({ id: userid }, process.env.SECRET as string, {
    algorithm: "HS256",
    expiresIn: "30d",
  });

  //console.log(accessToken);
  //console.log('waiting 4 seconds');
  //setTimeout(function() {
  let val = jwt.verify(accessToken, process.env.SECRET as string);
  //console.log(val);
  //}, 4000);
  //console.log("TAMANHO: " + accessToken.length);
  return accessToken;
};

export function verifyJWT(req: any, res: any, next: any) {
  const token = req.headers['x-access-token'];
  //console.log("TOKEN: " + token);
  //const { userid } = req.body;
  //console.log("BODY:" + userid);
  if (!token) return res.status(401).json({ auth: false, "erro":  'No token provided.' }).end();

  jwt.verify(token, process.env.SECRET as string, (err: any, decoded: any) => {
    //console.log("DECODED: " + JSON.stringify(decoded));
    //console.log("Check token: \n" + req.body.userid + " = \n" + decoded.id);
    if (req.body.userid != null && req.body.userid != decoded.id) {
      return res.status(406).json({ auth: false, "erro":  'Conflito Usuário e Token' }).end();
    }
    if (err) return res.status(500).json({ auth: false, "erro":  'Failed to authenticate token.' }).end();
    next();
  });
}

//export const isAuthenticated = async (
//  req: express.Request,
//  res: express.Response,
//  next: express.NextFunction
//) => {
//  try {
//    const sessionToken = req.cookies["AUTH"];

//    if (!sessionToken) {
//      return res.sendStatus(403);
//    }

//    const existingUser = await verifyJWT(sessionToken);

//    if (!existingUser) {
//      return res.sendStatus(403);
//    }

//    merge(req, { identity: existingUser });
//    next();
//  } catch (error) {
//    console.log(error);
//    return res.sendStatus(400);
//  }
//};

