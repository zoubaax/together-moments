import { useEffect, useRef, useState } from 'react'
function Camera({ onCapture, reference }) {
  const video = useRef(null)
  const stream = useRef(null)
  const [error, setError] = useState(() =>
    !navigator.mediaDevices?.getUserMedia
      ? 'Camera unavailable. Upload a photo instead.'
      : '',
  )
  const [count, setCount] = useState(null)
  useEffect(() => {
    let active = true
    if (!navigator.mediaDevices?.getUserMedia) {
      return () => {
        active = false
      }
    }
    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 } },
        audio: false,
      })
      .then((media) => {
        if (!active) return media.getTracks().forEach((track) => track.stop())
        stream.current = media
        if (video.current) {
          video.current.srcObject = media
          video.current.play().catch(() => {})
        }
      })
      .catch(() =>
        setError('Camera unavailable. Allow access or upload a photo instead.'),
      )
    return () => {
      active = false
      stream.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])
  const capture = async () => {
    if (!video.current?.videoWidth)
      return setError('Camera is still starting. Try again in a moment.')
    for (let n = 3; n > 0; n--) {
      setCount(n)
      await new Promise((resolve) => setTimeout(resolve, 900))
    }
    setCount(null)
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 900
    const v = video.current
    const scale = Math.max(
      canvas.width / v.videoWidth,
      canvas.height / v.videoHeight,
    )
    const width = v.videoWidth * scale,
      height = v.videoHeight * scale
    const ctx = canvas.getContext('2d')
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(
      v,
      (canvas.width - width) / 2,
      (canvas.height - height) / 2,
      width,
      height,
    )
    onCapture(canvas.toDataURL('image/jpeg', 0.74))
  }
  const upload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/'))
      return setError('Choose an image file.')
    const img = new Image()
    img.onerror = () => {
      setError('Could not open that image. Choose another photo.')
      URL.revokeObjectURL(img.src)
    }
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 720
      canvas.height = 900
      const scale = Math.max(720 / img.width, 900 / img.height)
      const w = img.width * scale,
        h = img.height * scale
      canvas.getContext('2d').drawImage(img, (720 - w) / 2, (900 - h) / 2, w, h)
      onCapture(canvas.toDataURL('image/jpeg', 0.74))
      URL.revokeObjectURL(img.src)
    }
    img.src = URL.createObjectURL(file)
  }
  return (
    <div className="capture-area">
      <div className="camera-pair">
        {reference && (
          <div className="reference">
            <img src={reference} alt="Your partner's pose" />
            <span>Your partner's pose</span>
          </div>
        )}
        <div className="camera">
          <video
            ref={video}
            autoPlay
            playsInline
            muted
            aria-label="Your camera preview"
          />
          {count && <span className="countdown">{count}</span>}
          <span className="camera-label">You</span>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="camera-actions">
        <button className="primary" disabled={count !== null} onClick={capture}>
          Take photo
        </button>
        <label className="upload">
          Or upload a photo
          <input type="file" accept="image/*" onChange={upload} />
        </label>
      </div>
    </div>
  )
}

export default Camera
