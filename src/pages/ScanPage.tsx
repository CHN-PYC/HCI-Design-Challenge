import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, CameraOff, Check, X } from "lucide-react";
import { FigmaIcon } from "../components/FigmaIcon";
import { glyphToFigmaIcon } from "../components/figma-food-icon";
import type { FoodGlyphName } from "../domain/food-glyph";
import { useI18n } from "../i18n/useI18n";
import {
  useCameraPreview,
  type CameraPreviewError,
} from "./useCameraPreview";

const BASE_CALORIES = 610;
const BASE_MACROS = { protein: 34, carbs: 72, fat: 18 };

const ingredients: {
  glyph: FoodGlyphName;
  en: string;
  zh: string;
}[] = [
  { glyph: "noodles", en: "Noodles", zh: "面条" },
  { glyph: "beef", en: "Beef", zh: "牛肉" },
  { glyph: "leaf", en: "Bok choy", zh: "小白菜" },
  { glyph: "onion", en: "Spring onion", zh: "小葱" },
];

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
        "No camera was found on this device. The demo result below is still available.",
        "此设备上未找到摄像头，仍可使用下方的演示结果。",
      );
    case "constraints":
      return t(
        "This camera does not support the requested preview mode. Try again or use the demo result below.",
        "此摄像头不支持所请求的预览模式。请重试或使用下方的演示结果。",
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
        "This browser or security context does not support camera preview. The demo result below is still available.",
        "此浏览器或安全上下文不支持相机预览，仍可使用下方的演示结果。",
      );
    default:
      return t(
        "The camera could not be started. The demo result below is still available.",
        "无法启动相机，仍可使用下方的演示结果。",
      );
  }
}

export function ScanPage() {
  const navigate = useNavigate();
  const { isChinese, t } = useI18n();
  const { videoRef, status, error, start, stop } = useCameraPreview();
  const [portion, setPortion] = useState(1);
  const isCameraLive = status === "live";
  const isCameraStarting = status === "requesting";
  const canRetryCamera = status === "denied" || status === "error";
  const cameraGateRole = isCameraStarting
    ? "status"
    : status === "idle"
      ? undefined
      : "alert";
  const cameraStateTitle =
    status === "denied"
      ? t("Camera permission needed", "需要相机权限")
      : status === "error"
        ? t("Camera could not start", "相机无法启动")
        : t("Camera unavailable", "相机不可用");
  const cameraErrorMessage = getCameraErrorMessage(error, t);
  const calories = new Intl.NumberFormat("en-GB").format(
    BASE_CALORIES * portion,
  );

  function updatePortion(delta: number) {
    setPortion((current) => Math.min(5, Math.max(1, current + delta)));
  }

  return (
    <main className="scan-page">
      <section
        className={`scan-camera${isCameraLive ? " scan-camera--live" : ""}`}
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
        <div className="scan-camera-top">
          <button
            aria-label={t("Close food scan", "关闭食物扫描")}
            className="scan-round-button"
            onClick={() => navigate("/home")}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
          <strong>{t("Scan food", "扫描食物")}</strong>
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
        </div>
        {!isCameraLive && (
          <FigmaIcon
            className="scan-illustration"
            name="noodles"
            size={150}
          />
        )}
        <img
          alt=""
          aria-hidden="true"
          className="scan-frame"
          height={219}
          src={import.meta.env.BASE_URL + "figma-icons/scan-frame.svg"}
          width={239}
        />
        {!isCameraLive && (
          <div
            className="scan-camera-gate"
            role={cameraGateRole}
          >
            {status === "idle" ? (
              <>
                <span className="scan-camera-gate-icon">
                  <Camera aria-hidden="true" size={16} />
                </span>
                <strong>{t("Camera preview off", "相机预览未开启")}</strong>
                <p>
                  {t(
                    "Preview your meal privately. The video stays on this device and is not uploaded.",
                    "画面仅在本机预览，不会上传或保存。",
                  )}
                </p>
                <button
                  className="scan-camera-start"
                  onClick={() => void start()}
                  type="button"
                >
                  <Camera aria-hidden="true" size={15} />
                  {t("Enable camera preview", "开启相机预览")}
                </button>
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
            ) : (
              <>
                <strong>{cameraStateTitle}</strong>
                <p>{cameraErrorMessage}</p>
                {canRetryCamera && (
                  <button
                    className="scan-camera-start"
                    onClick={() => void start()}
                    type="button"
                  >
                    <Camera aria-hidden="true" size={15} />
                    {t("Try camera again", "重试相机")}
                  </button>
                )}
              </>
            )}
          </div>
        )}
        {isCameraLive && (
          <div
            aria-label={t("Camera preview controls", "相机预览控制")}
            className="scan-live-controls"
            role="group"
          >
            <span className="scan-live-indicator" role="status">
              {t("Live preview", "实时预览")}
            </span>
            <button
              aria-label={t("Stop camera preview", "关闭相机预览")}
              className="scan-camera-stop"
              onClick={stop}
              type="button"
            >
              <CameraOff aria-hidden="true" size={15} />
              {t("Stop camera", "关闭相机")}
            </button>
          </div>
        )}
      </section>

      <section
        className="scan-sheet"
        aria-label={t("Demo food recognition result", "演示食物识别结果")}
      >
        <div aria-hidden="true" className="scan-sheet-handle" />
        <header className="scan-result-heading">
          <div>
            <h1>{t("Beef Noodle Soup", "牛肉面")}</h1>
            <button className="scan-edit" type="button">
              <FigmaIcon name="pencil" size={13} />
              {t("Not right? Edit dish", "识别不对？编辑菜品")}
            </button>
          </div>
          <div className="scan-result-meta">
            <span className="scan-demo-badge">
              {t("Demo result", "演示结果")}
            </span>
            <span className="scan-match">{t("92% match", "92% 匹配")}</span>
          </div>
        </header>

        <div className="scan-calorie-card">
          <div>
            <p className="scan-calories">
              ≈{" "}
              <span aria-label={t("Estimated calories", "估算热量")}>
                {calories}
              </span>{" "}
              <small>{t("kcal", "千卡")}</small>
            </p>
            <p className="scan-estimate">
              {t("Estimated for 1 bowl (≈550 g)", "按 1 碗估算（约 550 克）")}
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
              <b style={{ width: "62%", background: "var(--accent)" }} />
            </i>
            <strong>{BASE_MACROS.protein * portion} g</strong>
          </div>
          <div className="scan-macro">
            <span>{t("Carbs", "碳水")}</span>
            <i>
              <b style={{ width: "78%", background: "var(--amber)" }} />
            </i>
            <strong>{BASE_MACROS.carbs * portion} g</strong>
          </div>
          <div className="scan-macro">
            <span>{t("Fat", "脂肪")}</span>
            <i>
              <b style={{ width: "40%", background: "var(--coral)" }} />
            </i>
            <strong>{BASE_MACROS.fat * portion} g</strong>
          </div>
        </div>

        <div className="scan-ingredients">
          <h2>{t("Detected ingredients", "识别到的食材")}</h2>
          <div className="scan-chips">
            {ingredients.map((ingredient) => (
              <span className="scan-chip" key={ingredient.en}>
                <FigmaIcon name={glyphToFigmaIcon[ingredient.glyph]} size={14} />
                {isChinese ? ingredient.zh : ingredient.en}
              </span>
            ))}
          </div>
        </div>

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
    </main>
  );
}
