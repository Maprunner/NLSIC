;(() => {
  const drop = document.getElementById('drop')
  const summaryEl = document.getElementById('summary')
  const metaEl = document.getElementById('meta')
  const errorEl = document.getElementById('error')
  const cards = {
    37789: 'SI-Card 5',
    220562: 'SI-Card 5',
    300334: 'SI-Card 5',
    300335: 'SI-Card 5',
    300336: 'SI-Card 5',
    300337: 'SI-Card 5',
    300466: 'SI-Card 5',
    300468: 'SI-Card 5',
    300470: 'SI-Card 5',
    300471: 'SI-Card 5',
    300473: 'SI-Card 5',
    300474: 'SI-Card 5',
    300475: 'SI-Card 5',
    300476: 'SI-Card 5',
    300479: 'SI-Card 5',
    300480: 'SI-Card 5',
    300481: 'SI-Card 5',
    300483: 'SI-Card 5',
    300538: 'SI-Card 5',
    300539: 'SI-Card 5',
    331884: 'SI-Card 5',
    331885: 'SI-Card 5',
    331886: 'SI-Card 5',
    331887: 'SI-Card 5',
    331890: 'SI-Card 5',
    331891: 'SI-Card 5',
    331894: 'SI-Card 5',
    331896: 'SI-Card 5',
    331897: 'SI-Card 5',
    331902: 'SI-Card 5',
    331903: 'SI-Card 5',
    331904: 'SI-Card 5',
    331905: 'SI-Card 5',
    331906: 'SI-Card 5',
    331907: 'SI-Card 5',
    331908: 'SI-Card 5',
    331909: 'SI-Card 5',
    331910: 'SI-Card 5',
    331911: 'SI-Card 5',
    2023081: 'SI-Card 8',
    2023082: 'SI-Card 8',
    2023084: 'SI-Card 8',
    2023085: 'SI-Card 8',
    2023086: 'SI-Card 8',
    2023087: 'SI-Card 8',
    2023088: 'SI-Card 8',
    2023089: 'SI-Card 8',
    2023090: 'SI-Card 8',
    2023091: 'SI-Card 8',
    2023093: 'SI-Card 8',
    2023094: 'SI-Card 8',
    2023095: 'SI-Card 8',
    2023096: 'SI-Card 8',
    2023097: 'SI-Card 8',
    2023098: 'SI-Card 8',
    2023099: 'SI-Card 8',
    8009033: 'SIAC',
    8009034: 'SIAC',
    8009035: 'SIAC',
    8009036: 'SIAC',
    8009037: 'SIAC',
    8009038: 'SIAC',
    8009039: 'SIAC',
    8009040: 'SIAC',
    8009041: 'SIAC',
    8009042: 'SIAC',
    8009043: 'SIAC',
    8009044: 'SIAC',
    8009045: 'SIAC',
    8009046: 'SIAC',
    8009047: 'SIAC',
    8009048: 'SIAC',
    8009049: 'SIAC',
    8009050: 'SIAC',
    8009051: 'SIAC',
    8009052: 'SIAC',
    8711975: 'SIAC',
    8711976: 'SIAC',
    8711977: 'SIAC',
    8711978: 'SIAC',
    8711979: 'SIAC',
    8711980: 'SIAC',
    8711981: 'SIAC',
    8711982: 'SIAC',
    8711983: 'SIAC',
    8711984: 'SIAC',
    8711985: 'SIAC',
    8711986: 'SIAC',
    8711987: 'SIAC',
    8711988: 'SIAC',
    8711989: 'SIAC',
    8711990: 'SIAC',
    8711991: 'SIAC',
    8711992: 'SIAC',
    8711993: 'SIAC',
    8711994: 'SIAC',
    1401821: 'SI-Card 9',
    1401822: 'SI-Card 9',
    1401823: 'SI-Card 9',
    1401824: 'SI-Card 9',
    1401825: 'SI-Card 9',
    1401826: 'SI-Card 9',
    1401827: 'SI-Card 9',
    1401828: 'SI-Card 9',
    1401829: 'SI-Card 9',
    1401830: 'SI-Card 9',
    1425762: 'SI-Card 9',
    1425763: 'SI-Card 9',
    1425764: 'SI-Card 9',
    1425765: 'SI-Card 9',
    1425766: 'SI-Card 9',
    1425767: 'SI-Card 9',
    1425768: 'SI-Card 9',
    1425769: 'SI-Card 9',
    1425770: 'SI-Card 9',
    331820: 'SI-Card 5 HH',
    331821: 'SI-Card 5 HH',
    331822: 'SI-Card 5 HH',
    331823: 'SI-Card 5 HH',
    331824: 'SI-Card 5 HH',
    331825: 'SI-Card 5 HH',
    331826: 'SI-Card 5 HH',
    331827: 'SI-Card 5 HH',
    331828: 'SI-Card 5 HH',
    331829: 'SI-Card 5 HH',
    331830: 'SI-Card 5 HH',
    331831: 'SI-Card 5 HH',
    331832: 'SI-Card 5 HH',
    331833: 'SI-Card 5 HH',
    331834: 'SI-Card 5 HH',
    331835: 'SI-Card 5 HH',
    331836: 'SI-Card 5 HH',
    331837: 'SI-Card 5 HH',
    331838: 'SI-Card 5 HH',
    331839: 'SI-Card 5 HH',
    331840: 'SI-Card 5 HH',
    331841: 'SI-Card 5 HH',
    331842: 'SI-Card 5 HH',
  }

  function detectDelimiter(headerLine) {
    if (headerLine.indexOf(';') !== -1 && headerLine.indexOf('Chip') !== -1)
      return ';'
    if (headerLine.indexOf(',') !== -1) return ','
    return ';'
  }

  // numeric-aware comparator: sorts as numbers when possible, otherwise string-compare
  function numericCompare(a, b) {
    const na = Number(a)
    const nb = Number(b)
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb
    return String(a).localeCompare(String(b))
  }

  function parseCSV(text) {
    const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '')
    if (lines.length === 0) return { error: 'Empty file' }
    const delimiter = detectDelimiter(lines[0])
    const header = lines[0].split(delimiter).map((h) => h.trim())
    const chipIdx = header.indexOf('Chip')
    if (chipIdx === -1) return { error: 'No Chip column found in header' }

    const counts = {}
    const uniqueChips = new Set()
    const chipsByType = {}
    let rowsProcessed = 0

    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(delimiter)
      // skip lines with no content
      if (parts.length === 0) continue
      rowsProcessed++
      const chip = (parts[chipIdx] || '').trim()
      if (!chip) {
        counts['<BLANK>'] = (counts['<BLANK>'] || 0) + 1
        continue
      }
      uniqueChips.add(chip)
      const typ = cards.hasOwnProperty(chip) ? cards[chip] : '<UNKNOWN>'
      counts[typ] = (counts[typ] || 0) + 1
      // record observed chips per known type (exclude unknown)
      if (typ !== '<UNKNOWN>' && typ !== '<BLANK>') {
        if (!chipsByType[typ]) chipsByType[typ] = []
        chipsByType[typ].push(chip)
      }
    }

    return {
      counts,
      rowsProcessed,
      uniqueChipsCount: uniqueChips.size,
      chipsByType,
    }
  }

  function renderResult(res) {
    if (res.error) {
      errorEl.textContent = res.error
      summaryEl.innerHTML = ''
      metaEl.textContent = ''
      return
    }
    errorEl.textContent = ''
    // sort keys alphabetically, but put <BLANK> and <UNKNOWN> last
    const keys = Object.keys(res.counts).sort((a, b) => {
      const rank = (k) =>
        k === '<BLANK>' ? 'zzz_blank' : k === '<UNKNOWN>' ? 'zzz_unknown' : k
      return rank(a).localeCompare(rank(b))
    })

    let html =
      '<table><thead><tr><th>Card Type</th><th>Count</th><th>Cards</th></tr></thead><tbody>'
    for (const k of keys) {
      const display =
        k === '<UNKNOWN>' ? 'Not NLSIC' : k === '<BLANK>' ? 'Blank' : k
      // show comma-separated list of observed chips for known types only
      let cards = ''
      if (!(k === '<UNKNOWN>' || k === '<BLANK>')) {
        if (res.chipsByType && res.chipsByType[k]) {
          cards = res.chipsByType[k].slice().sort(numericCompare).join(', ')
        }
      }
      html += `<tr><td>${display}</td><td>${res.counts[k]}</td><td>${cards}</td></tr>`
    }
    html += '</tbody></table>'
    summaryEl.innerHTML = html
    metaEl.textContent = `Rows processed: ${res.rowsProcessed}; unique non-blank cards: ${res.uniqueChipsCount}`
  }

  function renderMasterList() {
    const el = document.getElementById('master-list')
    const rev = {}
    for (const chip in cards) {
      const typ = cards[chip] || '(no type)'
      if (!rev[typ]) rev[typ] = []
      rev[typ].push(chip)
    }
    const types = Object.keys(rev).sort((a, b) => a.localeCompare(b))
    if (types.length === 0) {
      el.textContent = 'No master data available.'
      return
    }
    let html = ''
    for (const t of types) {
      const chips = rev[t].slice().sort(numericCompare)
      html += `<details><summary>${t} (${chips.length})</summary><pre>${chips.join('\n')}</pre></details>`
    }
    el.innerHTML = html
  }

  function handleFile(f) {
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target.result
      const res = parseCSV(text)
      renderResult(res)
    }
    reader.onerror = () => {
      errorEl.textContent = 'Failed to read file'
    }
    reader.readAsText(f, 'utf-8')
  }

  drop.addEventListener('dragover', (e) => {
    e.preventDefault()
    drop.classList.add('dragover')
  })
  drop.addEventListener('dragleave', () => {
    drop.classList.remove('dragover')
  })
  drop.addEventListener('drop', (e) => {
    e.preventDefault()
    drop.classList.remove('dragover')
    const files = e.dataTransfer.files
    if (!files || files.length === 0) return
    handleFile(files[0])
  })

  // also support click-to-open
  drop.addEventListener('click', () => {
    const inp = document.createElement('input')
    inp.type = 'file'
    inp.accept = '.csv,text/csv'
    inp.onchange = () => {
      if (inp.files && inp.files[0]) handleFile(inp.files[0])
    }
    inp.click()
  })

  // render master mapping once on load
  try {
    renderMasterList()
  } catch (e) {
    /* ignore */
  }
})()
