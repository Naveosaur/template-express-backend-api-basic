import express from 'express';
import GeneralConfig from '../config/GeneralConfig';
import APIUtility from '../utility/APIUtility';

export interface TokenPayload {
  id: string;
  username: string;
  role: {
    id: number;
    name: string;
  }[];
  exp: number;
  iat: number;
}

export interface RefreshToken {
  id: string;
  username: string;
  role: {
    id: number;
    name: string;
  }[];
  refresh: boolean;
  refreshId: string;
  exp: number;
  iat: number;
}

export async function authenticate(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  try {
    const verifyTokenUri = GeneralConfig.SSO_URI + '/verify-token';

    const result = await APIUtility.fetchGet({
      url: verifyTokenUri,
      headers: req.headers,
    });

    req.user = (result as any).data as TokenPayload;

    next();
  } catch (error) {
    next(error);
  }
}
