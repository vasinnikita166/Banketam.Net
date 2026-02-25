import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRequests } from "../../../hooks/useRequests";

import './CabinetPage.css'

export default function CabinetPage() {
  const navigate = useNavigate();
  const { items, loading, error, fetchMy } = useRequests();

  useEffect(() => {
    fetchMy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div style={{ padding: 16 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        alignItems: 'center'
      }}>
        <h1>Мой личный кабинет</h1>
        <button onClick={() => navigate('/cabinet/new')}>Новая заявка</button>
      </div>
      {loading && <div>Идет загрузка заявок...</div>}
      {error && <div style={{ color: 'crimson' }}>{error}</div>}
      {!loading && !items.length && <div>Заявок пока нет</div>}
      {!!items.length && (
        <table border='1' cellPadding='8' className='RequestsTable'>
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Помещение</th>
              <th>Оплата</th>
              <th>Дата/время</th>
              <th>Статус</th>
              <th>Причины отмены</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row) => (
              <tr key={row._id}>
                <td>{row.fio}</td>
                <td>{row.room}</td>
                <td>{row.paymentType === 'cash' ? 'Наличные' : 'Карта'}</td>
                <td>{new Date(row.datetime).toLocaleString()}</td>
                <td>{row.status}</td>
                <td>{row.cancelReason || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}