import { resolveApiBase } from './apiBase';

export const API_URL = resolveApiBase(import.meta.env.VITE_API_URL);
