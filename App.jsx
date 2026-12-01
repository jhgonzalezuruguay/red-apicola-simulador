import React, { useState } from "react";

const PROJECT_CONFIG = {
  title: "Predicción de Cosecha Apícola en Uruguay",
  subtitle:
    "Modelo probabilístico Logit (MLE) basado en variables climáticas y manejo de apiario (n = 2.500 colmenas simuladas)",
  hypothesis:
    "Temperaturas templadas durante la floración, mayor cantidad de cuadros de cría iniciales y reinas jóvenes aumentan la probabilidad de lograr una cosecha alta (> 28 kg). Las precipitaciones siguen una curva en U invertida: tanto la sequía como el exceso de lluvia que impide el pecoreo reducen las probabilidades de éxito.",
  testSummary: {
    nTest: 500,
    modelScore: -108.33,
    baselineScore: -145.41,
    modelAvgScore: -0.2167,
    baselineAvgScore: -0.2908,
    predictedRate: "39.74%",
    observedRate: "37.40%",
  },
  subgroups: [
    { group: "Cítricos", predicted: "42.7%", observed: "39.0%" },
    { group: "Eucalipto", predicted: "43.1%", observed: "43.5%" },
    { group: "Pradera / Trébol", predicted: "35.5%", observed: "31.5%" },
  ],
};

const COEFFS = {
  intercept: -15.16,
  temp: 0.2274,
  rain: 0.05441,
  rainSq: -0.00008444,
  humidity: -0.007108,
  queenAge: -0.09863,
  broodFrames: 0.5581,
  bloom: {
    Citricos: 0,
    Eucalipto: 0.1437,
    Pradera_Trebol: -0.3709,
  },
};

function MetricCard({ label, value, detail }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 shadow-sm">
      <div className="text-sm font-medium text-amber-900/70">{label}</div>
      <div className="text-2xl font-bold text-amber-950 mt-1">{value}</div>
      {detail && <div className="text-xs text-amber-800/70 mt-1">{detail}</div>}
    </div>
  );
}

function SimulatorTab() {
  const [temp, setTemp] = useState(23.5);
  const [rain, setRain] = useState(320);
  const [humidity, setHumidity] = useState(72);
  const [queenAge, setQueenAge] = useState(10);
  const [broodFrames, setBroodFrames] = useState(6);
  const [bloom, setBloom] = useState("Eucalipto");

  const logit =
    COEFFS.intercept +
    COEFFS.temp * temp +
    COEFFS.rain * rain +
    COEFFS.rainSq * (rain * rain) +
    COEFFS.humidity * humidity +
    COEFFS.queenAge * queenAge +
    COEFFS.broodFrames * broodFrames +
    COEFFS.bloom[bloom];

  const prob = 1 / (1 + Math.exp(-logit));
  const probPct = (prob * 100).toFixed(1);

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Parámetros del Apiario y Clima
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo de Floración Principal
          </label>
          <select
            value={bloom}
            onChange={(e) => setBloom(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2 text-sm bg-white"
          >
            <option value="Eucalipto">Eucalipto</option>
            <option value="Citricos">Cítricos</option>
            <option value="Pradera_Trebol">Pradera / Trébol</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span>Temperatura Media en Floración</span>
            <span className="font-semibold">{temp} °C</span>
          </div>
          <input
            type="range"
            min="16"
            max="30"
            step="0.5"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span>Precipitaciones Acumuladas (Óptimo ~320 mm)</span>
            <span className="font-semibold">{rain} mm</span>
          </div>
          <input
            type="range"
            min="50"
            max="650"
            step="10"
            value={rain}
            onChange={(e) => setRain(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span>Humedad Relativa Media</span>
            <span className="font-semibold">{humidity}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="95"
            step="1"
            value={humidity}
            onChange={(e) => setHumidity(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span>Edad de la Reina</span>
            <span className="font-semibold">{queenAge} meses</span>
          </div>
          <input
            type="range"
            min="3"
            max="26"
            step="1"
            value={queenAge}
            onChange={(e) => setQueenAge(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span>Fortaleza Inicial (Cuadros con Cría)</span>
            <span className="font-semibold">{broodFrames} cuadros</span>
          </div>
          <input
            type="range"
            min="3"
            max="9"
            step="1"
            value={broodFrames}
            onChange={(e) => setBroodFrames(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center rounded-xl border border-amber-300 bg-amber-50 p-6 text-center shadow-sm">
        <span className="text-xs uppercase tracking-wider font-semibold text-amber-800">
          Probabilidad Estimada
        </span>
        <div className="text-5xl font-extrabold text-amber-600 my-4">
          {probPct}%
        </div>
        <p className="text-sm text-amber-950 font-medium">
          de superar los 28 kg por colmena en la temporada
        </p>
        <div className="mt-6 w-full bg-amber-200/60 rounded-full h-3 overflow-hidden">
          <div
            className="bg-amber-600 h-3 transition-all duration-200"
            style={{ width: `${probPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function OverviewTab({ config }) {
  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Hipótesis Previa y Diseño Experimental
        </h2>
        <p className="text-gray-700 leading-relaxed">{config.hypothesis}</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm text-sm text-gray-700 space-y-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Estructura de los Datos y Validación
        </h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Muestra total:</strong> 2.500 colmenas distribuidas en 125
            apiarios (20 colmenas por apiario).
          </li>
          <li>
            <strong>Partición agrupada por apiario:</strong> 80% entrenamiento
            (100 apiarios, n = 2.000) y 20% conjunto de prueba cerrado (25
            apiarios, n = 500) para evitar fuga de información climática.
          </li>
          <li>
            <strong>Estimación:</strong> Regresión logística ajustada mediante
            Maximum Likelihood Estimation (MLE) con término cuadrático en
            precipitaciones.
          </li>
        </ul>
      </div>
    </section>
  );
}

function TestEvaluationTab({ data, subgroups }) {
  const scoreGain = (data.modelScore - data.baselineScore).toFixed(2);

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          label="Puntaje Modelo (log10 L)"
          value={data.modelScore}
          detail={`Promedio: ${data.modelAvgScore} / colmena`}
        />
        <MetricCard
          label="Modelo Nulo (log10 L0)"
          value={data.baselineScore}
          detail={`Promedio: ${data.baselineAvgScore} / colmena`}
        />
        <MetricCard
          label="Ganancia vs. Modelo Nulo"
          value={`+${scoreGain}`}
          detail={`Locked Test Set (n = ${data.nTest}, 25 apiarios)`}
        />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-1">
          Calibración Global Fuera de Muestra
        </h3>
        <p className="text-gray-700">
          Tasa predicha por el modelo: <strong>{data.predictedRate}</strong> vs.
          Tasa real observada: <strong>{data.observedRate}</strong>
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-3">
          Calibración por Tipo de Floración (Test Set)
        </h3>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-600">
              <th className="py-2">Tipo de Floración</th>
              <th className="py-2">Predicho (%)</th>
              <th className="py-2">Observado (%)</th>
            </tr>
          </thead>
          <tbody>
            {subgroups.map((row) => (
              <tr key={row.group} className="border-b border-gray-100 last:border-b-0">
                <td className="py-2 font-medium text-gray-900">{row.group}</td>
                <td className="py-2 text-gray-700">{row.predicted}</td>
                <td className="py-2 text-gray-700">{row.observed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("simulator");

  return (
    <main className="min-h-screen bg-stone-50 text-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="space-y-1 border-b border-stone-200 pb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            Red Apícola · Prototipo Analítico
          </span>
          <h1 className="text-3xl font-bold text-stone-900">
            {PROJECT_CONFIG.title}
          </h1>
          <p className="text-stone-600 text-sm">{PROJECT_CONFIG.subtitle}</p>
        </header>

        <nav className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("simulator")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === "simulator"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
            }`}
          >
            Simulador Interactivo
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === "overview"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
            }`}
          >
            Hipótesis y Metodología
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("evaluation")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === "evaluation"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
            }`}
          >
            Evaluación Locked Test Set
          </button>
        </nav>

        {activeTab === "simulator" && <SimulatorTab />}
        {activeTab === "overview" && <OverviewTab config={PROJECT_CONFIG} />}
        {activeTab === "evaluation" && (
          <TestEvaluationTab
            data={PROJECT_CONFIG.testSummary}
            subgroups={PROJECT_CONFIG.subgroups}
          />
        )}
      </div>
    </main>
  );
}
