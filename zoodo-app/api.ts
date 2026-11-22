import axios from 'axios';

export type CourseStatus = 'en_attente' | 'acceptee' | 'en_cours' | 'terminee';

export interface Course {
  id: number;
  client_nom: string;
  depart: string;
  arrivee: string;
  prix: number | string;
  statut: CourseStatus;
  chauffeur: number | null;
  date_creation: string;
}

export interface Chauffeur {
  id: number;
  nom: string;
  telephone: string;
  immatriculation: string;
  disponible: boolean;
}

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://127.0.0.1:8000/api',
  timeout: 10000,
});

export async function createCourse(input: {
  client_nom: string;
  depart: string;
  arrivee: string;
  prix: number;
}): Promise<Course> {
  const response = await api.post<Course>('/courses/', input);
  return response.data;
}

export async function getCourses(): Promise<Course[]> {
  const response = await api.get<Course[]>('/courses/');
  return response.data;
}

export async function getChauffeurs(): Promise<Chauffeur[]> {
  const response = await api.get<Chauffeur[]>('/chauffeurs/');
  return response.data;
}

export async function updateCourse(
  id: number,
  updates: Partial<Pick<Course, 'statut' | 'chauffeur'>>,
): Promise<Course> {
  const response = await api.patch<Course>(`/courses/${id}/`, updates);
  return response.data;
}