import { supabase } from '../config/database';
import { redis } from '../config/redis';
import { Video } from '../types';

export const createVideo = async (video: Partial<Video>) => {
  const { data, error } = await supabase.from('videos').insert(video).select().single();
  if (error) throw error;
  await redis.del('videos:list'); // invalidate cache
  return data;
};

export const getVideos = async (filters: any) => {
  const cacheKey = `videos:list:${JSON.stringify(filters)}`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  let query = supabase.from('videos').select('*');

  if (filters.genre) query = query.eq('genre', filters.genre);
  if (filters.tags) query = query.contains('tags', filters.tags.split(','));
  if (filters.search) query = query.ilike('title', `%${filters.search}%`);

  query = query.order(filters.sortBy || 'created_at', { ascending: filters.sortOrder !== 'desc' })
               .range((filters.page - 1) * filters.limit, filters.page * filters.limit - 1);

  const { data, error } = await query;
  if (error) throw error;

  await redis.setex(cacheKey, 300, JSON.stringify(data));
  return data;
};

export const getVideoById = async (id: string) => {
  const cacheKey = `video:${id}`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const { data, error } = await supabase.from('videos').select('*').eq('id', id).single();
  if (error) throw error;

  await redis.setex(cacheKey, 300, JSON.stringify(data));
  return data;
};

export const updateVideo = async (id: string, updateData: Partial<Video>) => {
  const { data, error } = await supabase.from('videos').update(updateData).eq('id', id).select().single();
  if (error) throw error;
  await redis.del(`video:${id}`);
  await redis.del('videos:list');
  return data;
};

export const deleteVideo = async (id: string) => {
  const { data, error } = await supabase.from('videos').delete().eq('id', id).select().single();
  if (error) throw error;
  await redis.del(`video:${id}`);
  await redis.del('videos:list');
  return data;
};