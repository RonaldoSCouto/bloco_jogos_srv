import express from "express";

export const isOnline = async (
  req: express.Request,
  res: express.Response,
) => {
			return res.sendStatus(200).end();
}