import React, { useState } from 'react';

function App() {
  const [tytul, setTytul] = useState('');
  const [rodzaj, setRodzaj] = useState('');

  const obsluzDodawanie = (event) => {
    event.preventDefault();
    console.log(`tytul: ${tytul}; rodzaj: ${rodzaj}`);
  };

  return (
    <div className="container-fluid">
      <form onSubmit={obsluzDodawanie}>
        <div className="form-group mb-3">
          <label htmlFor="tytulFilmu" className="form-label">Tytuł filmu</label>
          <input
            type="text"
            className="form-control"
            id="tytulFilmu"
            value={tytul}
            onChange={(e) => setTytul(e.target.value)}
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="rodzajFilmu" className="form-label">Rodzaj</label>
          <select
            className="form-control form-select"
            id="rodzajFilmu"
            value={rodzaj}
            onChange={(e) => setRodzaj(e.target.value)}
          >
            <option value=""></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Dodaj
        </button>
      </form>
    </div>
  );
}

export default App;
