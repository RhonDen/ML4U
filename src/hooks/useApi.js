import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export function useApi(endpoint, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(endpoint, options);
      setData(response.data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [endpoint, JSON.stringify(options)]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export function useHeroes() {
  return useApi('/api/heroes');
}

export function useHero(name) {
  return useApi(`/api/heroes/${name}`);
}

export function useStandings(season = 'S13') {
  return useApi(`/api/mpl-ph/standings?season=${season}`);
}

export function usePlayers(season = 'S13') {
  return useApi(`/api/mpl-ph/players?season=${season}`);
}

export function useMatches(season = 'S13') {
  return useApi(`/api/mpl-ph/matches?season=${season}`);
}

export function useMSeries() {
  return useApi('/api/mseries');
}

export function useQuizHeroes(limit = 5) {
  return useApi(`/api/quiz/random?limit=${limit}`);
}

export default api;
