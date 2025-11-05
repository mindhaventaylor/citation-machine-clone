'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import React, { ReactNode } from 'react'

interface EnhancedCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
  animated?: boolean
  delay?: number
  gradient?: boolean
}

export function EnhancedCard({
  children,
  className,
  hover = true,
  glow = false,
  animated = true,
  delay = 0,
  gradient = false,
}: EnhancedCardProps) {
  const CardComponent = animated ? motion.div : 'div'
  const motionProps = animated ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.5,
      delay,
      ease: [0.4, 0, 0.2, 1],
    },
    whileHover: hover ? {
      y: -8,
      scale: 1.02,
      transition: { duration: 0.2 }
    } : undefined,
  } : {}

  return (
    <CardComponent
      {...motionProps}
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        gradient && 'bg-gradient-to-br from-card to-muted/20',
        glow && 'shadow-glow',
        hover && 'hover:shadow-lg hover:shadow-primary/20',
        'border-border/50 backdrop-blur-sm',
        className
      )}
    >
      {/* Animated gradient border for enhanced cards */}
      {gradient && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 p-[1px]">
          <div className="h-full w-full rounded-lg bg-card/80 backdrop-blur-sm" />
        </div>
      )}
      
      {/* Subtle animation overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 transition-opacity duration-300"
        whileHover={{ opacity: 1 }}
      />
      
      <div className="relative z-10">
        {children}
      </div>
    </CardComponent>
  )
}

interface FloatingCardProps extends EnhancedCardProps {
  floatSpeed?: number
}

export function FloatingCard({ floatSpeed = 3, ...props }: FloatingCardProps) {
  return (
    <EnhancedCard
      {...props}
      className={cn(
        'animate-float',
        props.className
      )}
      style={{
        animationDuration: `${floatSpeed}s`,
      }}
    />
  )
}