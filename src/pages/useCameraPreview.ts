import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

export type CameraPreviewStatus =
  | "idle"
  | "requesting"
  | "live"
  | "denied"
  | "unavailable"
  | "error";

export type CameraPreviewError =
  | "permission-denied"
  | "not-found"
  | "constraints"
  | "in-use"
  | "playback"
  | "track-ended"
  | "unsupported"
  | "unknown";

interface CameraPreviewController {
  videoRef: RefObject<HTMLVideoElement | null>;
  status: CameraPreviewStatus;
  error: CameraPreviewError | null;
  start: () => Promise<void>;
  stop: () => void;
}

interface CameraPreviewOptions {
  autoStart?: boolean;
}

const CAMERA_CONSTRAINTS: MediaStreamConstraints = {
  audio: false,
  video: {
    facingMode: { ideal: "environment" },
    width: { ideal: 1280 },
    height: { ideal: 720 },
  },
};

function mapCameraError(error: unknown): {
  status: CameraPreviewStatus;
  error: CameraPreviewError;
} {
  const name =
    error instanceof DOMException || error instanceof Error ? error.name : "";

  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return { status: "denied", error: "permission-denied" };
    case "SecurityError":
      return { status: "unavailable", error: "unsupported" };
    case "NotFoundError":
    case "DevicesNotFoundError":
      return { status: "unavailable", error: "not-found" };
    case "OverconstrainedError":
      return { status: "error", error: "constraints" };
    case "NotReadableError":
    case "TrackStartError":
    case "AbortError":
      return { status: "error", error: "in-use" };
    default:
      return { status: "error", error: "unknown" };
  }
}

export function useCameraPreview({
  autoStart = false,
}: CameraPreviewOptions = {}): CameraPreviewController {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const requestIdRef = useRef(0);
  const startingRef = useRef(false);
  const removeTrackListenerRef = useRef<(() => void) | null>(null);
  const [status, setStatus] = useState<CameraPreviewStatus>(
    autoStart ? "requesting" : "idle",
  );
  const [error, setError] = useState<CameraPreviewError | null>(null);

  const releaseStream = useCallback(() => {
    removeTrackListenerRef.current?.();
    removeTrackListenerRef.current = null;

    const stream = streamRef.current;
    streamRef.current = null;
    stream?.getTracks().forEach((track) => track.stop());

    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
      } catch {
        // jsdom does not implement media playback; browsers do not throw here.
      }
      video.srcObject = null;
    }
  }, []);

  const stop = useCallback(() => {
    requestIdRef.current += 1;
    startingRef.current = false;
    releaseStream();
    setError(null);
    setStatus("idle");
  }, [releaseStream]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") stop();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", stop);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", stop);
      requestIdRef.current += 1;
      releaseStream();
    };
  }, [releaseStream, stop]);

  const start = useCallback(async () => {
    if (startingRef.current || streamRef.current) return;

    const mediaDevices = navigator.mediaDevices;
    if (!mediaDevices?.getUserMedia) {
      setError("unsupported");
      setStatus("unavailable");
      return;
    }

    startingRef.current = true;
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    setError(null);
    setStatus("requesting");

    try {
      const stream = await mediaDevices.getUserMedia(CAMERA_CONSTRAINTS);

      if (requestIdRef.current !== requestId) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const videoTrack = stream.getVideoTracks()[0];
      if (!videoTrack) {
        stream.getTracks().forEach((track) => track.stop());
        setError("not-found");
        setStatus("unavailable");
        return;
      }

      streamRef.current = stream;
      const handleTrackEnded = () => {
        if (streamRef.current !== stream) return;
        requestIdRef.current += 1;
        releaseStream();
        setError("track-ended");
        setStatus("error");
      };
      videoTrack.addEventListener("ended", handleTrackEnded);
      removeTrackListenerRef.current = () =>
        videoTrack.removeEventListener("ended", handleTrackEnded);

      const video = videoRef.current;
      if (!video) {
        releaseStream();
        setError("playback");
        setStatus("error");
        return;
      }

      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        if (requestIdRef.current !== requestId) return;
        releaseStream();
        setError("playback");
        setStatus("error");
        return;
      }

      if (requestIdRef.current !== requestId) {
        releaseStream();
        return;
      }

      setStatus("live");
    } catch (unknownError) {
      if (requestIdRef.current !== requestId) return;
      releaseStream();
      const mappedError = mapCameraError(unknownError);
      setError(mappedError.error);
      setStatus(mappedError.status);
    } finally {
      startingRef.current = false;
    }
  }, [releaseStream]);

  useEffect(() => {
    if (!autoStart) return;
    const timer = window.setTimeout(() => {
      void start();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [autoStart, start]);

  return { videoRef, status, error, start, stop };
}
