import { motion } from 'framer-motion'
import { PhoneScreen } from './PhoneScreen'

interface PhoneFrameProps {
  currentStep: number
  isMobile?: boolean
}

export function PhoneFrame({ currentStep, isMobile }: PhoneFrameProps) {
  return (
    <div className="flex flex-col items-center mt-15">
      <motion.div
        className={`relative ${isMobile ? 'w-[130px]' : 'w-[230px] md:w-[300px]'}`}
        animate={{ y: isMobile ? 0 : [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Phone frame */}
        <div
          className={`relative ${isMobile ? 'rounded-[19px]' : 'rounded-[44px]'} overflow-hidden p-[3px]`}
          style={{
            background: [
              'linear-gradient(145deg,',
              '  rgba(200,200,210,0.25) 0%,',
              '  rgba(140,140,160,0.15) 30%,',
              '  rgba(100,100,120,0.1) 50%,',
              '  rgba(160,160,180,0.2) 70%,',
              '  rgba(200,200,210,0.25) 100%',
              ')',
            ].join(''),
            boxShadow: [
              '0 0 0 1px rgba(255,255,255,0.06),',
              'inset 0 0 0 1px rgba(255,255,255,0.04),',
              '0 20px 60px rgba(0,0,0,0.5),',
              '0 0 30px rgba(59,130,246,0.04)',
            ].join(', '),
          }}
        >
          {/* Inner bezel */}
          <div
            className={`relative ${isMobile ? 'rounded-[18px]' : 'rounded-[41px]'} overflow-hidden`}
            style={{ backgroundColor: '#0a0a0a' }}
          >
            {/* Screen area */}
            <div className="relative" style={{ aspectRatio: '390 / 844' }}>
              {/* Screen content */}
              <div className="absolute inset-0 overflow-hidden rounded-[2px]" style={{ margin: '12px 0' }}>
                <PhoneScreen currentStep={currentStep} />
              </div>

              {/* Dynamic Island */}
              <div className={`absolute left-1/2 -translate-x-1/2 z-20 ${isMobile ? 'top-[4px]' : 'top-[10px]'}`}>
                <div
                  className={`relative flex items-center justify-center gap-3 px-3 ${isMobile ? 'w-[45px] h-[12px] rounded-[6px]' : 'w-[100px] h-[26px] rounded-[14px]'}`}
                  style={{
                    background: [
                      'linear-gradient(180deg,',
                      '  #0d0d0d 0%,',
                      '  #1a1a1a 100%',
                      ')',
                    ].join(''),
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03)',
                  }}
                >
                  {/* Camera lens */}
                  <div
                    className="w-[7px] h-[7px] rounded-full"
                    style={{
                      background: 'radial-gradient(circle, #1a1a4e 0%, #0a0a2e 60%, #050515 100%)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,255,0.1), 0 0 4px rgba(59,130,246,0.08)',
                    }}
                  />
                  {/* IR scanner */}
                  <div className="w-[4px] h-[4px] rounded-full bg-[#1a1a1a]" style={{ marginLeft: 6 }} />
                  {/* Sensor */}
                  <div className="w-[3px] h-[3px] rounded-full bg-[#1a1a1a]" style={{ marginLeft: 2 }} />
                </div>
              </div>

              {/* Side buttons */}
              <div className="absolute -right-[3px] top-[90px] w-[3px] h-[45px] bg-white/[0.03] rounded-r-sm" />
              <div className="absolute -right-[3px] top-[142px] w-[3px] h-[30px] bg-white/[0.03] rounded-r-sm" />
              <div className="absolute -left-[3px] top-[125px] w-[3px] h-[35px] bg-white/[0.02] rounded-l-sm" />

              {/* Bottom speaker grille */}
              <div
                className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[100px] h-[2px] rounded-full z-20"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)',
                }}
              />

              {/* Glass reflection */}
              <div
                className="absolute inset-0 pointer-events-none z-10 rounded-[2px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.01) 100%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Step dots */}
        <div className="mt-5 flex justify-center gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-[3px] rounded-full transition-all duration-500"
              style={{
                width: i === currentStep ? 24 : 8,
                background: i === currentStep
                  ? 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
                  : 'rgba(255,255,255,0.08)',
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
