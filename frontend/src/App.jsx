import React, { useState, useEffect } from 'react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('form');
  const [people, setPeople] = useState([]);
  const [formData, setFormData] = useState({ full_name: '', email: '' });
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ message: '', type: '' });

  const API_URL = 'http://localhost:5001/api/people';

  const fetchPeople = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (Array.isArray(data)) {
        setPeople(data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.full_name.trim()) {
      setStatus({ message: "Full Name cannot be empty", type: 'error' });
      return;
    }
    if (!formData.email.trim()) {
      setStatus({ message: "Email cannot be empty", type: 'error' });
      return;
    }
    if (!emailRegex.test(formData.email)) {
      setStatus({ message: "Email must follow a valid format", type: 'error' });
      return;
    }

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.status === 201 || res.status === 200) {
        setStatus({ 
          message: editingId ? "Record updated successfully!" : "Registered successfully!", 
          type: 'success' 
        });
        setFormData({ full_name: '', email: '' });
        setEditingId(null);
        fetchPeople();
        setTimeout(() => { 
          setCurrentPage('list'); 
          setStatus({message:'', type:''}); 
        }, 1500);
      } else if (res.status === 409) {
        setStatus({ message: "Error: EMAIL_ALREADY_EXISTS", type: 'error' });
      } else {
        setStatus({ message: "A server error occurred.", type: 'error' });
      }
    } catch (err) {
      setStatus({ message: "Connection error.", type: 'error' });
    }
  };

  const startEdit = (person) => {
    setEditingId(person.id);
    setFormData({ full_name: person.full_name, email: person.email });
    setCurrentPage('form');
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) {
          fetchPeople();
        }
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  const styles = {
    app: { fontFamily: 'Inter, system-ui, sans-serif', color: '#1e293b', backgroundColor: '#f8fafc', minHeight: '100vh' },
    nav: { display: 'flex', justifyContent: 'center', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', sticky: 'top', zIndex: 10 },
    navLink: (active) => ({
      padding: '24px 32px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '700',
      color: active ? '#4f46e5' : '#64748b',
      borderBottom: active ? '3px solid #4f46e5' : '3px solid transparent',
      transition: 'all 0.2s ease',
      textTransform: 'uppercase',
      letterSpacing: '0.025em'
    }),
    main: { maxWidth: '750px', margin: '40px auto', padding: '0 24px' },
    card: { backgroundColor: '#ffffff', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
    title: { fontSize: '26px', fontWeight: '800', marginBottom: '24px', color: '#0f172a', textAlign: 'center' },
    label: { display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px', color: '#4f46e5', letterSpacing: '0.05em' },
    input: { width: '100%', padding: '14px 18px', marginBottom: '24px', borderRadius: '10px', border: '2px solid #e2e8f0', boxSizing: 'border-box', fontSize: '15px', outline: 'none' },
    button: (type) => ({
      width: '100%',
      padding: '16px',
      backgroundColor: type === 'cancel' ? '#f1f5f9' : '#4f46e5',
      color: type === 'cancel' ? '#475569' : '#ffffff',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginTop: '8px'
    }),
    status: (type) => ({
      padding: '16px',
      marginTop: '24px',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: '600',
      textAlign: 'center',
      backgroundColor: type === 'error' ? '#fef2f2' : '#f0fdf4',
      color: type === 'error' ? '#b91c1c' : '#15803d',
      border: `1px solid ${type === 'error' ? '#fecaca' : '#bbf7d0'}`
    }),
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '16px 12px', fontSize: '11px', color: '#64748b', borderBottom: '2px solid #f1f5f9', textTransform: 'uppercase' },
    td: { padding: '16px 12px', fontSize: '14px', borderBottom: '1px solid #f1f5f9', color: '#334155' },
    actionBtn: (type) => ({
      padding: '8px 14px',
      fontSize: '11px',
      cursor: 'pointer',
      backgroundColor: type === 'delete' ? '#fff1f2' : '#f5f3ff',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '700',
      color: type === 'delete' ? '#e11d48' : '#4f46e5',
      marginRight: '8px',
      textTransform: 'uppercase'
    })
  };

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.navLink(currentPage === 'form')} onClick={() => {setCurrentPage('form'); setStatus({message:'', type:''}); setEditingId(null);}}>
          Registration Form
        </div>
        <div style={styles.navLink(currentPage === 'list')} onClick={() => {setCurrentPage('list'); fetchPeople(); setStatus({message:'', type:''});}}>
          People List
        </div>
      </nav>

      <main style={styles.main}>
        {currentPage === 'form' && (
          <div style={styles.card}>
            <h1 style={styles.title}>{editingId ? "Edit Person" : "Registration Form"}</h1>
            <form onSubmit={handleSubmit}>
              <label style={styles.label}>Full Name</label>
              <input 
                style={styles.input} 
                name="full_name" 
                value={formData.full_name} 
                onChange={handleInputChange} 
                placeholder="Name Surname" 
              />
              
              <label style={styles.label}>Email Address</label>
              <input 
                style={styles.input} 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                placeholder="name@example.com" 
              />
              
              <button type="submit" style={styles.button('submit')}>
                {editingId ? "Update Information" : "Register Now"}
              </button>
              
              {editingId && (
                <button type="button" style={styles.button('cancel')} onClick={() => {setEditingId(null); setFormData({full_name:'', email:''});}}>
                  Cancel
                </button>
              )}
            </form>
            {status.message && <div style={styles.status(status.type)}>{status.message}</div>}
          </div>
        )}

        {currentPage === 'list' && (
          <div style={styles.card}>
            <h1 style={styles.title}>People List</h1>
            <div style={{ overflowX: 'auto' }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Full Name</th>
                    <th style={styles.th}>Email Address</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {people.length > 0 ? people.map(p => (
                    <tr key={p.id}>
                      <td style={styles.td}><strong>{p.full_name}</strong></td>
                      <td style={styles.td}>{p.email}</td>
                      <td style={styles.td}>
                        <button style={styles.actionBtn('edit')} onClick={() => startEdit(p)}>Edit</button>
                        <button style={styles.actionBtn('delete')} onClick={() => handleDelete(p.id)}>Delete</button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="3" style={{ ...styles.td, textAlign: 'center', color: '#94a3b8', padding: '60px 0' }}>
                        No records found in the database.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;