async function downloadStrip(room) {
  const canvas = document.createElement('canvas'),
    ctx = canvas.getContext('2d')
  canvas.width = 1000
  canvas.height = room.template === 'postcard' ? 1330 : 1640
  ctx.fillStyle = room.template === 'postcard' ? '#eedbd0' : '#f7f0e8'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#352b2a'
  ctx.textAlign = 'center'
  ctx.font = 'italic 62px Georgia'
  ctx.fillText('together ♥', 500, 93)
  const top = 140,
    gap = 13,
    rowHeight = (canvas.height - 280 - gap * 3) / 4
  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const img = await load(j === 0 ? room.creator[i] : room.partner[i])
      const x = 48 + j * 459,
        y = top + i * (rowHeight + gap),
        w = 445,
        h = rowHeight
      const scale = Math.max(w / img.width, h / img.height),
        iw = img.width * scale,
        ih = img.height * scale
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w, h)
      ctx.clip()
      ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih)
      ctx.restore()
    }
  ctx.font = '30px Georgia'
  ctx.fillText(
    room.caption || 'little moments, forever memories',
    500,
    canvas.height - 53,
  )
  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = 'together-photo-strip.png'
  link.click()
}

export { downloadStrip }
