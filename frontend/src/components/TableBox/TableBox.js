import React from 'react';
import './TableBox.css';
import Table from 'react-bootstrap/Table';

function TableBox({id, fio, adress, phone, uslugi, status}) {

  return (
    <div className="TableBox">
        <Table striped bordered hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>ФИО</th>
                <th>Адрес</th>
                <th>Номер телефона</th>
                <th>Типы услуг</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{id}</td>
                <td>{fio}</td>
                <td>{adress}</td>
                <td>{phone}</td>
                <td>{uslugi}</td>
                <td>{status}</td>
              </tr>
          </tbody>
        </Table>
    </div>
  );
}

export default TableBox;