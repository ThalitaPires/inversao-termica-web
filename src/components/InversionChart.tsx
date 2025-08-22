'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts'

interface Point {
  hour: string
  surface: number
  altitude: number
}

export default function InversionChart({ data }: { data: Point[] }) {
  return (
    <div className="mt-4">
      <p className="text-sm text-center">Gráfico do dia</p>
      <ResponsiveContainer width={300} height={200}>
        <LineChart data={data}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <CartesianGrid strokeDasharray="3 3" />
          <Line type="monotone" dataKey="surface" stroke="#8884d8" />
          <Line type="monotone" dataKey="altitude" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
