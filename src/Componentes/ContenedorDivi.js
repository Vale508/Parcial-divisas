import React, { useState, useEffect } from 'react';
import Divisas from './Divisas';

const API_BASE = 'https://api.frankfurter.app';

function ContenedorDivi() {
  const [monedas, setMonedas] = useState({});
  const [monedaBase, setMonedaBase] = useState('USD');
  const [monedaDestino, setMonedaDestino] = useState('EUR');
  const [cantidad, setCantidad] = useState(1);
  const [fechaInicio, setFechaInicio] = useState('2025-01-01');
  const [fechaFin, setFechaFin] = useState('2025-08-12');
  const [resultadoConversion, setResultadoConversion] = useState(null);
  const [datosHistoricos, setDatosHistoricos] = useState({ fechas: [], tasas: [] });
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/currencies`)
      .then(res => res.json())
      .then(data => setMonedas(data))
      .catch(err => console.error('Error al cargar las monedas', err));
  }, []);

  useEffect(() => {
    if (!monedaBase || !monedaDestino || !cantidad) return;
    if (monedaBase === monedaDestino) {
      setResultadoConversion(cantidad);
      return;
    }

    setCargando(true);
    fetch(`${API_BASE}/latest?amount=${cantidad}&from=${monedaBase}&to=${monedaDestino}`)
      .then(res => res.json())
      .then(data => {
        setResultadoConversion(data.rates[monedaDestino]);
      })
      .catch(err => console.error('Error al obtener la conversión', err))
      .finally(() => setCargando(false));
  }, [monedaBase, monedaDestino, cantidad]);

  useEffect(() => {
    if (!monedaBase || !monedaDestino || !fechaInicio || !fechaFin) return;
    if (monedaBase === monedaDestino) {
      const fechas = obtenerArrayFechas(fechaInicio, fechaFin);
      setDatosHistoricos({ fechas, tasas: Array(fechas.length).fill(1) });
      return;
    }
    setCargando(true);
    fetch(`${API_BASE}/${fechaInicio}..${fechaFin}?from=${monedaBase}&to=${monedaDestino}`)
      .then(res => res.json())
      .then(data => {
        const fechas = Object.keys(data.rates).sort();
        const tasas = fechas.map(fecha => data.rates[fecha][monedaDestino]);
        setDatosHistoricos({ fechas, tasas });
      })
      .catch(err => console.error('Error al obtener datos históricos', err))
      .finally(() => setCargando(false));
  }, [monedaBase, monedaDestino, fechaInicio, fechaFin]);

  function obtenerArrayFechas(inicio, fin) {
    const arreglo = [];
    let fecha = new Date(inicio);
    const fechaFinal = new Date(fin);
    while (fecha <= fechaFinal) {
      arreglo.push(fecha.toISOString().slice(0, 10));
      fecha.setDate(fecha.getDate() + 1);
    }
    return arreglo;
  }

  return (
    <Divisas
      monedas={monedas}
      monedaBase={monedaBase}
      setMonedaBase={setMonedaBase}
      monedaDestino={monedaDestino}
      setMonedaDestino={setMonedaDestino}
      cantidad={cantidad}
      setCantidad={setCantidad}
      fechaInicio={fechaInicio}
      setFechaInicio={setFechaInicio}
      fechaFin={fechaFin}
      setFechaFin={setFechaFin}
      resultadoConversion={resultadoConversion}
      datosHistoricos={datosHistoricos}
      cargando={cargando}
    />
  );
}

export default ContenedorDivi;
