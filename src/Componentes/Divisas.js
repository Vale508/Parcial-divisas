import React from 'react';
import ReactECharts from 'echarts-for-react';
import '../Css/app.css';

function Divisas({
  monedas,
  monedaBase,
  setMonedaBase,
  monedaDestino,
  setMonedaDestino,
  cantidad,
  setCantidad,
  fechaInicio,
  setFechaInicio,
  fechaFin,
  setFechaFin,
  resultadoConversion,
  datosHistoricos,
  cargando
}) {
  const option = {
    title: {
      text: 'Step Line con Datos Históricos'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['Step Start', 'Step Middle', 'Step End']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      containLabel: true
    },
    toolbox: {
      feature: {
        saveAsImage: {}
      }
    },
    xAxis: {
      type: 'category',
      data: datosHistoricos.fechas.length > 0 ? datosHistoricos.fechas : ['Sin datos'],
      axisLabel: {
        rotate: 45,
        interval: 7
      }
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Step Start',
        type: 'line',
        step: 'start',
        data: datosHistoricos.tasas.length > 0 ? datosHistoricos.tasas : []
      },
      {
        name: 'Step Middle',
        type: 'line',
        step: 'middle',
        data: datosHistoricos.tasas.length > 0 ? datosHistoricos.tasas : []
      },
      {
        name: 'Step End',
        type: 'line',
        step: 'end',
        data: datosHistoricos.tasas.length > 0 ? datosHistoricos.tasas : []
      }
    ]
  };

  return (
    <div className="app-container">
      <h1>Convertidor de Divisas + Gráfico Histórico</h1>

      <div className="form-group">
        <label>
          Cantidad:{' '}
          <input
            type="number"
            min="0"
            value={cantidad}
            onChange={e => setCantidad(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="form-group">
        <label>
          Moneda base:{' '}
          <select value={monedaBase} onChange={e => setMonedaBase(e.target.value)}>
            {Object.keys(monedas).map(cur => (
              <option key={cur} value={cur}>
                {cur} - {monedas[cur]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Moneda destino:{' '}
          <select value={monedaDestino} onChange={e => setMonedaDestino(e.target.value)}>
            {Object.keys(monedas).map(cur => (
              <option key={cur} value={cur}>
                {cur} - {monedas[cur]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-group">
        <label>
          Desde:{' '}
          <input
            type="date"
            value={fechaInicio}
            max={fechaFin}
            onChange={e => setFechaInicio(e.target.value)}
          />
        </label>

        <label>
          Hasta:{' '}
          <input
            type="date"
            value={fechaFin}
            min={fechaInicio}
            max={new Date().toISOString().slice(0, 10)}
            onChange={e => setFechaFin(e.target.value)}
          />
        </label>
      </div>

      <div className="resultado">
        <strong>Resultado:</strong>{' '}
        {cargando ? 'Cargando...' : resultadoConversion ? resultadoConversion.toFixed(4) : '--'}
      </div>

      <h2>Gráfico Step Line con Datos Históricos</h2>
      <div className="chart-container">
        <ReactECharts option={option} style={{ height: '100%' }} />
      </div>
    </div>
  );
}

export default Divisas;
