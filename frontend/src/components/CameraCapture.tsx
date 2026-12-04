"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  MoveHorizontal,
  RefreshCw,
  Upload,
  VideoOff,
} from "lucide-react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  captureLabel?: string;
  disabled?: boolean;
  allowUpload?: boolean;
  requireMovement?: boolean;
}

export function CameraCapture({
  onCapture,
  captureLabel = "Capture Photo",
  disabled = false,
  allowUpload = true,
  requireMovement = false,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const motionCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [movementVerified, setMovementVerified] = useState(!requireMovement);
  const [motionScore, setMotionScore] = useState(0);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    prevFrameRef.current = null;
    setCameraReady(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    setMovementVerified(!requireMovement);
    setMotionScore(0);
    stopCamera();
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        allowUpload
          ? "Camera access is unavailable in this browser. You can upload a photo instead."
          : "Camera access is unavailable in this browser. Please enable a camera to continue."
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraReady(true);
      }
    } catch {
      setCameraError(
        allowUpload
          ? "Could not access camera. Please allow camera permission or upload an image."
          : "Could not access camera. Please allow camera permission to scan your face."
      );
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live face/head movement detection loop
  useEffect(() => {
    if (!requireMovement || !cameraReady || movementVerified) return;

    const interval = setInterval(() => {
      const video = videoRef.current;
      const mCanvas = motionCanvasRef.current;
      if (!video || !mCanvas || video.readyState < 2) return;

      const w = 64;
      const h = 48;
      mCanvas.width = w;
      mCanvas.height = h;
      const ctx = mCanvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(video, 0, 0, w, h);
      const current = ctx.getImageData(0, 0, w, h).data;

      if (prevFrameRef.current) {
        let diffSum = 0;
        let count = 0;
        // Sample center ROI where the face is positioned
        for (let y = 8; y < h - 8; y++) {
          for (let x = 14; x < w - 14; x++) {
            const idx = (y * w + x) * 4;
            const lumaCurr =
              0.299 * current[idx] +
              0.587 * current[idx + 1] +
              0.114 * current[idx + 2];
            const lumaPrev =
              0.299 * prevFrameRef.current[idx] +
              0.587 * prevFrameRef.current[idx + 1] +
              0.114 * prevFrameRef.current[idx + 2];
            diffSum += Math.abs(lumaCurr - lumaPrev);
            count++;
          }
        }
        const avgDiff = count > 0 ? diffSum / count : 0;
        setMotionScore((prev) => {
          // Accumulate natural head/face movement while ignoring tiny sensor noise
          const next = avgDiff > 3.2 ? Math.min(100, prev + 38) : Math.max(0, prev - 5);
          if (next >= 100) {
            setMovementVerified(true);
          }
          return next;
        });
      }

      prevFrameRef.current = new Uint8ClampedArray(current);
    }, 180);

    return () => clearInterval(interval);
  }, [requireMovement, cameraReady, movementVerified]);

  const handleSnap = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !cameraReady) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `capture_${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        onCapture(file);
      },
      "image/jpeg",
      0.92
    );
  };

  const handleFallbackUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onCapture(file);
      e.target.value = "";
    }
  };

  const resetMovement = () => {
    prevFrameRef.current = null;
    setMotionScore(0);
    setMovementVerified(false);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-slate-900 aspect-video max-h-[290px] w-full flex items-center justify-center shadow-inner">
        <video
          ref={videoRef}
          playsInline
          muted
          className={`h-full w-full object-cover ${
            cameraReady ? "block" : "hidden"
          }`}
        />
        {cameraReady && (
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-blue-300/45" />
        )}
        {!cameraReady && (
          <div className="flex flex-col items-center justify-center p-6 text-center text-slate-300">
            <VideoOff className="h-9 w-9 text-slate-400 mb-2" />
            <p className="text-xs sm:text-sm max-w-xs text-slate-300">
              {cameraError || "Initializing camera…"}
            </p>
            {cameraError && (
              <button
                type="button"
                onClick={startCamera}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry Camera
              </button>
            )}
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
        <canvas ref={motionCanvasRef} className="hidden" />
      </div>

      {requireMovement && cameraReady && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
            movementVerified
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-blue-200 bg-blue-50 text-blue-800"
          }`}
        >
          <div className="flex items-center gap-2">
            {movementVerified ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            ) : (
              <MoveHorizontal className="h-4 w-4 text-blue-600 animate-pulse shrink-0" />
            )}
            <span>
              {movementVerified
                ? "Live face movement verified"
                : "Move your head slightly to verify live presence"}
            </span>
          </div>
          {movementVerified ? (
            <button
              type="button"
              onClick={resetMovement}
              className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer shrink-0"
            >
              Re-check
            </button>
          ) : (
            <span className="font-mono text-[11px] text-blue-700 shrink-0">
              {motionScore}%
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          onClick={handleSnap}
          disabled={!cameraReady || disabled || !movementVerified}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Camera className="h-4 w-4" />
          <span>{captureLabel}</span>
        </button>

        {allowUpload && (
          <label className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer">
            <Upload className="h-4 w-4 text-blue-600" />
            <span>Upload Photo</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleFallbackUpload}
              disabled={disabled}
              className="hidden"
            />
          </label>
        )}
      </div>
    </div>
  );
}
