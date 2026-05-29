import { useRef, useState } from 'react'
import { FiDownload, FiZoomIn, FiZoomOut, FiRefreshCw } from 'react-icons/fi'
import { useResume } from '../../context/ResumeContext'
import { useToast } from '../../context/ToastContext'
import { exportToPDF } from '../../utils/pdfExport'
import { validateResumeData } from '../../utils/helpers'
import ModernTemplate from '../templates/ModernTemplate'
import MinimalTemplate from '../templates/MinimalTemplate'
import ProfessionalTemplate from '../templates/ProfessionalTemplate'
import { Spinner } from '../ui/FormElements'

const templates = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
}

export default function ResumePreview() {
  const { resumeData, template, themeColor } = useResume()
  const toast = useToast()
  const previewRef = useRef(null)
  const [exporting, setExporting] = useState(false)
  const [zoom, setZoom] = useState(0.9)

  const TemplateComponent = templates[template] || ModernTemplate

  const handleExport = async () => {
    const { valid, errors } = validateResumeData(resumeData)
    if (!valid) {
      toast.error(errors[0])
      return
    }

    setExporting(true)
    try {
      // Temporarily render at full scale
      const el = previewRef.current
      const originalTransform = el.style.transform
      el.style.transform = 'none'
      await exportToPDF(el, resumeData.personal.fullName || 'resume')
      el.style.transform = originalTransform
      toast.success('Resume exported as PDF!')
    } catch (err) {
      toast.error(err.message || 'Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3
        border-b border-gray-100 dark:border-dark-500 flex-shrink-0">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoom(z => Math.max(0.35, z - 0.05))}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
            title="Zoom out"
          >
            <FiZoomOut className="text-sm" />
          </button>
          <span className="text-xs text-gray-500 dark:text-gray-400 w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(z => Math.min(1, z + 0.05))}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
            title="Zoom in"
          >
            <FiZoomIn className="text-sm" />
          </button>
          <button
            onClick={() => setZoom(0.6)}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
            title="Reset zoom"
          >
            <FiRefreshCw className="text-xs" />
          </button>
        </div>

        <button
          onClick={handleExport}
          disabled={exporting}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white
            bg-gradient-to-r from-primary-500 to-primary-600
            hover:from-primary-600 hover:to-primary-700
            disabled:opacity-60 disabled:cursor-not-allowed
            shadow-md hover:shadow-glow transition-all duration-200"
        >
          {exporting ? (
            <>
              <Spinner size="sm" className="text-white" />
              Exporting...
            </>
          ) : (
            <>
              <FiDownload className="text-sm" />
              Export PDF
            </>
          )}
        </button>
      </div>

      {/* Preview Area */}
      <div
        className="flex-1 overflow-auto bg-gray-100 dark:bg-dark-800 p-4"
        style={{ minHeight: 0 }}
      >
        <div
          className="origin-top-left transition-transform duration-200"
          style={{
            transform: `scale(${zoom})`,
            width: `${(1 / zoom) * 100}%`,
            transformOrigin: 'top center',
          }}
        >
          <div
            ref={previewRef}
            className="mx-auto shadow-2xl"
            style={{ width: '794px' }} // A4 width at 96dpi
          >
            <TemplateComponent
              data={resumeData}
              themeColor={themeColor}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
