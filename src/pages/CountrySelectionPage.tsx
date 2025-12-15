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
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200 sm:p-10">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-600">Jurisdiction details</p>
            <h1 className="mt-2 text-3xl font-semibold">Step 3 · Select country & ID type</h1>
            <p className="text-sm text-slate-600">
              Choose where your entity operates so we can request the correct government identification.
            </p>
          </div>
          <Link to="/verify" className="text-sm text-slate-500 transition hover:text-slate-900">
            ← Back to OTP verification
          </Link>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200">
          <div>
            <label htmlFor="country-select" className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
              Country
            </label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={handleCountryChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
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
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-400'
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
            <div className="mt-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Upload {selectedLabel} image or PDF
              </p>
              <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm font-semibold text-slate-600 hover:border-slate-500">
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    setIdValue(file ? file.name : '')
                  }}
                />
                {idValue ? (
                  <>
                    <span className="text-slate-900">{idValue}</span>
                    <span className="text-xs text-slate-500">Click to replace file</span>
                  </>
                ) : (
                  <>
                    <span>Drop file here or click to browse</span>
                    <span className="text-xs text-slate-400">Accepted formats: JPG, PNG, PDF</span>
                  </>
                )}
              </label>
            </div>
          )}

          {selectedIdType && idValue && (
            <button
              type="button"
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200"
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

