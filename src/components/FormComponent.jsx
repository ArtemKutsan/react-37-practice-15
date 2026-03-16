import { useState, useCallback, useMemo } from 'react';

function FormComponent() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  // const handleChange = useCallback((value, setValue) => {
  //   console.log(value);
  //   setValue(value));
  // };
  const handleChange = useCallback((value, setValue) => {
    console.log(value);
    setValue(value);
  }, []);

  const symbolsCounter = useMemo(() => {
    return firstName.length + lastName.length + email.length;
  }, [firstName, lastName, email]);

  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input
        type="text"
        value={firstName}
        onChange={(event) => handleChange(event.target.value, setFirstName)}
      />
      <input
        type="text"
        value={lastName}
        onChange={(event) => handleChange(event.target.value, setLastName)}
      />
      <input
        type="email"
        value={email}
        onChange={(event) => handleChange(event.target.value, setEmail)}
      />
      <p>Общее количество символов: {symbolsCounter}</p>
    </form>
  );
}

export default FormComponent;
