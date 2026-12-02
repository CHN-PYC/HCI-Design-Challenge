import { useCallback, useEffect, useRef, useState } from "react";
import {
  FoodScanRequestError,
  type FoodScanErrorCode,
  type FoodScanResult,
} from "../domain/food-scan";
import {
  DEMO_FOOD_SCAN_RESULT,
  recognizeFoodImage,
} from "../data/food-scan-repository";

export type FoodScanStage = "camera" | "processing" | "result" | "error";

interface FoodScanFailure {
  code: FoodScanErrorCode;
  retryAfterSeconds?: number;
}

const MAX_IMAGE_EDGE = 1280;
const JPEG_QUALITY = 0.82;

export function captureVideoFrame(video: HTMLVideoElement): Promise<Blob> {
  if (!video.videoWidth || !video.videoHeight) {
    return Promise.reject(
      new FoodScanRequestError("CAPTURE_FAILED", "Camera frame is not ready."),
    );
  }

  const scale = Math.min(
    1,
    MAX_IMAGE_EDGE / Math.max(video.videoWidth, video.videoHeight),
  );
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
  canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
  const context = canvas.getContext("2d");

  if (!context) {
    return Promise.reject(
      new FoodScanRequestError(
        "CAPTURE_FAILED",
        "Photo capture is not supported in this browser.",
      ),
    );
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else {
          reject(
            new FoodScanRequestError(
              "CAPTURE_FAILED",
              "The camera frame could not be encoded.",
            ),
          );
        }
      },
      "image/jpeg",
      JPEG_QUALITY,
    );
  });
}

interface UseFoodScanOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  stopCamera: () => void;
}

export function useFoodScan({ videoRef, stopCamera }: UseFoodScanOptions) {
  const [stage, setStage] = useState<FoodScanStage>("camera");
  const [result, setResult] = useState<FoodScanResult | null>(null);
  const [failure, setFailure] = useState<FoodScanFailure | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const imageRef = useRef<Blob | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);
  const stageRef = useRef<FoodScanStage>("camera");

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const releasePreview = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreviewUrl(null);
  }, []);

  const cancelRecognition = useCallback(() => {
    requestIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const runRecognition = useCallback(async (image: Blob) => {
    if (!mountedRef.current) return;
    cancelRecognition();
    const requestId = requestIdRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    setFailure(null);
    setStage("processing");

    try {
      const nextResult = await recognizeFoodImage(image, controller.signal);
      if (!mountedRef.current || requestId !== requestIdRef.current) return;
      setResult(nextResult);
      setStage("result");
    } catch (error) {
      if (!mountedRef.current || requestId !== requestIdRef.current) return;
      if (error instanceof FoodScanRequestError) {
        if (error.code === "CANCELLED") {
          setFailure({ code: "CANCELLED" });
          setStage("error");
          return;
        }
        setFailure({
          code: error.code,
          retryAfterSeconds: error.retryAfterSeconds,
        });
      } else {
        setFailure({ code: "UNKNOWN" });
      }
      setStage("error");
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  }, [cancelRecognition]);

  const takePhoto = useCallback(async () => {
    if (stage === "processing" || !videoRef.current) return;

    try {
      const image = await captureVideoFrame(videoRef.current);
      if (!mountedRef.current) return;
      imageRef.current = image;
      const objectUrl = URL.createObjectURL(image);
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = objectUrl;
      setPreviewUrl(objectUrl);
      stopCamera();
      await runRecognition(image);
    } catch (error) {
      if (!mountedRef.current) return;
      stopCamera();
      setFailure({
        code:
          error instanceof FoodScanRequestError
            ? error.code
            : "CAPTURE_FAILED",
      });
      setStage("error");
    }
  }, [runRecognition, stage, stopCamera, videoRef]);

  const retry = useCallback(async () => {
    if (!imageRef.current) return;
    await runRecognition(imageRef.current);
  }, [runRecognition]);

  const retake = useCallback(() => {
    cancelRecognition();
    imageRef.current = null;
    releasePreview();
    setResult(null);
    setFailure(null);
    setStage("camera");
  }, [cancelRecognition, releasePreview]);

  const applyDemoResult = useCallback(() => {
    cancelRecognition();
    setFailure(null);
    setResult(DEMO_FOOD_SCAN_RESULT);
    setStage("result");
  }, [cancelRecognition]);

  useEffect(() => {
    mountedRef.current = true;
    const cancel = () => {
      if (stageRef.current === "processing") cancelRecognition();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") cancel();
    };
    window.addEventListener("pagehide", cancel);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      window.removeEventListener("pagehide", cancel);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelRecognition();
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, [cancelRecognition]);

  return {
    stage,
    result,
    failure,
    previewUrl,
    takePhoto,
    retry,
    retake,
    applyDemoResult,
  };
}
