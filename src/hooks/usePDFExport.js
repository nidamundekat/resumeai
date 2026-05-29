import { useState, useCallback } from 'react'
import { exportToPDF } from '../utils/pdfExport'

/**
 * usePDFExport – encapsulates the PDF export flow with loading and error state.
 *
 * Usage:
 *   const { exporting, error, download } = usePDFExport()
 *   <button onClick={() => download(ref.current, 'my-resume')} disabled={exporting}>
 *     {exporting ? 'Exporting…' : 'Download PDF'}
 *   </button>
 */
export function usePDFExport() {
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState(null)

  const download = useCallback(async (element, filename = 'resume') => {
    if (!element) {
      setError('Preview element not found.')
      return
    }
    setExporting(true)
    setError(null)
    try {
      await exportToPDF(element, filename)
    } catch (err) {
      setError(err.message || 'PDF export failed.')
    } finally {
      setExporting(false)
    }
  }, [])

  return { exporting, error, download }
}
