import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRequests } from "../../../hooks/useRequests";

import './RequestCreatePage.css'

const ROOMS = [
  "зал",
  "ресторан",
  "летняя веранда",
  "закрытая веранда"
]

export default function RequestCreatePage() {
  const navigate = useNavigate();
  const { create, loading, error } = useRequests();

  const [fieldError, setFieldError] = useState('')

  const [form, setForm] = useState({
    fio: '',
    datetime: '',
    room: ROOMS[0],
    paymentType: 'cash',
    otherService: false,
    otherServiceText: ''
  })

  function setField(name, value) {
    setForm((p) => ({...p, [name]: value}))
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFieldError('')
    const required = ['fio', 'datetime', 'paymentType'];
    for (const k of required) {
      if(!String(form[k] || '').trim()) {
        setFieldError('заполните все обязательные поля')
        return;
      }
    }
    if (form.otherRoom && !form.otherRoomText.trim()) {
      setFieldError('опишите иную услугу')
      return
    }

    const payload = {
      fio: form.fio.trim(),
      datetime: form.datetime,
      room: form.otherService ? form.otherRoomText.trim() : form.room,
      paymentType: form.paymentType
    }
    try {
      await create(payload)
      navigate('/requests', { replace: true })
    } catch{}
  }
  
  return (
    <div className='RequestCreateContainer'>
      <h1>Новая заявка</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>ФИО *</label>
          <input value={form.fio} onChange={(e) => setField('fio', e.target.value)}/>
        </div>
        <div>
          <label>Дата и время *</label>
          <input type='datetime-local' value={form.datetime} onChange={(e) => setField('datetime', e.target.value)}/>
        </div>
        <div>
          <label>Вид помещения *</label>
          {!form.otherRoom && (
            <select value={form.room} onChange={(e) => setField('room', e.target.value)}>
              {ROOMS.map((room) => (
                <option key={room} value={room}>{room}</option>
              ))}
            </select>
          )}
          {form.otherService && (
            <textarea value={form.otherRoomText} placeholder="опишите услугу" onChange={(e)=>setField('otherRoomText', e.target.value)}></textarea>
          )}
        </div>
        <div>
          <label>Оплата</label>
          <select value={form.paymentType} onChange={(e)=>setField('paymentType', e.target.value)}>
            <option value='cash'>Наличные</option>
            <option value='card'>Банковская карта</option>
          </select>
        </div>
        
        {fieldError && <div style={{color: 'crimson', marginTop: 10}}>{fieldError}</div>}
        {error && <div style={{color: 'crimson', marginTop: 10}}>{error}</div>}

        <div style={{
          display: 'flex',
          gap: 10,
          marginTop: 12
        }}>
          <button type='submit' disabled={loading}>{loading ? 'отправка...' : 'Отправить'}</button>
          <button type='button' onClick={() => navigate('/requests')}>Отмена</button>
        </div>
      </form>
    </div>
  );
}