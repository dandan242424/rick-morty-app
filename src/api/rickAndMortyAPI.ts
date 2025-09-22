const BASE_URL = 'https://rickandmortyapi.com/api';

export interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: any[];
}

export const fetchCharacters = async (page: number = 1): Promise<ApiResponse> => {
  const response = await fetch(`${BASE_URL}/character?page=${page}`);
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  return response.json();
};

export const searchCharacters = async (name: string): Promise<ApiResponse> => {
  const response = await fetch(`${BASE_URL}/character/?name=${name}`);
  if (!response.ok) {
    throw new Error('No characters found');
  }
  return response.json();
};

export const fetchCharacterDetails = async (id: number) => {
  const response = await fetch(`${BASE_URL}/character/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch character details');
  }
  return response.json();
};