import React, { useRef, useState } from 'react'

export async function captureFaceEmotion() {
  // In-browser detection using face-api.js. Only derived label is returned.
  const stream = await navigator.mediaDevices.getUserMedia({ video: true })
  const video = document.createElement('video')
  video.srcObject = stream
  await video.play()
  try {
    const { default: faceapi } = await import('face-api.js')
    // Expect models hosted at /models; swap to a CDN if desired
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
      faceapi.nets.faceExpressionNet.loadFromUri('/models')
    ])
    const detections = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions()
    const expressions = detections?.expressions || {}
    let top = { label: 'neutral', confidence: 0.8 }
    for (const [k, v] of Object.entries(expressions)) {
      if (v > (top.confidence || 0)) top = { label: k, confidence: Number(v) }
    }
    return top
  } finally {
    stream.getTracks().forEach(t => t.stop())
  }
}

export default function MoodInput({ onSubmit }) {
  const [text, setText] = useState('')
  const [emoji, setEmoji] = useState('')
  const [activity, setActivity] = useState('none')
  const [loading, setLoading] = useState(false)
  const [faceEmotion, setFaceEmotion] = useState('')
  const [showUpload, setShowUpload] = useState(false)
  const fileRef = useRef(null)

  const emojis = ['😀','😌','😢','😡','🤩','😴']
  const activities = ['none','workout','study','relax','commute','party']

  async function onWebcam() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setShowUpload(true)
      return
    }
    setLoading(true)
    try {
      const res = await captureFaceEmotion()
      setFaceEmotion(res.label)
      setEmoji(res.label === 'happy' ? '😀' : res.label === 'sad' ? '😢' : '😌')
    } catch (e) {
      // Fallback: prompt image upload; only derived label will be sent to server
      setShowUpload(true)
    } finally {
      setLoading(false)
    }
  }

  async function onUploadAnalyze() {
    const file = fileRef.current?.files?.[0]
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    const res = await fetch('/api/face-analyze', { method: 'POST', body: fd })
    const data = await res.json()
    setFaceEmotion(data.emotion || 'neutral')
    setEmoji(data.emotion === 'happy' ? '😀' : data.emotion === 'sad' ? '😢' : '😌')
    setShowUpload(false)
  }

  function submit(e) {
    e?.preventDefault()
    // Privacy: only derived label is included; no images are uploaded unless user opts-in to single-image analysis
    onSubmit?.({ text, emoji, activity, faceEmotion })
  }

  return (
    <>
      <form onSubmit={submit} className="card p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Describe your mood</label>
          <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="e.g., upbeat, chill, focus" className="w-full border rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Pick an emoji</label>
          <div className="flex gap-2 flex-wrap">
            {emojis.map((e)=> (
              <button type="button" key={e} onClick={()=>setEmoji(e)} className={`btn ${emoji===e? 'btn-primary' : 'bg-gray-100'}`}>{e}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Activity</label>
          <select value={activity} onChange={(e)=>setActivity(e.target.value)} className="border rounded-md px-3 py-2">
            {activities.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn btn-primary">Recommend</button>
          <button type="button" className="btn bg-gray-200" onClick={onWebcam} disabled={loading}>{loading? 'Capturing…' : 'Use Webcam'}</button>
        </div>
        {faceEmotion && <div className="text-sm text-gray-600">Detected emotion: <span className="font-medium">{faceEmotion}</span></div>}
      </form>

      {showUpload && (
        <div className="fixed inset-0 bg-black/40 grid place-items-center p-4">
          <div className="card p-4 w-full max-w-sm">
            <h3 className="font-semibold mb-2">Analyze a photo</h3>
            <p className="text-sm text-gray-600 mb-2">We do not store images. Only the derived label is used.</p>
            <input ref={fileRef} type="file" accept="image/*" className="mb-3" />
            <div className="flex gap-2 justify-end">
              <button className="btn" onClick={()=>setShowUpload(false)} type="button">Cancel</button>
              <button className="btn btn-primary" onClick={onUploadAnalyze} type="button">Analyze</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

