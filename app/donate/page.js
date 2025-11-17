'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import IziPayCheckoutForm from '@/components/donate/IziPayCheckoutForm'
import { DollarSign } from 'lucide-react'

export default function DonatePage() {
  const [amount, setAmount] = useState(25)
  const [email, setEmail] = useState('')
  const [formToken, setFormToken] = useState('')
  const [publicKey, setPublicKey] = useState('')
  const [orderId, setOrderId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const quickAmounts = [10, 25, 50, 100]

  const handleCreateFormToken = async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/create-formtoken', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount, email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al crear el pago')
      }

      setFormToken(data.formToken)
      setPublicKey(data.publicKey)
      setOrderId(data.orderId)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a8b9d] via-[#1e3a5f] to-[#2d1b4e] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <motion.div
        className="max-w-md w-full bg-background-dark/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/10 relative z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-4">
            <DollarSign className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Realizar un Pago
          </h1>

          <p className="text-gray-400">
            Completa tu pago de forma segura con IziPay
          </p>
        </motion.div>

        {!formToken ? (
          <div className="space-y-6">
            {/* Botones de cantidad rápida */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Cantidad sugerida
              </label>
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map((quickAmount) => (
                  <motion.button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount)}
                    className={`
                      py-2 px-3 rounded-lg font-semibold text-sm
                      border-2 transition-all duration-200
                      ${
                        amount === quickAmount
                          ? 'border-primary bg-primary/20 text-primary'
                          : 'border-white/20 text-gray-300 hover:border-primary/50'
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    S/ {quickAmount}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input de cantidad personalizada */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                O ingresa una cantidad personalizada
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">
                  S/
                </span>
                <input
                  type="number"
                  min="1"
                  max="999999"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  className="
                    w-full pl-14 pr-20 py-4 bg-white/5 border-2 border-white/10
                    rounded-lg text-white text-2xl font-bold
                    focus:border-primary focus:outline-none
                    transition-colors
                  "
                  placeholder="0.00"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  PEN
                </span>
              </div>
            </div>

            {/* Input de email (opcional) */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email (opcional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="
                  w-full px-4 py-3 bg-white/5 border-2 border-white/10
                  rounded-lg text-white
                  focus:border-primary focus:outline-none
                  transition-colors
                "
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            <motion.button
              onClick={handleCreateFormToken}
              disabled={isLoading || amount < 1}
              className={`
                w-full py-4 px-6 rounded-lg font-semibold text-lg
                bg-gradient-to-r from-primary to-secondary text-white
                hover:shadow-lg hover:shadow-primary/50
                transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Cargando...
                </span>
              ) : (
                'Continuar al Pago'
              )}
            </motion.button>

            <p className="text-center text-xs text-gray-500">
              Al continuar, cargaremos el formulario de pago seguro de IziPay
            </p>
          </div>
        ) : (
          <IziPayCheckoutForm
            amount={amount}
            formToken={formToken}
            publicKey={publicKey}
          />
        )}
      </motion.div>
    </div>
  )
}
