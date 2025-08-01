// src/App.tsx
import { useState, useRef } from 'react';
import './App.css';
import { ContaBancaria } from './models/ContaBancaria';

function App() {
  const [valor, setValor] = useState(0);
  const [saldo, setSaldo] = useState(0);
  const [erro, setErro] = useState('');
  const contaRef = useRef(new ContaBancaria());

  const formatarReal = (valor: number) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const depositar = () => {
    try {
      contaRef.current.depositar(valor);
      setSaldo(contaRef.current.verSaldo());
      setErro('');
    } catch (e) {
      setErro((e as Error).message);
    }
  };

  const sacar = () => {
    try {
      contaRef.current.sacar(valor);
      setSaldo(contaRef.current.verSaldo());
      setErro('');
    } catch (e) {
      setErro((e as Error).message);
    }
  };

  return (
    <>
      <p>Saldo disponível: {formatarReal(saldo)}</p>
      <input
        type="number"
        value={valor}
        onChange={e => setValor(Number(e.target.value))}
      />
      <br />
      <button onClick={depositar}>Depositar</button>
      <button onClick={sacar}>Sacar</button>

      {erro && <p style={{ color: 'red' }}>{erro}</p>}
    </>
  );
}

export default App;