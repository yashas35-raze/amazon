import React, { useState } from 'react'
import Login from './Login';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function R() {
    

  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: '50px',
    },
    box: {
      width: '350px',
      border: '1px solid #ddd',
      padding: '20px',
      borderRadius: '4px',
      backgroundColor: 'white',
      fontFamily: 'Arial, sans-serif',
    },
    heading: {
      fontWeight: '400',
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      marginTop: '15px',
      marginBottom: '5px',
    },
    input: {
      width: '100%',
      padding: '8px',
      fontSize: '14px',
      border: '1px solid #a6a6a6',
      borderRadius: '3px',
    },
    button: {
      width: '100%',
      marginTop: '20px',
      padding: '10px',
      backgroundColor: '#f0c14b',
      border: '1px solid #a88734',
      borderRadius: '3px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    terms: {
      marginTop: '20px',
      fontSize: '12px',
      color: '#555',
    },
    link: {
      color: '#0066c0',
      textDecoration: 'none',
    }
  };


  const [enter,setEnter]=useState({
    name:'',
    email:'',
    password:'',
    confirmpassword:''

  })

  const navigate = useNavigate()


  const handlechange = (e)=>{
            setEnter({...enter,[e.target.name]:e.target.value})
            console.log({[e.target.name]:e.target.value})

  }
  

 const handleRegister = async () => {
    const { name, email, password, confirmpassword } = enter;

    if (!name || !email || !password || !confirmpassword) {
        alert("Please fill in all the fields before submitting");
        return;
    }

    if (password !== confirmpassword) {
        alert("Passwords do not match");
        return;
    }

    try {
        const res = await axios.post('http://localhost:5000/api/auth/register', {
            name,
            email,
            password
        });

        alert(res.data.msg);  // success message from backend
        navigate('/');        // redirect to login page
    } catch (err) {
        console.error(err);
        if (err.response && err.response.data && err.response.data.msg) {
            alert(err.response.data.msg);
        } else {
            alert('Registration failed. Please try again.');
        }
    }
}


  return (
    <div>
 <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.heading}>Create account</h2>

        <label style={styles.label}>Your name</label>
        <input  name='name' placeholder="First and last name" style={styles.input} onChange={handlechange} />

        <label style={styles.label}>Mobile number or email</label>
        <input name='email' placeholder="Enter mobile or email" style={styles.input} onChange={handlechange} />

        <label style={styles.label}>Password</label>
        <input  name='password' placeholder="At least 6 characters" style={styles.input}onChange={handlechange} />

        <label style={styles.label}>enter phone number</label>
        <input  name='confirmpassword' placeholder="Confirm password" style={styles.input} onChange={handlechange} />

        <button style={styles.button} onClick={handleRegister}>Continue</button>

        <Link to="..">  <p style={styles.help}><i className="fas fa-caret-right" ></i> Already have an account</p></Link>


        
      </div>
    </div>


    </div>
  )
}

