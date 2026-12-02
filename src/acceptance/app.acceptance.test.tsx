import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppRouter } from "../app/AppRouter";
import {
  DISPLAY_PREFERENCES_STORAGE_KEY,
} from "../data/display-preference-repository";
import { recognizeFoodImage } from "../data/food-scan-repository";
import { PROFILE_STORAGE_KEY } from "../data/profile-repository";
import { LANGUAGE_STORAGE_KEY } from "../i18n/language";
import {
  FoodScanRequestError,
  type FoodScanResult,
} from "../domain/food-scan";

vi.mock("../data/food-scan-repository", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../data/food-scan-repository")>();
  return { ...actual, recognizeFoodImage: vi.fn() };
});

const mockedRecognizeFoodImage = vi.mocked(recognizeFoodImage);

const AI_FOOD_SCAN_RESULT: FoodScanResult = {
  scanId: "ai-beef-noodle-soup",
  source: "ai",
  dishName: { en: "Beef Noodle Soup", zh: "牛肉面" },
  confidence: 0.88,
  servingWeightG: 520,
  caloriesKcal: 580,
  proteinG: 31,
  carbsG: 66,
  fatG: 17,
  ingredients: [
    { name: { en: "Noodles", zh: "面条" }, glyph: "noodles" },
    { name: { en: "Beef", zh: "牛肉" }, glyph: "beef" },
    { name: { en: "Bok choy", zh: "小白菜" }, glyph: "leaf" },
  ],
};

function renderApp(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppRouter />
    </MemoryRouter>,
  );
}

function seedOnboardedProfile({
  avoidAllergens = ["Nuts", "Shellfish"],
  dailyCalories = 1900,
}: {
  avoidAllergens?: string[];
  dailyCalories?: number;
} = {}) {
  const now = new Date().toISOString();
  localStorage.setItem(
    PROFILE_STORAGE_KEY,
    JSON.stringify({
      profileId: "test-profile",
      displayName: "Alex",
      onboardingCompleted: true,
      createdAt: now,
      preferences: {
        cuisines: ["Chinese", "Indian", "Mediterr."],
        dietStyles: ["Halal", "High-protein"],
        avoidAllergens,
        updatedAt: now,
      },
      healthTargets: {
        dailyCalories,
        proteinTargetG: 110,
        weeklyBudget: 35,
        maxCookMinutes: 30,
      },
    }),
  );
}

function createMediaStreamMock() {
  const stop = vi.fn();
  let endedListener: (() => void) | null = null;
  const track = {
    addEventListener: vi.fn((type: string, listener: () => void) => {
      if (type === "ended") endedListener = listener;
    }),
    removeEventListener: vi.fn(),
    stop,
  } as unknown as MediaStreamTrack;
  const stream = {
    getTracks: vi.fn(() => [track]),
    getVideoTracks: vi.fn(() => [track]),
  } as unknown as MediaStream;

  return {
    stream,
    track,
    stop,
    endTrack: () => endedListener?.(),
  };
}

function setGetUserMedia(getUserMedia: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia } as unknown as MediaDevices,
  });
}

function stubVideoPlayback({ rejectPlay = false } = {}) {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play");
  if (rejectPlay) {
    play.mockRejectedValue(new Error("Playback failed"));
  } else {
    play.mockResolvedValue(undefined);
  }
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
}

function stubCapture() {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => callback(new Blob(["meal"], { type: "image/jpeg" })),
  );
}

function setVideoDimensions() {
  const video = document.querySelector("video");
  if (!video) throw new Error("Video element not found");
  Object.defineProperty(video, "videoWidth", {
    configurable: true,
    value: 640,
  });
  Object.defineProperty(video, "videoHeight", {
    configurable: true,
    value: 480,
  });
}

async function waitForLiveCamera() {
  await screen.findByRole("button", { name: /take photo/i });
  setVideoDimensions();
}

function mockDocumentVisibility(initial: DocumentVisibilityState) {
  let current = initial;
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => current,
  });
  return (next: DocumentVisibilityState) => {
    current = next;
    document.dispatchEvent(new Event("visibilitychange"));
  };
}

describe("ATDD NutriPal v1.1 acceptance", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.textSize;
    mockedRecognizeFoodImage.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, "mediaDevices");
    Reflect.deleteProperty(document, "visibilityState");
  });

  it("renders F01 without simulated device chrome and adds a custom avoidance", async () => {
    const user = userEvent.setup();
    renderApp("/home");

    expect(
      await screen.findByRole("heading", { name: /what do you love to eat/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText("9:41")).not.toBeInTheDocument();
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Cuisines" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Diet style" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Avoid & allergies" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mediterr." })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "High-protein" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Egg" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Shellfish" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /continue/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("group", { name: "Language" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(
      screen.getByRole("dialog", { name: /add an avoidance/i }),
    ).toBeInTheDocument();
    await user.type(
      screen.getByRole("textbox", { name: /ingredient or allergen/i }),
      "Pork",
    );
    await user.click(
      within(screen.getByRole("dialog")).getByRole("button", { name: "Add" }),
    );

    expect(screen.getByRole("button", { name: "Pork" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("persists preferences and restores the F02 home design", async () => {
    const user = userEvent.setup();
    renderApp("/preferences");

    await user.click(screen.getByRole("button", { name: "Chinese" }));
    await user.click(screen.getByRole("button", { name: "Halal" }));
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(
      await screen.findByRole("heading", { name: /what.s on your plate today/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("1,240")).toBeInTheDocument();
    expect(screen.getByText("Mapo Tofu & Brown Rice")).toBeInTheDocument();
    expect(screen.getByText("Halloumi Quinoa Bowl")).toBeInTheDocument();
    expect(screen.getByText("Miso Salmon Rice")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: /primary navigation/i }),
    ).toBeInTheDocument();

    const stored = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) ?? "{}");
    expect(stored.onboardingCompleted).toBe(true);
    expect(stored.preferences.cuisines).toContain("Chinese");
    expect(stored.preferences.dietStyles).toContain("Halal");
  });

  it("opens full recipe details from curated recommendations", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/home");

    await user.click(
      await screen.findByRole("button", {
        name: /open recipe: mapo tofu & brown rice/i,
      }),
    );

    expect(
      await screen.findByRole("heading", {
        name: /mapo tofu & brown rice/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: /primary navigation/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /let.s cook/i })).toBeInTheDocument();
    expect(
      screen.getByText(/heat 150 g cooked brown rice/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /home/i }));

    await user.click(
      await screen.findByRole("button", {
        name: /open recipe: halloumi quinoa bowl/i,
      }),
    );

    expect(
      await screen.findByRole("heading", {
        name: /halloumi quinoa bowl/i,
      }),
    ).toBeInTheDocument();
  });

  it("previews and applies the lower-calorie Mapo swap with undo", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/recipe/local-mapo-tofu");

    expect(
      await screen.findByRole("heading", {
        name: /mapo tofu & brown rice/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /lower calories/i }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: /view swaps/i }));
    const dialog = await screen.findByRole("dialog", {
      name: /swap an ingredient/i,
    });
    const apply = within(dialog).getByRole("button", { name: /apply swap/i });
    expect(apply).toBeDisabled();

    await user.click(
      within(dialog).getByRole("radio", { name: /cauliflower rice/i }),
    );
    expect(apply).toBeEnabled();
    await user.click(apply);

    expect(
      await screen.findByRole("heading", {
        name: /mapo tofu & cauliflower rice/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/your meal is now 400 kcal/i)).toBeInTheDocument();
    expect(screen.getByText("Cauliflower rice")).toBeInTheDocument();
    expect(
      screen.getByText(/sauté 200 g cauliflower rice/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /undo/i }));
    expect(
      await screen.findByRole("heading", {
        name: /mapo tofu & brown rice/i,
      }),
    ).toBeInTheDocument();
  });

  it("supports higher swaps and dismissed suggestions", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/recipe/local-mapo-tofu");

    await user.click(
      await screen.findByRole("button", { name: /higher calories/i }),
    );
    await user.click(screen.getByRole("button", { name: /view swaps/i }));
    const dialog = await screen.findByRole("dialog", {
      name: /swap an ingredient/i,
    });
    await user.click(
      within(dialog).getByRole("radio", { name: /egg fried rice/i }),
    );
    await user.click(
      within(dialog).getByRole("button", { name: /apply swap/i }),
    );
    expect(
      await screen.findByRole("heading", {
        name: /mapo tofu & egg fried rice/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/your meal is now 610 kcal/i)).toBeInTheDocument();
    expect(screen.getByText("Egg fried rice")).toBeInTheDocument();
    expect(
      screen.getByText(/stir-fry 150 g cooked rice with 1 egg/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /undo/i }));
    await user.click(
      screen.getByRole("button", { name: /dismiss suggestion/i }),
    );
    expect(
      screen.getByRole("heading", { name: /make this meal your own/i }),
    ).toBeInTheDocument();
  });

  it("filters egg-based swaps by dietary preference", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile({ avoidAllergens: ["Egg"] });
    renderApp("/recipe/local-mapo-tofu");
    expect(
      await screen.findByRole("heading", { name: /adjust this meal/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/filtered for your egg allergy/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /higher calories/i }));
    await user.click(screen.getByRole("button", { name: /view swaps/i }));
    const dialog = await screen.findByRole("dialog", {
      name: /swap an ingredient/i,
    });
    expect(
      within(dialog).getByRole("heading", {
        name: /no suitable swaps/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: /apply swap/i }),
    ).toBeDisabled();

    await user.click(
      within(dialog).getByRole("button", { name: /lower calories/i }),
    );
    expect(
      within(dialog).getByRole("radio", { name: /cauliflower rice/i }),
    ).toBeInTheDocument();
  });

  it("shows the no-calorie-goal recipe state", async () => {
    seedOnboardedProfile({ dailyCalories: 0 });
    renderApp("/recipe/local-mapo-tofu");

    expect(
      await screen.findByRole("heading", { name: /adjust this meal/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /lower calories/i }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: /view swaps/i })).toBeDisabled();
    expect(
      screen.getByText(/choose a direction to see ingredient swaps/i),
    ).toBeInTheDocument();
  });

  it("localizes the full recipe detail flow", async () => {
    seedOnboardedProfile();
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "zh");
    renderApp("/recipe/local-mapo-tofu");

    expect(
      await screen.findByRole("heading", { name: "麻婆豆腐配糙米饭" }),
    ).toBeInTheDocument();
    expect(screen.getByText("每份估算 · 1 人份")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "更低热量" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "开始烹饪" })).toBeInTheDocument();
  });

  it("searches the mock Supabase recipe database with multiple queries", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/home");

    const search = await screen.findByRole("searchbox", { name: /search dishes/i });
    await user.type(search, "tofu");

    expect(
      await screen.findByText("Ma Po Tofu"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /search results/i }),
    ).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "pasta");
    expect(
      await screen.findByText("Fettuccine Alfredo"),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /fettuccine alfredo/i }),
    );
    expect(
      await screen.findByRole("heading", { name: /fettuccine alfredo/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /home/i }));

    const homeSearch = await screen.findByRole("searchbox", {
      name: /search dishes/i,
    });
    await user.type(homeSearch, "tou");
    expect(
      await screen.findByRole("heading", { name: /close matches/i }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("Ma Po Tofu"),
    ).toBeInTheDocument();

    await user.clear(homeSearch);
    await user.type(homeSearch, "nothing-matches");
    expect(
      await screen.findByText(/no exact match for/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /suggested recipes/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /clear search/i }));
    await user.click(screen.getByRole("button", { name: "Sushi" }));
    expect(
      await screen.findByText("Sushi", { selector: ".recipe-result__copy strong" }),
    ).toBeInTheDocument();
  });

  it("renders the F03 plan and opens the F03b shopping list", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/plan");

    expect(
      await screen.findByRole("heading", { name: /my meal plan/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Spinach & Feta Omelette")).toBeInTheDocument();
    expect(screen.getByText("Chicken Rice Bowl")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /swap meal/i })).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Chicken" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("link", { name: /shopping list/i }));
    expect(
      await screen.findByRole("heading", { name: /shopping list/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("£12.40")).toBeInTheDocument();
    expect(screen.getByText("Chicken thighs")).toBeInTheDocument();
    expect(screen.getByText("Brown rice")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /share list/i })).toBeInTheDocument();
  });

  it("supports the F03b item check-off interaction", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/plan/shopping-list");

    const feta = await screen.findByRole("button", { name: /feta cheese/i });
    expect(feta).toHaveClass("done");

    const chicken = screen.getByRole("button", { name: /chicken thighs/i });
    await user.click(chicken);

    expect(chicken).toHaveClass("done");
    expect(within(chicken).getByText("✓")).toBeInTheDocument();
  });

  it("renders the F04 proactive suggestion without the tab bar", async () => {
    seedOnboardedProfile();
    renderApp("/nudges/preview");

    expect(await screen.findByText("18:42")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /heading home/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Leaving the gym")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cook this/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /other ideas/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /not now/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /why am i seeing this/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: /primary navigation/i }),
    ).not.toBeInTheDocument();
  });

  it("renders the F05 nudge controls and toggles a category", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    renderApp("/nudges/settings");

    expect(
      await screen.findByRole("heading", { name: /nudge settings/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Balanced" })).toHaveClass("on");
    const hydration = screen.getByRole("button", { name: "Hydration reminders" });
    expect(hydration).toHaveAttribute("aria-pressed", "false");
    await user.click(hydration);
    expect(hydration).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Why you got the last nudge")).toBeInTheDocument();
  });

  it("starts the F06 camera preview on entry and releases its stream", async () => {
    seedOnboardedProfile();
    const { stream, track, stop } = createMediaStreamMock();
    const getUserMedia = vi.fn().mockResolvedValue(stream);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    const view = renderApp("/scan");

    await waitFor(() => expect(getUserMedia).toHaveBeenCalledTimes(1));
    expect(getUserMedia).toHaveBeenCalledWith(
      expect.objectContaining({
        audio: false,
        video: expect.objectContaining({
          facingMode: { ideal: "environment" },
        }),
      }),
    );
    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();

    const video = document.querySelector("video");
    expect(video).not.toBeNull();
    await waitFor(() => expect(video?.srcObject).toBe(stream));
    expect(video).toHaveClass("scan-video", "is-live");
    expect(video?.muted).toBe(true);
    expect(video?.playsInline).toBe(true);

    view.unmount();
    expect(stop).toHaveBeenCalledTimes(1);
    expect(track.removeEventListener).toHaveBeenCalledWith(
      "ended",
      expect.any(Function),
    );
  });

  it("stops the F06 camera preview on request and can start it again", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream, stop } = createMediaStreamMock();
    const getUserMedia = vi.fn().mockResolvedValue(stream);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    renderApp("/scan");

    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /stop camera preview/i }),
    );

    expect(stop).toHaveBeenCalledTimes(1);
    expect(document.querySelector("video")?.srcObject).toBeNull();
    expect(screen.getByText("Camera preview off")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /enable camera preview/i }),
    );
    await waitFor(() => expect(getUserMedia).toHaveBeenCalledTimes(2));
    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();
  });

  it("stops the F06 camera preview when the document is hidden or pagehide fires", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream, stop } = createMediaStreamMock();
    const getUserMedia = vi.fn().mockResolvedValue(stream);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    const setVisibility = mockDocumentVisibility("visible");
    renderApp("/scan");

    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();

    await act(async () => setVisibility("hidden"));
    await waitFor(() => expect(stop).toHaveBeenCalledTimes(1));
    expect(screen.getByText("Camera preview off")).toBeInTheDocument();

    await act(async () => setVisibility("visible"));
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(
      screen.queryByRole("button", { name: /take photo/i }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /enable camera preview/i }),
    );
    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();

    await act(async () => window.dispatchEvent(new Event("pagehide")));
    await waitFor(() => expect(stop).toHaveBeenCalledTimes(2));
    expect(screen.getByText("Camera preview off")).toBeInTheDocument();
  });

  it("discards a camera stream that arrives while the document is hidden", async () => {
    seedOnboardedProfile();
    const { stream, stop } = createMediaStreamMock();
    let resolveCamera: (value: MediaStream) => void = () => {};
    const pendingCamera = new Promise<MediaStream>((resolve) => {
      resolveCamera = resolve;
    });
    const getUserMedia = vi.fn().mockReturnValue(pendingCamera);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    const setVisibility = mockDocumentVisibility("visible");
    renderApp("/scan");

    expect(await screen.findByText("Starting camera…")).toBeInTheDocument();

    await act(async () => {
      setVisibility("hidden");
      resolveCamera(stream);
    });

    await waitFor(() => expect(stop).toHaveBeenCalledTimes(1));
    expect(screen.getByText("Camera preview off")).toBeInTheDocument();
    await act(async () => setVisibility("visible"));
    expect(
      screen.queryByRole("button", { name: /take photo/i }),
    ).not.toBeInTheDocument();
  });

  it("reports an ended camera track and allows retry", async () => {
    seedOnboardedProfile();
    const { stream, stop, endTrack } = createMediaStreamMock();
    const getUserMedia = vi.fn().mockResolvedValue(stream);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    renderApp("/scan");

    expect(
      await screen.findByRole("button", { name: /take photo/i }),
    ).toBeInTheDocument();

    await act(async () => endTrack());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /camera preview stopped/i,
    );
    expect(stop).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: /try camera again/i }),
    ).toBeInTheDocument();
  });

  it.each([
    {
      name: "SecurityError",
      message: /browser or security context does not support/i,
      canRetry: false,
    },
    {
      name: "OverconstrainedError",
      message: /does not support the requested preview mode/i,
      canRetry: true,
    },
  ])(
    "maps $name and keeps the demo fallback available",
    async ({ name, message, canRetry }) => {
      seedOnboardedProfile();
      const getUserMedia = vi
        .fn()
        .mockRejectedValue(new DOMException(name, name));
      setGetUserMedia(getUserMedia);
      stubVideoPlayback();
      renderApp("/scan");

      expect(await screen.findByRole("alert")).toHaveTextContent(message);
      expect(
        screen.getByRole("button", { name: /use demo result/i }),
      ).toBeInTheDocument();
      const retry = screen.queryByRole("button", {
        name: /try camera again/i,
      });
      if (canRetry) {
        expect(retry).toBeInTheDocument();
      } else {
        expect(retry).not.toBeInTheDocument();
      }
    },
  );

  it("falls back to the demo scan when camera permission is denied", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const getUserMedia = vi
      .fn()
      .mockRejectedValue(new DOMException("Denied", "NotAllowedError"));
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    renderApp("/scan");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /camera permission needed/i,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      /camera access was denied/i,
    );
    expect(
      screen.getByRole("button", { name: /try camera again/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /log to dinner/i }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /use demo result/i }),
    );
    expect(screen.getByText("Demo result")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /increase portion/i }),
    );
    expect(screen.getByLabelText("Estimated calories")).toHaveTextContent(
      "1,220",
    );
  });

  it("reports an unsupported camera without blocking the demo result", async () => {
    seedOnboardedProfile();
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: undefined,
    });
    renderApp("/scan");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /security context does not support camera preview/i,
    );
    expect(
      screen.queryByRole("button", { name: /try camera again/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /log to dinner/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /use demo result/i }),
    ).toBeInTheDocument();
  });

  it("offers retry when another app is using the camera", async () => {
    seedOnboardedProfile();
    const getUserMedia = vi
      .fn()
      .mockRejectedValue(new DOMException("Busy", "NotReadableError"));
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    renderApp("/scan");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /camera could not start/i,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(/camera is busy/i);
    expect(
      screen.getByRole("button", { name: /try camera again/i }),
    ).toBeInTheDocument();
  });

  it("reports a preview playback failure and releases the stream", async () => {
    seedOnboardedProfile();
    const { stream, stop } = createMediaStreamMock();
    const getUserMedia = vi.fn().mockResolvedValue(stream);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback({ rejectPlay: true });
    renderApp("/scan");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /camera started, but its preview could not play/i,
    );
    expect(stop).toHaveBeenCalledTimes(1);
  });

  it("stops a camera stream that resolves after the scan page unmounts", async () => {
    seedOnboardedProfile();
    const { stream, stop } = createMediaStreamMock();
    let resolveCamera: (value: MediaStream) => void = () => {};
    const pendingCamera = new Promise<MediaStream>((resolve) => {
      resolveCamera = resolve;
    });
    const getUserMedia = vi.fn().mockReturnValue(pendingCamera);
    setGetUserMedia(getUserMedia);
    stubVideoPlayback();
    const view = renderApp("/scan");

    expect(await screen.findByText("Starting camera…")).toBeInTheDocument();

    view.unmount();
    resolveCamera(stream);

    await waitFor(() => expect(stop).toHaveBeenCalledTimes(1));
  });

  it("shows the F06 result only after AI recognition, then updates portion and logs", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream } = createMediaStreamMock();
    setGetUserMedia(vi.fn().mockResolvedValue(stream));
    stubVideoPlayback();
    stubCapture();
    let resolveRecognition!: (value: FoodScanResult) => void;
    mockedRecognizeFoodImage.mockReturnValue(
      new Promise<FoodScanResult>((resolve) => {
        resolveRecognition = resolve;
      }),
    );
    renderApp("/scan");

    expect(await screen.findByText("Scan food")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /beef noodle soup/i }),
    ).not.toBeInTheDocument();
    await waitForLiveCamera();

    await user.click(screen.getByRole("button", { name: /take photo/i }));
    expect(await screen.findByText("Analysing your meal…")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /beef noodle soup/i }),
    ).not.toBeInTheDocument();
    expect(mockedRecognizeFoodImage).toHaveBeenCalledWith(
      expect.any(Blob),
      expect.any(AbortSignal),
    );

    await act(async () => resolveRecognition(AI_FOOD_SCAN_RESULT));

    expect(
      await screen.findByRole("heading", { name: "Beef Noodle Soup" }),
    ).toBeInTheDocument();
    expect(screen.getByText("AI estimate")).toBeInTheDocument();
    expect(screen.getByText(/88% confidence/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Estimated calories")).toHaveTextContent("580");
    expect(screen.getByLabelText("Portion quantity")).toHaveTextContent("1");
    expect(
      screen.queryByRole("navigation", { name: /primary navigation/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /increase portion/i }));
    expect(screen.getByLabelText("Estimated calories")).toHaveTextContent("1,160");
    expect(screen.getByText("62 g")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /log to dinner/i }));
    expect(
      await screen.findByRole("heading", { name: /what.s on your plate today/i }),
    ).toBeInTheDocument();
  });

  it("keeps the F06 sheet hidden on AI failure and offers retry or demo", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream } = createMediaStreamMock();
    setGetUserMedia(vi.fn().mockResolvedValue(stream));
    stubVideoPlayback();
    stubCapture();
    mockedRecognizeFoodImage.mockRejectedValue(
      new FoodScanRequestError("PROVIDER_ERROR", "Provider failed"),
    );
    renderApp("/scan");

    await waitForLiveCamera();
    await user.click(screen.getByRole("button", { name: /take photo/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /could not analyse this photo/i,
    );
    expect(
      screen.queryByRole("heading", { name: /beef noodle soup/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /log to dinner/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /use demo result/i }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /use demo result/i }),
    );
    expect(
      screen.getByRole("heading", { name: "Beef Noodle Soup" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Demo result")).toBeInTheDocument();
  });

  it("keeps the F06 sheet hidden when AI detects no food", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream } = createMediaStreamMock();
    setGetUserMedia(vi.fn().mockResolvedValue(stream));
    stubVideoPlayback();
    stubCapture();
    mockedRecognizeFoodImage.mockRejectedValue(
      new FoodScanRequestError("NO_FOOD", "No food detected", {
        retryable: false,
      }),
    );
    renderApp("/scan");

    await waitForLiveCamera();
    await user.click(screen.getByRole("button", { name: /take photo/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /no food detected/i,
    );
    expect(
      screen.queryByRole("heading", { name: /beef noodle soup/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /use demo result/i }),
    ).toBeInTheDocument();
  });

  it("aborts an in-flight AI request when leaving the scan page", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const { stream } = createMediaStreamMock();
    setGetUserMedia(vi.fn().mockResolvedValue(stream));
    stubVideoPlayback();
    stubCapture();
    let recognitionSignal: AbortSignal | undefined;
    mockedRecognizeFoodImage.mockImplementation((_image, signal) => {
      recognitionSignal = signal;
      return new Promise<FoodScanResult>((_resolve, reject) => {
        signal?.addEventListener("abort", () =>
          reject(new FoodScanRequestError("CANCELLED", "Cancelled")),
        );
      });
    });
    const view = renderApp("/scan");

    await waitForLiveCamera();
    await user.click(screen.getByRole("button", { name: /take photo/i }));
    expect(await screen.findByText("Analysing your meal…")).toBeInTheDocument();

    view.unmount();
    expect(recognitionSignal?.aborted).toBe(true);
  });

  it("keeps v1.0 Me content and persists the large-text preference", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const view = renderApp("/me");

    expect(
      await screen.findByRole("heading", { name: /^Me$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Today’s targets")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Language" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /preview a nudge/i })).toBeInTheDocument();
    expect(screen.getByText(/private by design/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /dietary & cultural preferences/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /notification settings/i }),
    ).toBeInTheDocument();

    const toggle = screen.getByRole("switch", { name: "Large text" });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    await user.click(toggle);

    await waitFor(() =>
      expect(document.documentElement.dataset.textSize).toBe("large"),
    );
    expect(localStorage.getItem(DISPLAY_PREFERENCES_STORAGE_KEY)).toContain(
      '"large"',
    );

    view.unmount();
    renderApp("/me");
    expect(
      await screen.findByRole("switch", { name: "Large text" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("switches between English and Chinese and remembers the choice", async () => {
    const user = userEvent.setup();
    seedOnboardedProfile();
    const firstRender = renderApp("/me");

    expect(
      await screen.findByRole("heading", { name: /^Me/i }),
    ).toBeInTheDocument();

    const languageGroup = screen.getByRole("group", { name: "Language" });
    await user.click(within(languageGroup).getByRole("button", { name: "中文" }));

    expect(screen.getByRole("heading", { name: /^我/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "首页" })).toBeInTheDocument();
    expect(localStorage.getItem("nutripal.v1.language")).toBe("zh");

    firstRender.unmount();
    renderApp("/home");

    expect(await screen.findByText(/晚上好/)).toBeInTheDocument();
  });

  it("uses the exact Figma cuisine emojis", async () => {
    renderApp("/preferences");

    const cuisines = [
      ["Chinese", "🥟"],
      ["Indian", "🍛"],
      ["Italian", "🍝"],
      ["Japanese", "🍣"],
      ["Mexican", "🌮"],
      ["Mediterr.", "🥙"],
      ["British", "🥧"],
      ["Korean", "🍜"],
    ] as const;

    for (const [name, emoji] of cuisines) {
      const tile = await screen.findByRole("button", { name });
      expect(within(tile).getByText(emoji)).toBeInTheDocument();
    }
  });
});
