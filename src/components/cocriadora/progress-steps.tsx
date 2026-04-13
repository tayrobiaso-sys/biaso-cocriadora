type ProgressStepsProps = {
  currentStep: number
}

const steps = ['Seus dados', 'Sua sugestão', 'Confirmação']

export function ProgressSteps({ currentStep }: ProgressStepsProps) {
  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6F47]">
          Etapas
        </p>
        <p className="text-sm text-[#5D4037]/70">
          Passo <strong>{currentStep + 1}</strong> de {steps.length}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {steps.map((label, index) => {
          const done = index < currentStep
          const active = index === currentStep

          return (
            <div key={label} className="flex flex-1 items-center gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition ${
                    done || active
                      ? 'bg-[#5D4037] text-white'
                      : 'bg-[#EFE3D7] text-[#8B6F47]'
                  }`}
                >
                  {index + 1}
                </div>

                <div className="hidden md:block">
                  <p
                    className={`text-sm font-medium ${
                      done || active ? 'text-[#5D4037]' : 'text-[#8B6F47]'
                    }`}
                  >
                    {label}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex-1">
                  <div className="h-[3px] rounded-full bg-[#EFE3D7]">
                    <div
                      className={`h-[3px] rounded-full transition-all ${
                        done ? 'w-full bg-[#5D4037]' : 'w-0 bg-[#5D4037]'
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}