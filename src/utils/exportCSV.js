function escapeCSV(value) {
  let text = String(value ?? '')

  // Prevent spreadsheet formula injection
  if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
    text = "'" + text
  }

  return `"${text.replace(/"/g, '""')}"`
}

export function exportCSV(rows, filename = 'security-logs.csv') {
  if (!rows.length) return

  const headers = Object.keys(rows[0])

  const content = [
    headers.map(escapeCSV).join(','),

    ...rows.map(row =>
      headers.map(header => escapeCSV(row[header])).join(',')
    )
  ].join('\r\n')

  const blob = new Blob(
    ['\uFEFF', content],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = filename

  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
