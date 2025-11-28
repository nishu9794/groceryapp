import React from 'react'
import Singup from './Singup'
import { useState } from 'react';
function Log() {
  const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState(''); // Only for sign-up
  
    const handleInputChange = (event) => {
      const { name, value } = event.target;
      if (name === 'username') {
        setUsername(value);
      } else if (name === 'password') {
        setPassword(value);
      } else if (name === 'email') {
        setEmail(value);
      }
    };
  
    const handleSubmit = (event) => {
      event.preventDefault();
      if (isLogin) {
        console.log('Logging in with:', { username, password });
        // In a real application, you'd send this data to your backend
      } else {
        console.log('Signing up with:', { username, email, password });
        // In a real application, you'd send this data to your backend
      }
      // Reset form fields after submission (optional)
      setUsername('');
      setPassword('');
      setEmail('');
    };
  
    const toggleAuthMode = () => {
      setIsLogin(!isLogin);
    };
  
  return (
    <div>

 
<dialog id="my_modal_2" className="modal">
  <div className="modal-box">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
    {/* <h1 className='text-center text-red-400 font-sans'> LOG IN</h1> <br />
   <form action="" className='text-center'>
<label htmlFor=""> Emial :-  </label> 
<input type="text"name='email'placeholder='email'  className='text-center border border-amber-50'/> <br /> <br /> 
<label htmlFor=""> password :-  </label> 
<input type="number"name='password' placeholder='enter password' className='text-center  border-amber-50' /> <br /> <br />
 <button className='bg-emerald-600 font-bold text-center rounded-2xl hover:bg-amber-200 hover:border-0 border-dotted'> login</button> <br /> <br />

 
   </form> */}


<div>
 




    <div  style={styles.container}>
      <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
      <form onSubmit={handleSubmit} style={styles.form} method='dialog'>
        <div style={styles.inputGroup}>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>
        {!isLogin && (
          <div style={styles.inputGroup}>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>
        )}
        <div style={styles.inputGroup}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>
        <button type="submit" style={styles.button}>
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
      <p style={styles.toggleText}>
        {isLogin ? "Don't have an account?" : 'Already have an account?'}
        <button type="button" onClick={toggleAuthMode} style={styles.toggleButton}>
          {isLogin ? 'Sign Up' : 'Login'}
        </button>
      </p>
    </div>
    
    </div>

   <div> 
    
    
              
 
    
   </div>
  </div>
</dialog>
    </div>)
}
    const styles = {
      container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        width: '300px',
        margin: '50px auto',
      },
      form: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
      },
      inputGroup: {
        marginBottom: '15px',
      },
      label: {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
      },
      input: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '3px',
        boxSizing: 'border-box',
      },
      button: {
        backgroundColor: '#007bff',
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '3px',
        cursor: 'pointer',
        fontSize: '16px',
      },
      toggleText: {
        marginTop: '15px',
        fontSize: '14px',
      },
      toggleButton: {
        backgroundColor: 'transparent',
        color: '#007bff',
        border: 'none',
        padding: '0',
        marginLeft: '5px',
        cursor: 'pointer',
        fontSize: '14px',
        textDecoration: 'underline',
      },
    };
  


export default Log