import { Check, ChevronDown, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useSite } from '../../hooks/useSite'

export function SiteSelector() {
  const {
    sites,
    selectedSite,
    selectedSiteId,
    setSelectedSiteId,
    isLoadingSites,
    sitesError,
  } = useSite()

  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const label = isLoadingSites
    ? 'Loading sites...'
    : sitesError
      ? 'Sites unavailable'
      : selectedSite?.name || 'Select site'

  const disabled = isLoadingSites || sites.length === 0

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select site"
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
        <span className="max-w-44 truncate sm:max-w-60">{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && sites.length > 0 && (
        <div
          role="listbox"
          aria-label="Available sites"
          className="absolute left-0 z-50 mt-1.5 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg"
        >
          {sites.map((site) => {
            const isSelected = site.siteId === selectedSiteId
            return (
              <button
                key={site.siteId}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedSiteId(site.siteId)
                  setOpen(false)
                }}
                className={`flex w-full items-start justify-between gap-2 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-brand-50/70 text-brand-900'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900">
                    {site.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {site.city}, {site.country} · {site.zones.length}{' '}
                    {site.zones.length === 1 ? 'zone' : 'zones'}
                  </p>
                </div>
                {isSelected && (
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
