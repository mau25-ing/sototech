'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, ArrowLeft, Download } from 'lucide-react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const [paymentIntent, setPaymentIntent] = useState(null)
  const [amount, setAmount] = useState(null)

  useEffect(() => {
    const paymentIntentId = searchParams.get('payment_intent')
    const paymentIntentClientSecret = searchParams.get('payment_intent_client_secret')

    if (paymentIntentId) {
      setPaymentIntent(paymentIntentId)

      // Opcional: Hacer una llamada al servidor para obtener detalles del pago
      // fetch(`/api/payment-details?payment_intent=${paymentIntentId}`)
      //   .then(res => res.json())
      //   .then(data => setAmount(data.amount))
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a8b9d] via-[#1e3a5f] to-[#2d1b4e] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <motion.div
        className="max-w-md w-full bg-background-dark/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/10 text-center relative z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 10 }}
          className="inline-block mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/20 rounded-full blur-xl" />
            <CheckCircle className="w-24 h-24 text-green-400 relative" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.h1
          className="text-3xl font-bold mb-4 text-white"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          ¡Pago Exitoso!
        </motion.h1>

        <motion.p
          className="text-gray-300 mb-8 leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Tu pago ha sido procesado correctamente. Gracias por tu confianza.
        </motion.p>

        {/* Payment Details */}
        {paymentIntent && (
          <motion.div
            className="p-6 bg-white/5 rounded-lg mb-8 border border-white/10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Estado:</span>
                <span className="text-green-400 font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Completado
                </span>
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="text-xs text-gray-500 mb-1">ID de Transacción</p>
                <p className="font-mono text-xs text-gray-300 break-all bg-black/20 p-2 rounded">
                  {paymentIntent}
                </p>
              </div>

              {amount && (
                <div className="border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Monto Pagado:</span>
                    <span className="text-2xl font-bold text-white">
                      S/ {amount.toFixed(2)} PEN
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Info Message */}
        <motion.div
          className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6 text-sm text-blue-200"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>
            Recibirás un correo de confirmación en los próximos minutos con los detalles de tu pago.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/" className="block">
            <motion.button
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ArrowLeft className="w-5 h-5" />
              Volver al Inicio
            </motion.button>
          </Link>

          <Link href="/donate" className="block">
            <button className="w-full px-6 py-3 bg-white/5 border border-white/10 rounded-lg font-medium text-gray-300 hover:bg-white/10 transition-all duration-300">
              Realizar Otro Pago
            </button>
          </Link>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          className="text-xs text-gray-500 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Protegido por IziPay 🔒
        </motion.p>
      </motion.div>
    </div>
  )
}

export default function DonateSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-[#1a8b9d] via-[#1e3a5f] to-[#2d1b4e] flex items-center justify-center">
          <div className="text-white">Cargando...</div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
