export type Screen = 'inicio' | 'secretaria' | 'pontuacao' | 'agenda' | 'ajustes' | 'menu' | 'detalhes-evento' | 'relatorios' | 'documentos' | 'transferencias';

export interface Member {
  id: string;
  name: string;
  role: string;
  avatar: string;
  unit?: string;
  points?: number;
  age?: number;
  birthday?: string; // Format: MM-DD
  specialties?: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'regular' | 'especial' | 'diretoria';
  image?: string;
}
