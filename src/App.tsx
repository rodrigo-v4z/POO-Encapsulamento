import { useState, useRef } from 'react';
import './App.css';
import { ContaBancaria } from './models/ContaBancaria';

function App() {
  const [valor, setValor] = useState(0);
  const [_, forceUpdate] = useState(false); // Força atualização da tela
  const contaRef = useRef(new ContaBancaria());

  const conta = contaRef.current;

  return (
    <>
      <p>Saldo disponível: {conta.verSaldo()}</p>
      <input
        type="number"
        onChange={e => setValor(Number(e.target.value))}
      />
      <br />
      <button onClick={() => { conta.depositar(valor); forceUpdate(prev => !prev); }}>Depositar</button>
      <button onClick={() => { conta.sacar(valor); forceUpdate(prev => !prev); }}>Sacar</button>
    </>
  );
}

export default App;
