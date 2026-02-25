import { useState } from "react";

const API_URL = "http://localhost:9001";

export function useRequests() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMy() {
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${API_URL}/applications/my`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) throw new Error(data?.message || 'не удалось загрузить заявки')

      setItems(Array.isArray(data?.data) ? data.data : [])
      return data.data

    } catch (e) {
      setError(e?.message || 'ошибка загрузки')
      throw e
    } finally {
      setLoading(false)
    }
  }

  async function create(payload) {
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${API_URL}/addapplication`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) throw new Error(data?.message || 'не удалось создать заявку')

      return data

    } catch (e) {
      setError(e?.message || 'ошибка создания')
      throw e
    } finally {
      setLoading(false)
    }
  }

  return { items, loading, error, fetchMy, create, setItems };
}