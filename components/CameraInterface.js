'use client';
import { useState, useRef, useEffect } from 'react';

export default function CameraInterface({ onScan, onClose }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [initializing, setInitializing] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const s = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            setStream(s);
            if (videoRef.current) {
                videoRef.current.srcObject = s;
            }
        } catch (err) {
            console.error("Camera error:", err);
            alert("Camera access denied or not available.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const handleCapture = async () => {
        if (!videoRef.current || !canvasRef.current) return;

        if (!window.Tesseract) {
            alert("OCR Engine not loaded yet. Please wait a moment and try again.");
            return;
        }

        setInitializing(true);
        const video = videoRef.current;
        const canvas = canvasRef.current;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);

        // Stop camera to freeze UX
        stopCamera();

        try {
            const worker = await window.Tesseract.createWorker('eng', 1, {
                workerPath: '/libs/worker.min.js',
                corePath: '/libs/',
                langPath: '/libs/',
                gzip: true,
                logger: m => {
                    if (m.status === 'recognizing text') {
                        setProgress(Math.round(m.progress * 100));
                    }
                }
            });

            const ret = await worker.recognize(canvas.toDataURL('image/png'));
            await worker.terminate();

            if (onScan) {
                onScan(ret.data.text);
            }
        } catch (err) {
            console.error("OCR Error:", err);
            alert("OCR Failed: " + (err.message || JSON.stringify(err)));
        } finally {
            setInitializing(false);
            onClose();
        }
    };

    return (
        <section className="camera-section">


            <div className="camera-container">
                <video ref={videoRef} autoPlay playsInline></video>
                <canvas ref={canvasRef} className="hidden"></canvas>
            </div>

            {initializing && (
                <div className="processing-overlay">
                    <div className="spinner"></div>
                    <p>Recognizing... {progress}%</p>
                </div>
            )}

            <div className="controls">
                <button onClick={handleCapture} disabled={initializing} className="btn primary">
                    {initializing ? 'Processing...' : 'Capture'}
                </button>
                <button onClick={onClose} disabled={initializing} className="btn secondary">Cancel</button>
            </div>
        </section>
    );
}
