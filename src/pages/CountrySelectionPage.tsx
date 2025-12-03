import { useState, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'

type Country = 'india' | 'usa'

const documentOptions: Record<Country, { value: string; label: string }[]> = {
  india: [
    { value: 'aadhar', label: 'Aadhaar' },
    { value: 'pan', label: 'PAN' },
    { value: 'passport', label: 'Passport' },
  ],
  usa: [
    { value: 'ssn', label: 'SSN' },
    { value: 'itin', label: 'ITIN' },
  ],
}

const CountrySelectionPage = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | ''>('')
  const [selectedIdType, setSelectedIdType] = useState('')
  const [idValue, setIdValue] = useState('')
  const [isChatOpen, setIsChatOpen] = useState(false)

  const currentOptions = selectedCountry ? documentOptions[selectedCountry] : []
  const selectedLabel =
    currentOptions.find((option) => option.value === selectedIdType)?.label ?? 'ID'

  const handleCountryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as Country | ''
    setSelectedCountry(value)
    setSelectedIdType('')
    setIdValue('')
  }

  const handleIdTypeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedIdType(event.target.value)
    setIdValue('')
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-blue-900/30">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-200">Jurisdiction details</p>
            <h1 className="mt-2 text-3xl font-semibold">Step 3 · Select country & ID type</h1>
            <p className="text-sm text-slate-400">
              Choose where your entity operates so we can request the correct government identification.
            </p>
          </div>
          <Link to="/verify" className="text-sm text-slate-400 transition hover:text-white">
            ← Back to OTP verification
          </Link>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-8">
          <div>
            <label htmlFor="country-select" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
              Country
            </label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={handleCountryChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
            >
              <option value="">Select country</option>
              <option value="india">India</option>
              <option value="usa">United States</option>
            </select>
          </div>

          {selectedCountry && (
            <div className="mt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Choose ID type</p>
              <div className="flex flex-wrap gap-4">
                {currentOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                      selectedIdType === option.value
                        ? 'border-emerald-300 bg-emerald-400/10 text-white'
                        : 'border-white/15 text-slate-300 hover:border-white/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="id-type"
                      value={option.value}
                      checked={selectedIdType === option.value}
                      onChange={handleIdTypeChange}
                      className="hidden"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {selectedIdType && (
            <div className="mt-6">
              <label htmlFor="id-value" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                {selectedLabel} number
              </label>
              <input
                id="id-value"
                type="text"
                value={idValue}
                onChange={(event) => setIdValue(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40"
                placeholder={`Enter ${selectedLabel} details`}
              />
            </div>
          )}

          {selectedIdType && idValue && (
            <button
              type="button"
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40"
            >
              Submit documentation
            </button>
          )}
        </div>
      </div>
      <FloatingChatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen((prev) => !prev)} />
    </div>
  )
}

export default CountrySelectionPage

