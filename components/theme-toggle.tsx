'use client'

import { motion } from 'framer-motion'
import React from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className={cn(
        'relative overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm',
        'hover:bg-card hover:border-primary/50 transition-all duration-300',
        'shadow-sm hover:shadow-md'
      )}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: theme === 'dark' ? 180 : 0,
          scale: theme === 'dark' ? 0.8 : 1,
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="relative z-10"
      >
        {theme === 'dark' ? (
          <Sun className="h-4 w-4 text-yellow-500" />
        ) : (
          <Moon className="h-4 w-4 text-blue-600" />
        )}
      </motion.div>
      
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: theme === 'dark' 
            ? 'linear-gradient(135deg, #1e1b4b, #312e81, #4f46e5)' 
            : 'linear-gradient(135deg, #fef3c7, #fbbf24, #f59e0b)',
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ 
          x: theme === 'dark' ? '100%' : '-100%' 
        }}
        transition={{ 
          duration: 0.8, 
          delay: 0.2,
          repeat: Infinity,
          repeatDelay: 3
        }}
      />
    </Button>
  )
}