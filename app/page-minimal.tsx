'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { EnhancedCard } from '@/components/enhanced-card'
import { ThemeToggle } from '@/components/theme-toggle'
import { toast } from 'sonner'

export default function MinimalPage() {
  const [theme, setTheme] = useState('dark')

  const handleTest = () => {
    toast.success('Components are working!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
            Citation Machine Pro
          </h1>
          <ThemeToggle />
        </motion.div>

        {/* Test Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <EnhancedCard className="p-8 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer"
              onClick={handleTest}
            >
              <h2 className="text-xl font-semibold mb-4">Sophisticated Design Test</h2>
              <p className="text-muted-foreground mb-6">
                If you can see this with smooth animations and gradient effects, 
                the sophisticated design is working correctly!
              </p>
              <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                Test Components
              </button>
            </motion.div>
          </EnhancedCard>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          <EnhancedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-xl">🎨</span>
            </div>
            <h3 className="font-semibold mb-2">Gradient Design</h3>
            <p className="text-sm text-muted-foreground">Indigo to purple to cyan gradients</p>
          </EnhancedCard>
          
          <EnhancedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-xl">🌙</span>
            </div>
            <h3 className="font-semibold mb-2">Theme Toggle</h3>
            <p className="text-sm text-muted-foreground">Dark/light mode support</p>
          </EnhancedCard>
          
          <EnhancedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-xl">✨</span>
            </div>
            <h3 className="font-semibold mb-2">Animations</h3>
            <p className="text-sm text-muted-foreground">Framer Motion effects</p>
          </EnhancedCard>
        </motion.div>
      </div>
    </div>
  )
}