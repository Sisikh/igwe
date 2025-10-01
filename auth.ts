import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from '../utils/auth';
import { supabase } from '../config/database';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    const apiKey = req.headers['x-api-key'];

    let userId: string | null = null;

    if (token) {
      const decoded = verifyJWT(token) as any;
      userId = decoded.userId;
    } else if (apiKey) {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .eq('api_key', apiKey)
        .single();
      if (error || !data) return res.status(401).json({ message: 'Invalid API Key' });
      userId = data.id;
    } else {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    (req as any).userId = userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
};
