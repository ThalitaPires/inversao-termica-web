'use client'

import { useState } from 'react'
import axios from 'axios'
import InversionChart from '../components/InversionChart'
import { motion, AnimatePresence } from 'framer-motion'

type Point = {
  hour: string
  surface: number
  altitude: number
}

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null)
  const [data, setData] = useState<Point[] | null>(null)
  const [inversion, setInversion] = useState<boolean | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)

  const getLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocalização não suportada pelo navegador.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude
        const lon = position.coords.longitude
        setLocation({ lat, lon })
        setErrorMsg(null)

        try {
          const response = await axios.post('https://sua-api-kelly.com', {
            latitude: lat,
            longitude: lon,
          })

          setData(response.data.data)
          setInversion(response.data.inversion)
        } catch (error) {
          console.error('Erro ao buscar dados da API:', error)

          // MOCK temporário caso a API falhe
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
      },
      (error) => {
        setErrorMsg('Permissão para acessar localização negada ou erro ao obter localização.')
        console.error(error)
      }
    )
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
          {errorMsg && <p className="text-red-500 mt-2">{errorMsg}</p>}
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

          <button
            className="bg-blue-600 mt-4 px-6 py-2 rounded"
            onClick={() => setShowModal(true)}
          >
            Saiba Mais
          </button>
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white text-black p-6 rounded max-w-md mx-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold mb-4">Mais Informações</h2>
              <p>
                A inversão térmica é um fenômeno meteorológico que pode afetar a qualidade do ar e a
                temperatura local. Durante este evento, a temperatura aumenta com a altitude, o que
                pode causar acúmulo de poluentes e problemas respiratórios.
              </p>
              <p className="mt-2">
                É importante monitorar esses dados para alertar a população sobre possíveis riscos e
                tomar medidas preventivas.
              </p>
              <button
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                onClick={() => setShowModal(false)}
              >
                Fechar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
