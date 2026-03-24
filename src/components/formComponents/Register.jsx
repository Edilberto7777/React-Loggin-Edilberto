import { useState } from 'react';
import './Register.css';

export const Register = ({ user }) => {

  return (
    <div className="register_container">
      <div className='register_title'>
        <h2>Registers:</h2>
        <hr />
      </div>
      <div className='register_container-list'>
        <ul>
          {user.map(u => <li key={ u.id }>{ u.user_name }</li>)}
        </ul>
      </div>
    </div>
  )
}