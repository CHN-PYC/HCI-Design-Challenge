import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  CameraOff,
  Check,
  LoaderCircle,
  RefreshCw,
  X,
} from "lucide-react";
import { FigmaIcon } from "../components/FigmaIcon";
import { glyphToFigmaIcon } from "../components/figma-food-icon";
import type { FoodScanErrorCode } from "../domain/food-scan";
import { useI18n } from "../i18n/useI18n";
import {
  useCameraPreview,
  type CameraPreviewError,
} from "./useCameraPreview";
import { useFoodScan } from "./useFoodScan";

function getCameraErrorMessage(
  error: CameraPreviewError | null,
  t: (english: string, chinese: string) => string,
) {
  switch (error) {
    case "permission-denied":
      return t(
        "Camera access was denied. Allow it in your browser settings, then try again.",
        "相机权限被拒绝。请在浏览器设置中允许访问后重试。",
      );
    case "not-found":
      return t(
        "No camera was found on this device.",
        "此设备上未找到摄像头。",
      );
    case "constraints":
      return t(
        "This camera does not support the requested preview mode. Try again.",
        "此摄像头不支持所请求的预览模式，请重试。",
      );
    case "in-use":
      return t(
        "The camera is busy or unavailable. Close other camera apps and try again.",
        "相机正被占用或暂时不可用。请关闭其他相机应用后重试。",
      );
    case "playback":
      return t(
        "The camera started, but its preview could not play. Try again.",
        "相机已启动，但预览无法播放，请重试。",
      );
    case "track-ended":
      return t(
        "The camera preview stopped. Try again when you are ready.",
        "相机预览已停止，准备好后可重试。",
      );
    case "unsupported":
      return t(
        "This browser or security context does not support camera preview.",
        "此浏览器或安全上下文不支持相机预览。",
      );
    default:
      return t("The camera could not be started.", "无法启动相机。");
  }
}

function getRecognitionFailureCopy(
  code: FoodScanErrorCode,
  retryAfterSeconds: number | undefined,
  t: (english: string, chinese: string) => string,
) {
  switch (code) {
    case "NO_FOOD":
      return {
        title: t("No food detected", "未识别到食物"),
        message: t(
          "Try a closer, brighter photo with the whole meal in frame.",
          "请尝试更近、更亮，并完整拍到餐食的照片。",
        ),
      };
    case "RATE_LIMITED": {
      const seconds = retryAfterSeconds ?? 5;
      const englishDelay =
        seconds >= 3600
          ? `${Math.ceil(seconds / 3600)} hours`
          : seconds >= 60
            ? `${Math.ceil(seconds / 60)} minutes`
            : `${seconds} seconds`;
      const chineseDelay =
        seconds >= 3600
          ? `${Math.ceil(seconds / 3600)} 小时`
          : seconds >= 60
            ? `${Math.ceil(seconds / 60)} 分钟`
            : `${seconds} 秒`;
      return {
        title: t("Please wait a moment", "请稍候"),
        message: t(
          `Too many scans were requested. Try again in about ${englishDelay}.`,
          `扫描请求过于频繁，请在约 ${chineseDelay}后重试。`,
        ),
      };
    }
    case "PROVIDER_TIMEOUT":
      return {
        title: t("AI took too long", "AI 处理超时"),
        message: t(
          "The photo could not be analysed in time. Try again or take another photo.",
          "照片未能在限定时间内完成分析，请重试或重新拍照。",
        ),
      };
    case "PROVIDER_NOT_CONFIGURED":
      return {
        title: t("AI is not configured", "AI 尚未配置"),
        message: t(
          "The food recognition service is not available yet. You can use the demo result.",
          "食物识别服务尚未配置，可改用演示结果。",
        ),
      };
    case "PROVIDER_ERROR":
    case "NETWORK_ERROR":
      return {
        title: t("Could not analyse this photo", "无法分析这张照片"),
        message: t(
          "Check your connection and try again, or use the demo result.",
          "请检查网络后重试，或使用演示结果。",
        ),
      };
    case "INVALID_PROVIDER_RESPONSE":
      return {
        title: t("AI returned an unreadable result", "AI 返回了无法解析的结果"),
        message: t(
          "Please try again. If the issue persists, use the demo result.",
          "请重试；若问题持续，可使用演示结果。",
        ),
      };
    case "CANCELLED":
      return {
        title: t("Recognition stopped", "识别已停止"),
        message: t(
          "The request was cancelled. Try again or take another photo.",
          "请求已中止，请重试或重新拍照。",
        ),
      };
    case "CAPTURE_FAILED":
    case "INVALID_IMAGE":
      return {
        title: t("Photo could not be used", "照片无法使用"),
        message: t(
          "Take another photo and keep the meal inside the frame.",
          "请重新拍照，并确保餐食位于取景框内。",
        ),
      };
    default:
      return {
        title: t("Recognition failed", "识别失败"),
        message: t(
          "Something went wrong while analysing the photo. Try again or use the demo result.",
          "分析照片时出现问题，请重试或使用演示结果。",
        ),
      };
  }
}

function percentWidth(value: number, maximum: number) {
  if (maximum <= 0) return 8;
  return Math.max(8, Math.min(100, Math.round((value / maximum) * 100)));
}

export function ScanPage() {
  const navigate = useNavigate();
  const { isChinese, t } = useI18n();
  const { videoRef, status, error, start, stop } = useCameraPreview({
    autoStart: true,
  });
  const {
    stage,
    result,
    failure,
    previewUrl,
    takePhoto,
    retry,
    retake,
    applyDemoResult,
  } = useFoodScan({ videoRef, stopCamera: stop });
  const [portion, setPortion] = useState(1);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const showResult = stage === "result" && result !== null;
  const isProcessing = stage === "processing";
  const isCameraLive = status === "live" && !previewUrl;
  const isCameraStarting = status === "requesting" && !previewUrl;
  const canRetryCamera = status === "denied" || status === "error";
  const cameraGateRole = isCameraStarting
    ? "status"
    : stage === "error" ||
        status === "denied" ||
        status === "unavailable" ||
        status === "error"
      ? "alert"
      : undefined;
  const cameraStateTitle =
    status === "denied"
      ? t("Camera permission needed", "需要相机权限")
      : status === "error"
        ? t("Camera could not start", "相机无法启动")
        : t("Camera unavailable", "相机不可用");
  const cameraErrorMessage = getCameraErrorMessage(error, t);
  const failureCopy = failure
    ? getRecognitionFailureCopy(
        failure.code,
        failure.retryAfterSeconds,
        t,
      )
    : null;
  const calories = result
    ? Math.round(result.caloriesKcal * portion)
    : 0;
  const maxMacro = result
    ? Math.max(result.proteinG, result.carbsG, result.fatG, 1)
    : 1;
  const showCameraGate =
    !previewUrl && !isCameraLive && !isProcessing && !showResult;
  const showDemoArtwork =
    showResult && result?.source === "demo" && !previewUrl;

  useEffect(() => {
    if (showResult) resultHeadingRef.current?.focus();
  }, [showResult, result?.scanId]);

  function updatePortion(delta: number) {
    setPortion((current) => Math.min(5, Math.max(1, current + delta)));
  }

  function closeScan() {
    stop();
    navigate("/home");
  }

  function retryCamera() {
    void start();
  }

  function startOver() {
    setPortion(1);
    retake();
    void start();
  }

  function showDemo() {
    stop();
    setPortion(1);
    applyDemoResult();
  }

  const topAction = isCameraLive ? (
    <button
      aria-label={t("Stop camera preview", "关闭相机预览")}
      className="scan-round-button"
      onClick={stop}
      type="button"
    >
      <CameraOff aria-hidden="true" size={17} />
    </button>
  ) : previewUrl && !isProcessing ? (
    <button
      aria-label={t("Take another photo", "重新拍照")}
      className="scan-round-button"
      onClick={startOver}
      type="button"
    >
      <RefreshCw aria-hidden="true" size={17} />
    </button>
  ) : (
    <button
      aria-label={t(
        "Flash is unavailable in camera preview",
        "相机预览不支持闪光灯",
      )}
      className="scan-round-button"
      disabled
      type="button"
    >
      <FigmaIcon name="bolt" size={17} />
    </button>
  );

  return (
    <main
      className={`scan-page ${
        showResult ? "scan-page--result" : "scan-page--capture"
      }`}
    >
      <section
        className={`scan-camera${
          isCameraLive ? " scan-camera--live" : ""
        }${previewUrl ? " scan-camera--captured" : ""}`}
        aria-label={t("Food camera preview", "食物相机预览")}
      >
        <video
          aria-hidden={!isCameraLive}
          aria-label={
            isCameraLive
              ? t("Live camera preview", "实时摄像头预览")
              : undefined
          }
          autoPlay
          className={`scan-video${isCameraLive ? " is-live" : ""}`}
          muted
          playsInline
          ref={videoRef}
        />
        {previewUrl && (
          <img
            alt={t("Captured meal photo", "已拍摄的餐食照片")}
            className="scan-capture-image"
            src={previewUrl}
          />
        )}
        <div className="scan-camera-top">
          <button
            aria-label={t("Close food scan", "关闭食物扫描")}
            className="scan-round-button"
            onClick={closeScan}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
          <strong>{t("Scan food", "扫描食物")}</strong>
          {topAction}
        </div>
        {!isCameraLive && !previewUrl && (!showResult || showDemoArtwork) && (
          <FigmaIcon
            className="scan-illustration"
            name="noodles"
            size={150}
          />
        )}
        {!previewUrl && (!showResult || showDemoArtwork) && (
          <img
            alt=""
            aria-hidden="true"
            className="scan-frame"
            height={219}
            src={import.meta.env.BASE_URL + "figma-icons/scan-frame.svg"}
            width={239}
          />
        )}

        {showCameraGate && (
          <div className="scan-camera-gate" role={cameraGateRole}>
            {stage === "error" && failureCopy ? (
              <>
                <strong>{failureCopy.title}</strong>
                <p>{failureCopy.message}</p>
                <div className="scan-camera-actions">
                  <button
                    className="scan-camera-start"
                    onClick={retryCamera}
                    type="button"
                  >
                    <Camera aria-hidden="true" size={15} />
                    {t("Enable camera", "开启相机")}
                  </button>
                  <button
                    className="scan-camera-secondary"
                    onClick={showDemo}
                    type="button"
                  >
                    {t("Use demo result", "使用演示结果")}
                  </button>
                </div>
              </>
            ) : isCameraStarting ? (
              <>
                <span className="scan-camera-gate-icon">
                  <Camera aria-hidden="true" size={16} />
                </span>
                <strong>{t("Starting camera…", "正在启动相机…")}</strong>
                <p>
                  {t(
                    "Allow camera access in your browser.",
                    "请在浏览器中允许相机访问。",
                  )}
                </p>
              </>
            ) : status === "idle" ? (
              <>
                <span className="scan-camera-gate-icon">
                  <Camera aria-hidden="true" size={16} />
                </span>
                <strong>{t("Camera preview off", "相机预览未开启")}</strong>
                <p>
                  {t(
                    "Take a photo to get an AI estimate. NutriPal does not store the image.",
                    "拍照后可获取 AI 估算，NutriPal 不会保存图片。",
                  )}
                </p>
                <button
                  className="scan-camera-start"
                  onClick={retryCamera}
                  type="button"
                >
                  <Camera aria-hidden="true" size={15} />
                  {t("Enable camera preview", "开启相机预览")}
                </button>
              </>
            ) : (
              <>
                <strong>{cameraStateTitle}</strong>
                <p>{cameraErrorMessage}</p>
                <div className="scan-camera-actions">
                  {canRetryCamera && (
                    <button
                      className="scan-camera-start"
                      onClick={retryCamera}
                      type="button"
                    >
                      <Camera aria-hidden="true" size={15} />
                      {t("Try camera again", "重试相机")}
                    </button>
                  )}
                  <button
                    className="scan-camera-secondary"
                    onClick={showDemo}
                    type="button"
                  >
                    {t("Use demo result", "使用演示结果")}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {isCameraLive && (
          <div className="scan-capture-dock">
            <p className="scan-capture-privacy">
              {t(
                "The photo is sent once for AI analysis and is not stored by NutriPal.",
                "照片仅发送一次用于 AI 分析，NutriPal 不会保存。",
              )}
            </p>
            <button
              aria-label={t("Take photo", "拍照")}
              className="scan-shutter"
              onClick={() => void takePhoto()}
              type="button"
            >
              <span aria-hidden="true" />
            </button>
          </div>
        )}

        {isProcessing && (
          <div
            aria-live="polite"
            className="scan-processing-overlay"
            role="status"
          >
            <LoaderCircle aria-hidden="true" className="scan-spinner" size={28} />
            <strong>{t("Analysing your meal…", "正在分析你的餐食…")}</strong>
            <p>
              {t(
                "The photo is sent securely for one AI estimate.",
                "照片将安全发送一次，用于 AI 估算。",
              )}
            </p>
          </div>
        )}

        {stage === "error" && failureCopy && previewUrl && (
          <div className="scan-recognition-feedback" role="alert">
            <strong>{failureCopy.title}</strong>
            <p>{failureCopy.message}</p>
            <div className="scan-recognition-actions">
              <button
                className="scan-camera-start"
                onClick={() => void retry()}
                type="button"
              >
                <RefreshCw aria-hidden="true" size={15} />
                {t("Try again", "重试")}
              </button>
              <button
                className="scan-camera-secondary"
                onClick={startOver}
                type="button"
              >
                <Camera aria-hidden="true" size={15} />
                {t("Retake", "重新拍照")}
              </button>
              <button
                className="scan-camera-secondary"
                onClick={showDemo}
                type="button"
              >
                {t("Use demo result", "使用演示结果")}
              </button>
            </div>
          </div>
        )}
      </section>

      {showResult && result && (
        <section
          className="scan-sheet"
          aria-label={t("Food recognition result", "食物识别结果")}
        >
          <div aria-hidden="true" className="scan-sheet-handle" />
          <header className="scan-result-heading">
            <div>
              <h1 ref={resultHeadingRef} tabIndex={-1}>
                {isChinese ? result.dishName.zh : result.dishName.en}
              </h1>
              <div className="scan-result-actions">
                <button className="scan-edit" type="button">
                  <FigmaIcon name="pencil" size={13} />
                  {t("Not right? Edit dish", "识别不对？编辑菜品")}
                </button>
                <button className="scan-edit" onClick={startOver} type="button">
                  <RefreshCw aria-hidden="true" size={13} />
                  {t("Scan again", "重新扫描")}
                </button>
              </div>
            </div>
            <div className="scan-result-meta">
              <span
                className={`scan-source-badge scan-source-badge--${result.source}`}
              >
                {result.source === "ai"
                  ? t("AI estimate", "AI 估算")
                  : t("Demo result", "演示结果")}
              </span>
              <span className="scan-match">
                {Math.round(result.confidence * 100)}%{" "}
                {t("confidence", "置信度")}
              </span>
            </div>
          </header>

          <div className="scan-calorie-card">
            <div>
              <p className="scan-calories">
                ≈{" "}
                <span aria-label={t("Estimated calories", "估算热量")}>
                  {new Intl.NumberFormat("en-GB").format(calories)}
                </span>{" "}
                <small>{t("kcal", "千卡")}</small>
              </p>
              <p className="scan-estimate">
                {portion === 1
                  ? t(
                      `Estimated for 1 serving (≈${Math.round(result.servingWeightG)} g)`,
                      `按 1 份估算（约 ${Math.round(result.servingWeightG)} 克）`,
                    )
                  : t(
                      `Estimated for ${portion} servings (≈${Math.round(result.servingWeightG * portion)} g)`,
                      `按 ${portion} 份估算（约 ${Math.round(result.servingWeightG * portion)} 克）`,
                    )}
              </p>
            </div>
            <div className="scan-stepper">
              <button
                aria-label={t("Decrease portion", "减少份量")}
                onClick={() => updatePortion(-1)}
                type="button"
              >
                −
              </button>
              <b aria-label={t("Portion quantity", "份量")}>{portion}</b>
              <button
                aria-label={t("Increase portion", "增加份量")}
                onClick={() => updatePortion(1)}
                type="button"
              >
                +
              </button>
            </div>
          </div>

          <div className="scan-macros">
            <div className="scan-macro">
              <span>{t("Protein", "蛋白质")}</span>
              <i>
                <b
                  style={{
                    width: `${percentWidth(result.proteinG, maxMacro)}%`,
                    background: "var(--accent)",
                  }}
                />
              </i>
              <strong>{Math.round(result.proteinG * portion)} g</strong>
            </div>
            <div className="scan-macro">
              <span>{t("Carbs", "碳水")}</span>
              <i>
                <b
                  style={{
                    width: `${percentWidth(result.carbsG, maxMacro)}%`,
                    background: "var(--amber)",
                  }}
                />
              </i>
              <strong>{Math.round(result.carbsG * portion)} g</strong>
            </div>
            <div className="scan-macro">
              <span>{t("Fat", "脂肪")}</span>
              <i>
                <b
                  style={{
                    width: `${percentWidth(result.fatG, maxMacro)}%`,
                    background: "var(--coral)",
                  }}
                />
              </i>
              <strong>{Math.round(result.fatG * portion)} g</strong>
            </div>
          </div>

          <div className="scan-ingredients">
            <h2>{t("Detected ingredients", "识别到的食材")}</h2>
            <div className="scan-chips">
              {result.ingredients.map((ingredient) => (
                <span
                  className="scan-chip"
                  key={`${ingredient.name.en}-${ingredient.glyph}`}
                >
                  <FigmaIcon
                    name={glyphToFigmaIcon[ingredient.glyph]}
                    size={14}
                  />
                  {isChinese ? ingredient.name.zh : ingredient.name.en}
                </span>
              ))}
            </div>
          </div>

          {result.confidence < 0.6 && (
            <p className="scan-review-warning" role="status">
              {t(
                "The AI is uncertain about this result. Check the dish and portion before logging it.",
                "AI 对本次识别信心较低，请核对菜品和份量后再记录。",
              )}
            </p>
          )}
          <p className="scan-ai-note">
            {t(
              "AI estimates can be inaccurate. Verify ingredients and allergens.",
              "AI 估算可能存在误差，请核对食材和过敏原。",
            )}
          </p>

          <button
            aria-label={t(
              "Log to Dinner — add to today's log",
              "记录为晚餐——添加到今日记录",
            )}
            className="scan-log-button"
            onClick={() => navigate("/home")}
            type="button"
          >
            <Check aria-hidden="true" size={17} />
            {t("Log to Dinner", "记录为晚餐")}
          </button>
        </section>
      )}
    </main>
  );
}
