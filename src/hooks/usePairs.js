import { useState, useEffect } from 'react';
import { getUserPairs } from '../services/matchingService';

export function usePairs(userId) {
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const fetchPairs = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getUserPairs(userId);
        setPairs(data);
      } catch (err) {
        console.error('Error fetching pairs:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPairs();
  }, [userId]);

  const refetch = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getUserPairs(userId);
      setPairs(data);
    } catch (err) {
      console.error('Error refetching pairs:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { pairs, loading, error, refetch };
}
