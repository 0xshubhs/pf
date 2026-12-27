import { renderToBuffer } from '@react-pdf/renderer'
import RESUME from '@/data/resume'
import ResumeDocument from '@/resume/document'

export const dynamic = 'force-static'

export async function GET() {
  const pdf = await renderToBuffer(<ResumeDocument resume={RESUME} />)
  const pages = pdf.toString('latin1').match(/\/Type \/Page\b/g)?.length ?? 0

  if (pages !== 1) {
    throw new Error(
      `Resume is ${pages} pages long. Shorten src/data/resume.ts until it fits on one page.`,
    )
  }

  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${RESUME.name.replace(/\s+/g, '_')}_Resume.pdf"`,
    },
  })
}
