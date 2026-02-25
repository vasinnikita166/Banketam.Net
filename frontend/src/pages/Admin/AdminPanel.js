import React, { useEffect, useMemo, useState } from "react";
import { useAdminRequests } from "../../hooks/useAdminRequests";

export default function AdminPanel() {
  const { items, loading, error, fetchAll, updateStatus } = useAdminRequests();
  
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 8

  const [cancelReason, setCancelReason] = useState({})

  useEffect(() => {
    fetchAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if(!s) return items;
    return items.filter((r) => {
      const fio = (r.fio || '').toLowerCase();
      const phone = (r.phone || '').toLowerCase();
      const adress = (r.adress || '').toLowerCase();
      return fio.includes(s) || phone.includes(s) || adress.includes(s)
    })
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  async function onChangeStatus(app, nextStatus) {
    const reason = cancelReason[app._id] || ''
    try {
      await updateStatus(app._id, nextStatus, reason)
    } catch {}
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>Админ панель</h1>
      <div style={{
        display: 'flex',
        gap: 10,
        margin: '12px 0',
        flexWrap: 'wrap'
      }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск: ФИО / Телефон / адрес" style={{
          padding: 10,
          minWidth: 280
        }}/>
        <button type='button' onClick={() => fetchAll()}>Обновить</button>
      </div>
      {loading && <div>Загрузка...</div>}
      {error && <div style={{ color: 'crimson' }}>{error}</div>}
      {!!paged.length && (
        <><table border='1' cellPadding='8' className='RequestsTable'>
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Телефон</th>
              <th>Адрес</th>
              <th>Услуга</th>
              <th>Оплата</th>
              <th>Дата/время</th>
              <th>Статус</th>
              <th>Причина</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((row) => (
              <tr key={row._id}>
                <td>{row.fio}</td>
                <td>{row.phone}</td>
                <td>{row.adress}</td>
                <td>{row.uslugi}</td>
                <td>{row.paymentType === 'cash' ? 'Наличные' : 'Карта'}</td>
                <td>{new Date(row.datetime).toLocaleString()}</td>
                <td>{row.status}</td>
                <td>{row.cancelReason || '-'}</td>
                <td style={{ minWidth: 260}}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8}}>
                    <button onClick={() => onChangeStatus(row, 'in_work')}>В работу</button>
                    <button onClick={() => onChangeStatus(row, 'done')}>Выполнено</button>
                    <input value={cancelReason[row._id] || ''}
                      onChange={(e) => setCancelReason((p) => ({...p, [row._id]: e.target.value}))}
                      placeholder="Причина отмены"
                      style={{padding: 8}}
                    />
                    <button onClick={() => onChangeStatus(row, 'canceled')}>Отменить</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          marginTop: 12,
          flexWrap: 'wrap'
        }}>
            <button disabled={page === 1} onClick={() => setPage(1)}>{'<<'}</button>
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>{'Назад'}</button>
            <span>Стр. {page} / {totalPages}</span>
            <button disabled={page === totalPages} onClick={(p) => p + 1}>{'Вперед'}</button>
            <button disabled={page === totalPages} onClick={() => setPage(totalPages)}>{'>>'}</button>
        </div></>
      )}
    </div>
  );
}