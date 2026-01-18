import { useState, useEffect } from 'react';
import { getUserReports, getPairReports } from '../services/reportService';

export function useUserReports(userId, limitCount = 50) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const fetchReports = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getUserReports(userId, limitCount);
        setReports(data);
      } catch (err) {
        console.error('Error fetching reports:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [userId, limitCount]);

  const refetch = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getUserReports(userId, limitCount);
      setReports(data);
    } catch (err) {
      console.error('Error refetching reports:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { reports, loading, error, refetch };
}

export function usePairReports(pairId, limitCount = 50) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!pairId) return;

    const fetchReports = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getPairReports(pairId, limitCount);
        setReports(data);
      } catch (err) {
        console.error('Error fetching pair reports:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [pairId, limitCount]);

  const refetch = async () => {
    if (!pairId) return;
    try {
      setLoading(true);
      const data = await getPairReports(pairId, limitCount);
      setReports(data);
    } catch (err) {
      console.error('Error refetching pair reports:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { reports, loading, error, refetch };
}
