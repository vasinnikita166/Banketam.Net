import React from 'react';
import './AddApplicationBox.css';

function AddApplicationBox() {
    function App(){
    const adress = document.getElementById('adress').value
    const fio = document.getElementById('fio').value
    const phone = document.getElementById('phone').value
    const datetime = document.getElementById('datetime').value
    const uslugi = document.getElementById('uslugi').value
    const data = {
      
      adress: adress,
      fio: fio,
      phone: phone,
      datetime: datetime,
      uslugi: uslugi
    }
    console.log(data)
  }
  return (
    <div className="AddApplicationBox">
        <h1>Новая заявка:</h1>
      <input id="adress" placeholder='Адрес' type="text" />
      <input id="fio" placeholder='ФИО' type="text" />
      <input id="phone" placeholder='Телефон' type="tel" />
      <input id="datetime" placeholder='Дата и время' type="datetime-local" />
      <select id='uslugi'>
        <option defaultValue>Выберите услугу</option>
        <option>общий клининг</option>
        <option>генеральная уборка</option>
        <option>послестроительная уборка</option>
        <option>химчистка ковров и мебели</option>
      </select>
      <button id='send' onClick={App}>Оформить заявку</button>
    </div>
  );
}

export default AddApplicationBox;