import { Request, Response } from 'express';
import * as videoService from '../services/video.service';

export const createVideo = async (req: Request, res: Response) => {
  try {
    const video = await videoService.createVideo({ ...req.body, user_id: (req as any).userId });
    res.status(201).json(video);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getVideos = async (req: Request, res: Response) => {
  try {
    const filters = { 
      page: Number(req.query.page) || 1,
      limit: Math.min(Number(req.query.limit) || 10, 100),
      genre: req.query.genre,
      tags: req.query.tags,
      search: req.query.search,
      sortBy: req.query.sortBy,
      sortOrder: req.query.sortOrder,
    };
    const videos = await videoService.getVideos(filters);
    res.json(videos);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getVideoById = async (req: Request, res: Response) => {
  try {
    const video = await videoService.getVideoById(req.params.id);
    res.json(video);
  } catch (err: any) {
    res.status(404).json({ message: 'Video not found' });
  }
};

export const updateVideo = async (req: Request, res: Response) => {
  try {
    const video = await videoService.updateVideo(req.params.id, req.body);
    res.json(video);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteVideo = async (req: Request, res: Response) => {
  try {
    await videoService.deleteVideo(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};