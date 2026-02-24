import { useState } from 'react';

function AddUserForm({ onAddUser }) {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const hasEmptyField = Object.values(formValues).some((value) => !value.trim());
    if (hasEmptyField) {
      setErrorMessage('Please fill in Name, Email, and Phone before submitting.');
      return;
    }

    onAddUser(formValues);
    setFormValues({ name: '', email: '', phone: '' });
    setErrorMessage('');
  };

  return (
    <section className="form-panel">
      <h2>Add New User</h2>
      <form onSubmit={handleSubmit} className="add-user-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formValues.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formValues.email}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formValues.phone}
          onChange={handleChange}
        />
        <button type="submit">Add User</button>
      </form>
      {errorMessage && <p className="form-error">{errorMessage}</p>}
    </section>
  );
}

export default AddUserForm;
