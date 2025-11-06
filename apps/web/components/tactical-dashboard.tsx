"use client"

import type React from "react"
import { useState, useMemo, useRef } from "react"
import { Menu, Plus, Minus } from "lucide-react"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { QuadrantKey, ExpandedState } from "./types"

export function TacticalDashboard() {
  const [expanded, setExpanded] = useState<ExpandedState>({})
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Find which quadrant is currently expanded
  const expandedQuadrant = Object.entries(expanded).find(([, isExpanded]) => isExpanded)?.[0] as QuadrantKey | undefined

  const gridStyles = useMemo(() => {
    if (!expandedQuadrant) {
      return {
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "1fr 1fr",
      }
    }

    const isLeft = expandedQuadrant === "proximity" || expandedQuadrant === "liquidity"
    const isTop = expandedQuadrant === "proximity" || expandedQuadrant === "volume"

    return {
      gridTemplateColumns: isLeft ? "2fr 1fr" : "1fr 2fr",
      gridTemplateRows: isTop ? "2fr 1fr" : "1fr 2fr",
    }
  }, [expandedQuadrant])

  const handleQuadrantClick = (quadrant: QuadrantKey) => {
    setExpanded((prev) => {
      if (prev[quadrant]) {
        return {}
      }
      return { [quadrant]: true }
    })
  }

  const handleToggleClick = (e: React.MouseEvent, quadrant: QuadrantKey) => {
    e.stopPropagation()
    handleQuadrantClick(quadrant)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe && activeIndex < 4) {
      setActiveIndex(activeIndex + 1)
    }
    if (isRightSwipe && activeIndex > 0) {
      setActiveIndex(activeIndex - 1)
    }

    setTouchStart(null)
    setTouchEnd(null)
  }

  const handleDotClick = (index: number) => {
    setActiveIndex(index)
    setMenuOpen(false)
  }

  const handleMenuItemClick = (index: number) => {
    setActiveIndex(index)
    setMenuOpen(false)
  }

  const quadrants: {
    key: QuadrantKey
    title: string
    description: string
    details: string[]
  }[] = [
    {
      key: "proximity",
      title: "proximity",
      description: "Distance metrics to liquidation threshold",
      details: ["Current Distance: 2.4x", "Safe Zone: > 1.5x", "Warning Zone: 1.2x - 1.5x", "Critical Zone: < 1.2x"],
    },
    {
      key: "volume",
      title: "volume",
      description: "Trading volume and transaction metrics",
      details: ["24h Volume: $2.3M", "Buy Volume: $1.4M", "Sell Volume: $900k", "Volume Ratio: 1.56:1"],
    },
    {
      key: "liquidity",
      title: "liquidity",
      description: "Pool depth and liquidity availability",
      details: ["Pool Depth: $5.2M", "Slippage (1%): $23.4k", "Depth Ratio: 2.1:1", "Active Pairs: 12"],
    },
    {
      key: "risk",
      title: "risk",
      description: "Risk metrics and exposure assessment",
      details: ["Risk Score: 34/100", "Volatility: 12.4%", "Correlation: 0.82", "Max Drawdown: 18%"],
    },
  ]

  const slides = [
    { id: "radar", label: "RADAR" },
    { id: "tl", label: "PANEL 1" },
    { id: "tr", label: "PANEL 2" },
    { id: "bl", label: "PANEL 3" },
    { id: "br", label: "PANEL 4" },
  ]

  return (
    <TooltipProvider>
      {/* DESKTOP LAYOUT - Hidden on tablets/mobile */}
      <div className="hidden lg:flex min-h-screen bg-background p-2">
        {/* Left Panel */}
        <div className="w-70 flex flex-col gap-3 mr-3">
          <CornerPanel title="radar">
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground">System Status</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Health</span>
                  <span className="text-xs font-medium text-foreground">98.2%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Uptime</span>
                  <span className="text-xs font-medium text-foreground">99.9%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1" />
              </div>
            </div>
          </CornerPanel>

          <CornerPanel title="squads" className="flex-1">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Alpha Team: 3 active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary/60" />
                <span>Beta Team: 2 active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary/40" />
                <span>Gamma Team: 1 active</span>
              </div>
            </div>
          </CornerPanel>
        </div>

        {/* Center Grid with Quadrants */}
        <div className="flex-1 grid gap-3 min-w-0" style={gridStyles as React.CSSProperties}>
          {quadrants.map((quadrant) => (
            <QuadrantPanel
              key={quadrant.key}
              title={quadrant.title}
              description={quadrant.description}
              details={quadrant.details}
              isExpanded={expanded[quadrant.key] || false}
              onClick={() => handleQuadrantClick(quadrant.key)}
              onToggle={(e) => handleToggleClick(e, quadrant.key)}
            />
          ))}
        </div>

        {/* Right Panel */}
        <div className="w-70 flex flex-col gap-3 ml-3">
          <CornerPanel title="feed">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="pb-2 border-b border-border/40">
                <div className="font-medium text-foreground text-xs mb-1">Market Alert</div>
                <div>Volume spike detected +24%</div>
              </div>
              <div className="pb-2 border-b border-border/40">
                <div className="font-medium text-foreground text-xs mb-1">Liquidity Update</div>
                <div>Pool depth increased to $5.2M</div>
              </div>
              <div>
                <div className="font-medium text-foreground text-xs mb-1">Risk Notice</div>
                <div>Volatility within normal ranges</div>
              </div>
            </div>
          </CornerPanel>

          <CornerPanel title="positions" className="flex-1">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between items-center pb-2 border-b border-border/40">
                <span>Long Position</span>
                <span className="text-foreground font-medium">$1.2M</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-border/40">
                <span>Short Position</span>
                <span className="text-foreground font-medium">$800k</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Net Exposure</span>
                <span className="text-foreground font-medium">$400k</span>
              </div>
            </div>
          </CornerPanel>
        </div>
      </div>

      {/* MOBILE & TABLET LAYOUT - Carousel with swipe */}
      <div className="lg:hidden min-h-screen bg-background flex flex-col relative overflow-hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="absolute top-2 left-2 z-40 p-2 rounded text-[#00FF00] hover:bg-[#00FF00]/10 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-30" onClick={() => setMenuOpen(false)} />
            <div className="absolute top-14 left-2 bg-[#0A0A0A] border border-[#00FF00] rounded z-40 min-w-[200px]">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => handleMenuItemClick(idx)}
                  className={`w-full px-4 py-3 font-mono text-sm uppercase tracking-wider transition-colors ${
                    activeIndex === idx ? "bg-[#00FF00] text-black" : "text-[#00FF00] hover:bg-[#00FF00]/20"
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          </>
        )}

        <div
          ref={carouselRef}
          className="flex-1 flex overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slide 0: Radar with Quadrants */}
          <div
            className="min-w-full h-full flex-shrink-0 p-2 overflow-auto transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            <div className="grid grid-cols-2 gap-3 h-full">
              {quadrants.map((quadrant) => (
                <QuadrantPanel
                  key={quadrant.key}
                  title={quadrant.title}
                  description={quadrant.description}
                  details={quadrant.details}
                  isExpanded={expanded[quadrant.key] || false}
                  onClick={() => handleQuadrantClick(quadrant.key)}
                  onToggle={(e) => handleToggleClick(e, quadrant.key)}
                />
              ))}
            </div>
          </div>

          {/* Slide 1: Panel 1 (Radar) */}
          <div
            className="min-w-full h-full flex-shrink-0 p-2 overflow-auto transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            <CornerPanel title="radar">
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground">System Status</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Health</span>
                    <span className="text-xs font-medium text-foreground">98.2%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Uptime</span>
                    <span className="text-xs font-medium text-foreground">99.9%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1" />
                </div>
              </div>
            </CornerPanel>
          </div>

          {/* Slide 2: Panel 2 (Feed) */}
          <div
            className="min-w-full h-full flex-shrink-0 p-2 overflow-auto transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            <CornerPanel title="feed">
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="pb-2 border-b border-border/40">
                  <div className="font-medium text-foreground text-xs mb-1">Market Alert</div>
                  <div>Volume spike detected +24%</div>
                </div>
                <div className="pb-2 border-b border-border/40">
                  <div className="font-medium text-foreground text-xs mb-1">Liquidity Update</div>
                  <div>Pool depth increased to $5.2M</div>
                </div>
                <div>
                  <div className="font-medium text-foreground text-xs mb-1">Risk Notice</div>
                  <div>Volatility within normal ranges</div>
                </div>
              </div>
            </CornerPanel>
          </div>

          {/* Slide 3: Panel 3 (Squads) */}
          <div
            className="min-w-full h-full flex-shrink-0 p-2 overflow-auto transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            <CornerPanel title="squads">
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Alpha Team: 3 active</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary/60" />
                  <span>Beta Team: 2 active</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary/40" />
                  <span>Gamma Team: 1 active</span>
                </div>
              </div>
            </CornerPanel>
          </div>

          {/* Slide 4: Panel 4 (Positions) */}
          <div
            className="min-w-full h-full flex-shrink-0 p-2 overflow-auto transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            <CornerPanel title="positions">
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between items-center pb-2 border-b border-border/40">
                  <span>Long Position</span>
                  <span className="text-foreground font-medium">$1.2M</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-border/40">
                  <span>Short Position</span>
                  <span className="text-foreground font-medium">$800k</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Net Exposure</span>
                  <span className="text-foreground font-medium">$400k</span>
                </div>
              </div>
            </CornerPanel>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`rounded-full transition-all ${
                activeIndex === idx ? "w-4 h-2 bg-[#00FF00]" : "w-2 h-2 bg-[#00FF00]/30 hover:bg-[#00FF00]/50"
              }`}
            />
          ))}
        </div>
      </div>
    </TooltipProvider>
  )
}

interface CornerPanelProps {
  title: string
  children: React.ReactNode
  className?: string
}

function CornerPanel({ title, children, className = "" }: CornerPanelProps) {
  return (
    <div className={`bg-card border border-border/40 rounded-lg p-4 ${className}`}>
      <div className="text-xs font-medium text-foreground uppercase tracking-wide mb-4">{title}</div>
      <div className="text-xs text-muted-foreground">{children}</div>
    </div>
  )
}

interface QuadrantPanelProps {
  title: string
  description: string
  details: string[]
  isExpanded: boolean
  onClick: () => void
  onToggle: (e: React.MouseEvent) => void
}

function QuadrantPanel({ title, description, details, isExpanded, onClick, onToggle }: QuadrantPanelProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-card border border-border/40 rounded-xl overflow-hidden transition-all duration-300 ease-out cursor-pointer
          ${isExpanded ? "shadow-md ring-2 ring-primary/10" : "shadow-sm hover:bg-accent/5"}`}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-border/40 flex items-center justify-between">
        <div
          className={`font-medium transition-colors ${
            isExpanded ? "text-foreground text-base" : "text-muted-foreground text-sm"
          }`}
        >
          {title}
        </div>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onToggle}
                className="p-2 rounded-md hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
              >
                {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <div className="px-3 py-1.5 text-xs bg-popover text-popover-foreground rounded-md border border-border shadow-md">
                {isExpanded ? "Collapse" : "Expand"}
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Content */}
      <div className="px-6 py-4 overflow-auto">
        {!isExpanded ? (
          <div className="text-xs text-muted-foreground line-clamp-2">{description}</div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-foreground font-medium">{description}</div>
            <div className="space-y-2">
              {details.map((detail, idx) => (
                <div
                  key={idx}
                  className="text-xs text-muted-foreground flex justify-between items-center py-1 px-2 bg-muted/20 rounded"
                >
                  <span>{detail.split(":")[0]}</span>
                  <span className="text-foreground font-medium">{detail.split(":")[1]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
