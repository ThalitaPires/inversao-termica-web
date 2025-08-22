'use client'

import { useState } from 'react'
import axios from 'axios'
import InversionChart from '../components/InversionChart'

type Point = {
  hour: string
  surface: number
  altitude: number
}

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null)
  const [data, setData] = useState<Point[] | null>(null)
  const [inversion, setInversion] = useState<boolean | null>(null)

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude
      const lon = position.coords.longitude
      setLocation({ lat, lon })

      try {
        // Troque pela URL da Kelly, se tiver
        const response = await axios.post('https://sua-api-kelly.com', {
          latitude: lat,
          longitude: lon,
        })

        setData(response.data.data)
        setInversion(response.data.inversion)
      } catch (error) {
        console.error('Erro ao buscar dados da API:', error)

        // MOCK temporário
        const response = {
          data: {
            data: [
              { hour: '06:00', surface: 10, altitude: 12 },
              { hour: '08:00', surface: 13, altitude: 11 },
              { hour: '10:00', surface: 16, altitude: 20 },
              { hour: '12:00', surface: 22, altitude: 25 },
              { hour: '14:00', surface: 28, altitude: 30 },
            ],
            inversion: Math.random() > 0.5,
          },
        }

        setData(response.data.data)
        setInversion(response.data.inversion)
      }
    })
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      {!data ? (
        <>
          <h1 className="text-2xl mb-4">Inversão Térmica</h1>
          <button
            onClick={getLocation}
            className="bg-blue-600 px-6 py-3 rounded font-semibold"
          >
            Obter Localização
          </button>
        </>
      ) : (
        <div className="text-center">
          <h1 className="text-2xl mb-4">Inversão Térmica</h1>
          {inversion ? (
            <div className="text-red-500 flex items-center justify-center gap-2">
              <span className="text-4xl">❗</span>
              <p>Atenção, inversão térmica</p>
            </div>
          ) : (
            <div className="text-green-500 flex items-center justify-center gap-2">
              <span className="text-4xl">✅</span>
              <p>Sem Inversão no dia de hoje</p>
            </div>
          )}

          <p className="text-sm mt-2">
            Lat: {location?.lat.toFixed(3)} | Lon: {location?.lon.toFixed(3)}
          </p>

          <InversionChart data={data} />

          <button className="bg-blue-600 mt-4 px-6 py-2 rounded">Saiba Mais</button>
        </div>
      )}
    </div>
  )
}
