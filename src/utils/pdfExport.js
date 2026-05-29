import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

/**
 * Export a DOM element as a PDF file.
 * @param {HTMLElement} element - The DOM element to capture
 * @param {string} filename - Output filename (without .pdf)
 */
export async function exportToPDF(element, filename = 'resume') {
  if (!element) throw new Error('No element provided for PDF export')

  // Temporarily force light mode styles for clean export
  const originalBg = element.style.background
  element.style.background = 'white'

  try {
    const canvas = await html2canvas(element, {
      scale: 2,           // Retina quality
      useCORS: true,      // Handle cross-origin images
      logging: false,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
    })

    // A4 dimensions in mm
    const A4_WIDTH = 210
    const A4_HEIGHT = 297

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const imgData = canvas.toDataURL('image/png', 1.0)
    const imgWidth = A4_WIDTH
    const imgHeight = (canvas.height * A4_WIDTH) / canvas.width

    let yOffset = 0
    let remainingHeight = imgHeight

    // Handle multi-page resumes
    while (remainingHeight > 0) {
      if (yOffset > 0) pdf.addPage()

      pdf.addImage(
        imgData,
        'PNG',
        0,
        -yOffset,
        imgWidth,
        imgHeight,
        '',
        'FAST'
      )

      yOffset += A4_HEIGHT
      remainingHeight -= A4_HEIGHT
    }

    pdf.save(`${filename}.pdf`)
  } finally {
    element.style.background = originalBg
  }
}
