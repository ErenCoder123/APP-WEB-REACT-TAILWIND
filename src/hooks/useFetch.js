import { useState, useEffect, useRef } from 'react';

const useFetch = (fetchFunction, deps = [], immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  const execute = async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFunction(...args);
      if (isMounted.current) {
        setData(result);
      }
      return result;
    } catch (err) {
      if (isMounted.current) {
        setError(err.message || 'Ocorreu um erro na requisição');
      }
      return null;
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    isMounted.current = true;
    if (immediate) {
      execute();
    }
    return () => {
      isMounted.current = false;
    };
  }, deps);

  return { data, loading, error, refetch: execute };
};

export default useFetch;
