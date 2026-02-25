import { useState } from "react";
import { CONFIG } from "../config";

const API_URL = CONFIG.API_URL;

export function useAdminRequests() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchAll() {
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${API_URL}/admin/applications`, {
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

  async function updateStatus(id, status, cancelReason = "") {
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')

      const res = await fetch(`${API_URL}/admin/applications/${id}/status`, {
        method: 'PATCH',
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ status, cancelReason })
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.message || 'не удалось обновить заявку')
      
      const updated = data.application
      setItems((prev) => prev.map((r) => (r._id === updated._id ? updated : r)))

      return updated

    } catch (e) {
      setError(e?.message || 'ошибка обновления')
      throw e
    } finally {
      setLoading(false)
    }
  }

  return { items, loading, error, fetchAll, updateStatus };
}