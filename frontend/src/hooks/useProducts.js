// src/hooks/useProducts.js
import { useState, useEffect } from 'react';
import { productApi } from '../services/api.js';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  useEffect(() => {
    productApi.getAll()
      .then(({ data }) => setProducts(data.products))
      .catch((err) => setError(err.response?.data?.message ?? 'Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}
