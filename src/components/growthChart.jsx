import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'

const money = (v) => '₹' + Math.round(v).toLocaleString('en-IN')
const short = (v) => (v >= 10000000 ? `${(v / 10000000).toFixed(1)}Cr` : v >= 100000 ? `${(v / 100000).toFixed(0)}L` : v)

export const pieOf = (a, aName, b, bName) => [
  { name: aName, value: a },
  { name: bName, value: b },
]

function Charts({ data, pie, aLabel = 'Invested', bLabel = 'Value', pieColors = ['#94a3b8', '#34d399'] }) {
  const pieOk = pie && pie.every((p) => Number.isFinite(p.value) && p.value >= 0) && pie.some((p) => p.value > 0)
  return (
    <>
      {data && data.length > 0 && (
        <div className="h-64 mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="year" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" tickFormatter={short} />
              <Tooltip formatter={money} />
              <Legend />
              <Line type="monotone" dataKey="invested" name={aLabel} stroke="#94a3b8" dot={false} />
              <Line type="monotone" dataKey="value" name={bLabel} stroke="#34d399" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      {pieOk && (
        <div className="h-64 mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pie} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}
                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}>
                {pie.map((p, i) => <Cell key={p.name} fill={pieColors[i]} />)}
              </Pie>
              <Tooltip formatter={money} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </>
  )
}

export default Charts