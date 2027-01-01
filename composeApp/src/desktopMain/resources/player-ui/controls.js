const root = document.getElementById("playerRoot");
const subtitleOverlay = document.getElementById("subtitleOverlay");
const subtitleOverlayText = document.getElementById("subtitleOverlayText");
const seek = document.getElementById("seek");
const positionLabel = document.getElementById("position");
const durationLabel = document.getElementById("duration");
const timeLabel = document.getElementById("timeLabel");
const volumeControl = document.getElementById("volumeControl");
const volumeButton = document.getElementById("volumeButton");
const volumeIcon = document.getElementById("volumeIcon");
const volumeSlider = document.getElementById("volumeSlider");
const bufferingStatus = document.getElementById("bufferingStatus");
const playbackError = document.getElementById("playbackError");
const playbackErrorTitle = document.getElementById("playbackErrorTitle");
const playbackErrorMessage = document.getElementById("playbackErrorMessage");
const playbackErrorAction = document.getElementById("playbackErrorAction");
const playbackErrorClearCache = document.getElementById("playbackErrorClearCache");
const playbackErrorActionLabel = document.getElementById("playbackErrorActionLabel");
const pauseMetadataOverlay = document.getElementById("pauseMetadataOverlay");
const pauseWatchingLabel = document.getElementById("pauseWatchingLabel");
const pauseLogo = document.getElementById("pauseLogo");
const pauseTitle = document.getElementById("pauseTitle");
const pauseEpisodeInfo = document.getElementById("pauseEpisodeInfo");
const pauseEpisodeTitle = document.getElementById("pauseEpisodeTitle");
const pauseDescription = document.getElementById("pauseDescription");
const toggle = document.getElementById("toggle");
const toggleIcon = document.getElementById("toggleIcon");
const toggleLabel = document.getElementById("toggleLabel");
const nextEpisodeButton = document.getElementById("nextEpisodeButton");
const nextEpisodeButtonLabel = document.getElementById("nextEpisodeButtonLabel");
const fullscreenButton = document.getElementById("fullscreenButton");
const externalPlayerButton = document.getElementById("externalPlayerButton");
const pipButton = document.getElementById("pipButton");
const fullscreenIcon = document.getElementById("fullscreenIcon");
const title = document.getElementById("title");
const episode = document.getElementById("episode");
const playbackMetadata = document.querySelector(".metadata");
const streamTitle = document.getElementById("streamTitle");
const providerName = document.getElementById("providerName");
const playerBadges = document.getElementById("playerBadges");
const resizeLabel = document.getElementById("resizeLabel");
const speedLabel = document.getElementById("speedLabel");
const subtitlesLabel = document.getElementById("subtitlesLabel");
const audioLabel = document.getElementById("audioLabel");
const sourcesLabel = document.getElementById("sourcesLabel");
const episodesLabel = document.getElementById("episodesLabel");
const submitIntroButton = document.getElementById("submitIntroButton");
const videoSettingsButton = document.getElementById("videoSettingsButton");
const backButton = document.getElementById("backButton");
const openingOverlay = document.getElementById("openingOverlay");
const openingArtwork = document.getElementById("openingArtwork");
const openingBackButton = document.getElementById("openingBackButton");
const openingFullscreenButton = document.getElementById("openingFullscreenButton");
const openingFullscreenIcon = document.getElementById("openingFullscreenIcon");
const openingLogoSlot = document.getElementById("openingLogoSlot");
const openingLogoBase = document.getElementById("openingLogoBase");
const openingLogoFillClip = document.getElementById("openingLogoFillClip");
const openingLogoFill = document.getElementById("openingLogoFill");
const openingTitle = document.getElementById("openingTitle");
const openingSpinner = document.getElementById("openingSpinner");
const openingLoadingIndicator = window.createLoadingIndicator(openingSpinner);
const bufferingLoadingIndicator = window.createLoadingIndicator(bufferingStatus.querySelector("canvas"));
const openingStatus = document.getElementById("openingStatus");
const openingMessage = document.getElementById("openingMessage");
const openingProgressTrack = document.getElementById("openingProgressTrack");
const openingProgressBar = document.getElementById("openingProgressBar");
const parentalGuide = document.getElementById("parentalGuide");
const parentalGuideLine = document.getElementById("parentalGuideLine");
const parentalGuideList = document.getElementById("parentalGuideList");
const skipPrompt = document.getElementById("skipPrompt");
const skipPromptLabel = document.getElementById("skipPromptLabel");
const skipPromptProgress = document.getElementById("skipPromptProgress");
const nextEpisodeCard = document.getElementById("nextEpisodeCard");
const nextEpisodeThumb = document.getElementById("nextEpisodeThumb");
const nextEpisodeHeader = document.getElementById("nextEpisodeHeader");
const nextEpisodeTitle = document.getElementById("nextEpisodeTitle");
const nextEpisodeStatus = document.getElementById("nextEpisodeStatus");
const nextEpisodeAction = document.getElementById("nextEpisodeAction");
const nextEpisodeExit = document.getElementById("nextEpisodeExit");
const nextEpisodeExitLabel = document.getElementById("nextEpisodeExitLabel");
const sourcesButton = document.getElementById("sourcesButton");
const episodesButton = document.getElementById("episodesButton");
const chaptersButton = document.getElementById("chaptersButton");
const chaptersLabel = document.getElementById("chaptersLabel");
const chapterTitle = document.getElementById("chapterTitle");
const chapterMarks = document.getElementById("chapterMarks");
const chaptersModal = document.getElementById("chaptersModal");
const streamInfoButton = document.getElementById("streamInfoButton");
const streamInfoLabel = document.getElementById("streamInfoLabel");
const streamInfoModal = document.getElementById("streamInfoModal");
const streamInfoContent = document.getElementById("streamInfoContent");
const chaptersPanelTitle = document.getElementById("chaptersPanelTitle");
const chaptersCloseButton = document.getElementById("chaptersCloseButton");
const chapterList = document.getElementById("chapterList");
const audioModal = document.getElementById("audioModal");
const subtitleModal = document.getElementById("subtitleModal");
const speedModal = document.getElementById("speedModal");
const speedOptionList = document.getElementById("speedOptionList");
const speedPanelTitle = document.getElementById("speedPanelTitle");
const audioPanelTitle = document.getElementById("audioPanelTitle");
const audioTrackList = document.getElementById("audioTrackList");
const subtitleTrackList = document.getElementById("subtitleTrackList");
const subtitlePanelTitle = document.getElementById("subtitlePanelTitle");
const subtitleSyncStatus = document.getElementById("subtitleSyncStatus");
const subtitleLanguageRailTitle = document.getElementById("subtitleLanguageRailTitle");
const subtitleOptionsRailTitle = document.getElementById("subtitleOptionsRailTitle");
const subtitleLoadFile = document.getElementById("subtitleLoadFile");
const subtitleDownloadCurrent = document.getElementById("subtitleDownloadCurrent");
const subtitleStyleRail = document.getElementById("subtitleStyleRail");
const subtitleStyleRailTitle = document.getElementById("subtitleStyleRailTitle");
const addonSubtitleList = document.getElementById("addonSubtitleList");
const subtitleStylePanel = document.getElementById("subtitleStylePanel");
const customSubtitleStyleSection = document.getElementById("customSubtitleStyleSection");
const customSubtitleStyleLabel = document.getElementById("customSubtitleStyleLabel");
const customSubtitleStyleToggle = document.getElementById("customSubtitleStyleToggle");
const subtitleDelayLabel = document.getElementById("subtitleDelayLabel");
const subtitleDelayMinus = document.getElementById("subtitleDelayMinus");
const subtitleDelayValue = document.getElementById("subtitleDelayValue");
const subtitleDelayPlus = document.getElementById("subtitleDelayPlus");
const subtitleDelayReset = document.getElementById("subtitleDelayReset");
const subtitleDelayUndo = document.getElementById("subtitleDelayUndo");
const autoSyncLabel = document.getElementById("autoSyncLabel");
const autoSyncReload = document.getElementById("autoSyncReload");
const autoSyncCapture = document.getElementById("autoSyncCapture");
const autoSyncCarousel = document.getElementById("autoSyncCarousel");
const syncCarouselModal = document.getElementById("syncCarouselModal");
const syncCarouselTitle = document.getElementById("syncCarouselTitle");
const syncCarouselDelay = document.getElementById("syncCarouselDelay");
const syncCarouselFollow = document.getElementById("syncCarouselFollow");
const syncCarouselClose = document.getElementById("syncCarouselClose");
const syncCarouselStatus = document.getElementById("syncCarouselStatus");
const syncCarouselTrack = document.getElementById("syncCarouselTrack");
const syncCarouselPosition = document.getElementById("syncCarouselPosition");
const syncCarouselStrip = document.getElementById("syncCarouselStrip");
const syncCarouselSpan = document.getElementById("syncCarouselSpan");
const syncCarouselVerdict = document.getElementById("syncCarouselVerdict");
const syncCarouselFine = document.getElementById("syncCarouselFine");
const syncCarouselSearch = document.getElementById("syncCarouselSearch");
const syncCarouselPrevMatch = document.getElementById("syncCarouselPrevMatch");
const syncCarouselNextMatch = document.getElementById("syncCarouselNextMatch");
const syncCarouselMatches = document.getElementById("syncCarouselMatches");
const syncCarouselLive = document.getElementById("syncCarouselLive");
const syncCarouselOpacity = document.getElementById("syncCarouselOpacity");
const syncCarouselAlign = document.getElementById("syncCarouselAlign");
const syncCarouselHint = document.getElementById("syncCarouselHint");
const syncCarouselGoto = document.getElementById("syncCarouselGoto");
const syncCarouselUndo = document.getElementById("syncCarouselUndo");
const syncCarouselLead = document.getElementById("syncCarouselLead");
const syncCarouselLeadLabel = document.getElementById("syncCarouselLeadLabel");
const syncCarouselLeadDown = document.getElementById("syncCarouselLeadDown");
const syncCarouselLeadUp = document.getElementById("syncCarouselLeadUp");
const syncCarouselLeadValue = document.getElementById("syncCarouselLeadValue");
const syncCarouselReset = document.getElementById("syncCarouselReset");
const autoSyncStatus = document.getElementById("autoSyncStatus");
const autoSyncCueList = document.getElementById("autoSyncCueList");
const fontSizeLabel = document.getElementById("fontSizeLabel");
const fontSizeMinus = document.getElementById("fontSizeMinus");
const fontSizeValue = document.getElementById("fontSizeValue");
const fontSizePlus = document.getElementById("fontSizePlus");
const outlineLabel = document.getElementById("outlineLabel");
const outlineToggle = document.getElementById("outlineToggle");
const subtitleFontLabel = document.getElementById("subtitleFontLabel");
const subtitleFontRow = document.getElementById("subtitleFontRow");
const subtitleFontName = document.getElementById("subtitleFontName");
const subtitleFontModal = document.getElementById("subtitleFontModal");
const subtitleFontModalTitle = document.getElementById("subtitleFontModalTitle");
const subtitleFontList = document.getElementById("subtitleFontList");
const subtitleFontHint = document.getElementById("subtitleFontHint");
const subtitleFontError = document.getElementById("subtitleFontError");
const subtitleFontImport = document.getElementById("subtitleFontImport");
const subtitleFontDone = document.getElementById("subtitleFontDone");
const backgroundColorLabel = document.getElementById("backgroundColorLabel");
const backgroundColorSwatches = document.getElementById("backgroundColorSwatches");
const backgroundOpacityLabel = document.getElementById("backgroundOpacityLabel");
const backgroundOpacityValue = document.getElementById("backgroundOpacityValue");
const backgroundOpacityMinus = document.getElementById("backgroundOpacityMinus");
const backgroundOpacityPlus = document.getElementById("backgroundOpacityPlus");
const outlineColorSection = document.getElementById("outlineColorSection");
const shadowOpacitySection = document.getElementById("shadowOpacitySection");
const shadowSizeSection = document.getElementById("shadowSizeSection");
let fontPickerOpen = false;
const shadowLabel = document.getElementById("shadowLabel");
const shadowToggle = document.getElementById("shadowToggle");
const shadowOpacityLabel = document.getElementById("shadowOpacityLabel");
const shadowOpacityValue = document.getElementById("shadowOpacityValue");
const shadowOpacityMinus = document.getElementById("shadowOpacityMinus");
const shadowOpacityPlus = document.getElementById("shadowOpacityPlus");
const shadowSizeLabel = document.getElementById("shadowSizeLabel");
const shadowSizeValue = document.getElementById("shadowSizeValue");
const shadowSizeMinus = document.getElementById("shadowSizeMinus");
const shadowSizePlus = document.getElementById("shadowSizePlus");
const boldLabel = document.getElementById("boldLabel");
const boldToggle = document.getElementById("boldToggle");
const bottomOffsetLabel = document.getElementById("bottomOffsetLabel");
const bottomOffsetMinus = document.getElementById("bottomOffsetMinus");
const bottomOffsetValue = document.getElementById("bottomOffsetValue");
const bottomOffsetPlus = document.getElementById("bottomOffsetPlus");
const subtitleColorLabel = document.getElementById("subtitleColorLabel");
const subtitleColorSwatches = document.getElementById("subtitleColorSwatches");
const textOpacityLabel = document.getElementById("textOpacityLabel");
const textOpacityMinus = document.getElementById("textOpacityMinus");
const textOpacityValue = document.getElementById("textOpacityValue");
const textOpacityPlus = document.getElementById("textOpacityPlus");
const outlineColorLabel = document.getElementById("outlineColorLabel");
const outlineColorSwatches = document.getElementById("outlineColorSwatches");
const subtitleStyleReset = document.getElementById("subtitleStyleReset");
const sourceModal = document.getElementById("sourceModal");
const sourcePanelTitle = document.getElementById("sourcePanelTitle");
const sourceReloadButton = document.getElementById("sourceReloadButton");
const sourceCloseButton = document.getElementById("sourceCloseButton");
const sourceContextLabel = document.getElementById("sourceContextLabel");
const sourceFilterList = document.getElementById("sourceFilterList");
const sourceList = document.getElementById("sourceList");
const episodesModal = document.getElementById("episodesModal");
const episodeListView = document.getElementById("episodeListView");
const episodeStreamsView = document.getElementById("episodeStreamsView");
const episodesPanelTitle = document.getElementById("episodesPanelTitle");
const episodesCloseButton = document.getElementById("episodesCloseButton");
const seasonFilterList = document.getElementById("seasonFilterList");
const episodeList = document.getElementById("episodeList");
const streamsPanelTitle = document.getElementById("streamsPanelTitle");
const episodeBackButton = document.getElementById("episodeBackButton");
const episodeReloadButton = document.getElementById("episodeReloadButton");
const episodeStreamsCloseButton = document.getElementById("episodeStreamsCloseButton");
const episodeStreamContextLabel = document.getElementById("episodeStreamContextLabel");
const episodeStreamFilterList = document.getElementById("episodeStreamFilterList");
const episodeStreamList = document.getElementById("episodeStreamList");
const submitIntroModal = document.getElementById("submitIntroModal");
const submitIntroPanelTitle = document.getElementById("submitIntroPanelTitle");
const submitIntroCloseButton = document.getElementById("submitIntroCloseButton");
const segmentTypeLabel = document.getElementById("segmentTypeLabel");
const segmentIntroButton = document.getElementById("segmentIntroButton");
const segmentRecapButton = document.getElementById("segmentRecapButton");
const segmentOutroButton = document.getElementById("segmentOutroButton");
const startTimeLabel = document.getElementById("startTimeLabel");
const endTimeLabel = document.getElementById("endTimeLabel");
const submitIntroStartInput = document.getElementById("submitIntroStartInput");
const submitIntroEndInput = document.getElementById("submitIntroEndInput");
const captureStartButton = document.getElementById("captureStartButton");
const captureEndButton = document.getElementById("captureEndButton");
const submitIntroStatus = document.getElementById("submitIntroStatus");
const submitIntroCancelButton = document.getElementById("submitIntroCancelButton");
const submitIntroSubmitButton = document.getElementById("submitIntroSubmitButton");
const p2pConsentModal = document.getElementById("p2pConsentModal");
const p2pConsentTitle = document.getElementById("p2pConsentTitle");
const p2pConsentCloseButton = document.getElementById("p2pConsentCloseButton");
const p2pConsentBody = document.getElementById("p2pConsentBody");
const p2pConsentCancelButton = document.getElementById("p2pConsentCancelButton");
const p2pConsentEnableButton = document.getElementById("p2pConsentEnableButton");
const playerToast = document.getElementById("playerToast");
const playerToastIcon = document.getElementById("playerToastIcon");
const playerToastIconUse = document.getElementById("playerToastIconUse");
const playerToastText = document.getElementById("playerToastText");

let state = {
  title: "",
  episodeText: "",
  streamTitle: "",
  providerName: "",
  pauseOverlayEnabled: false,
  pauseOverlayWatchingLabel: "You're watching",
  pauseOverlayLogo: "",
  pauseOverlayEpisodeInfo: "",
  pauseOverlayEpisodeTitle: "",
  pauseOverlayDescription: "",
  resizeModeLabel: "Fit",
  playbackSpeedLabel: "1x",
  holdToSpeedEnabled: true,
  holdToSpeedValue: 2.0,
  isFullscreen: false,
  volumeLevel: null,
  subtitlesLabel: "Subs",
  audioLabel: "Audio",
  sourcesLabel: "Sources",
  episodesLabel: "Episodes",
  externalPlayerLabel: "External",
  playLabel: "Play",
  pauseLabel: "Pause",
  closeLabel: "Close player",
  lockLabel: "Lock player controls",
  muteLabel: "Mute",
  unmuteLabel: "Unmute",
  showRemainingTimeLabel: "Show remaining time",
  showElapsedTimeLabel: "Show elapsed time",
  unlockLabel: "Unlock player controls",
  submitIntroLabel: "Submit Intro",
  videoSettingsLabel: "Video settings",
  playbackErrorTitle: "Playback error",
  playbackErrorMessage: "",
  playbackErrorActionLabel: "Go back",
  sourcesPanelTitle: "Sources",
  episodesPanelTitle: "Episodes",
  streamsPanelTitle: "Streams",
  allFilterLabel: "All",
  reloadLabel: "Reload",
  backLabel: "Back",
  panelCloseLabel: "Close",
  cancelLabel: "Cancel",
  playingLabel: "Playing",
  noStreamsLabel: "No streams found",
  noEpisodesLabel: "No episodes available",
  submitIntroPanelTitle: "Submit Timestamps",
  submitIntroSegmentTypeLabel: "SEGMENT TYPE",
  submitIntroSegmentIntroLabel: "Intro",
  submitIntroSegmentRecapLabel: "Recap",
  submitIntroSegmentOutroLabel: "Outro",
  submitIntroStartTimeLabel: "START TIME (MM:SS)",
  submitIntroEndTimeLabel: "END TIME (MM:SS)",
  submitIntroCaptureLabel: "Capture",
  submitIntroSubmitLabel: "Submit",
  p2pConsentTitle: "P2P Streaming",
  p2pConsentBody: "",
  p2pConsentEnableLabel: "Enable P2P",
  p2pConsentCancelLabel: "Cancel",
  audioTracksPanelTitle: "Audio Tracks",
  noAudioTracksLabel: "No audio tracks available",
  subtitlesPanelTitle: "Subtitles",
  subtitleLanguagesLabel: "Languages",
  subtitleBuiltInTabLabel: "Built-in",
  subtitleAddonsTabLabel: "Addons",
  subtitleStyleTabLabel: "Style",
  customSubtitleStyleLabel: "Customize ASS/SSA styling",
  forcedLabel: "Forced",
  noneLabel: "None",
  noSubtitlesLabel: "No subtitles found",
  subtitleDelayLabel: "Subtitle Delay",
  resetLabel: "Reset",
  autoSyncLabel: "Auto Sync",
  reloadSmallLabel: "Reload",
  captureLineLabel: "Capture",
  selectAddonSubtitleFirstLabel: "Select an addon subtitle first",
  loadingSubtitleLinesLabel: "Loading subtitle lines...",
  showMoreLabel: "Show more",
  showLessLabel: "Show less",
  fontSizeLabel: "Font Size",
  outlineLabel: "Outline",
  boldLabel: "Bold",
  bottomOffsetLabel: "Bottom Offset",
  colorLabel: "Color",
  textOpacityLabel: "Text Opacity",
  outlineColorLabel: "Outline Color",
  noSubtitleLinesFoundLabel: "No subtitle lines found",
  resetDefaultsLabel: "Reset Defaults",
  onLabel: "On",
  offLabel: "Off",
  themeAccentColor: "#2f6fed",
  themeAccentGradientColors: [],
  themeAccentStrongColor: "#3c7bff",
  themeOnAccentColor: "#fff",
  themeFocusColor: "#9ecaff",
  themeSelectedSurfaceColor: "#26384f",
  themeSelectedSurfaceHoverColor: "#2d4565",
  themeSelectedRingColor: "rgba(47, 111, 237, .35)",
  themeTimelineFillColor: "#fff",
  themeTimelineTrackColor: "rgba(255, 255, 255, .3)",
  themeBufferingColor: "#fff",
  themeBufferingTrackColor: "rgba(255, 255, 255, .35)",
  themeControlForegroundColor: "#fff",
  themeSurfaceElevatedColor: "#16171d",
  themeSurfaceCardColor: "rgba(255, 255, 255, .08)",
  themeSurfacePopoverColor: "rgba(255, 255, 255, .08)",
  themeTextPrimaryColor: "#fff",
  themeTextSecondaryColor: "rgba(255, 255, 255, .72)",
  themeTextMutedColor: "rgba(255, 255, 255, .6)",
  themeBorderDefaultColor: "rgba(255, 255, 255, .12)",
  isPlaying: false,
  isLoading: true,
  controlsVisible: true,
  parentalWarnings: [],
  showParentalGuide: false,
  showOpeningOverlay: false,
  openingArtwork: "",
  openingLogo: "",
  openingTitle: "",
  openingMessage: "",
  openingProgress: null,
  skipPromptVisible: false,
  skipPromptLabel: "Skip",
  skipPromptStartMs: 0,
  skipPromptEndMs: 0,
  skipPromptDismissed: false,
  nextEpisodeVisible: false,
  nextEpisodeHeaderLabel: "Next episode",
  nextEpisodeTitle: "",
  nextEpisodeThumbnail: "",
  nextEpisodeThumbnailBlurred: false,
  nextEpisodeThumbnailHidden: false,
  nextEpisodeTitleHidden: false,
  nextEpisodeStatus: "",
  nextEpisodeActionLabel: "Play",
  nextEpisodePlayable: false,
  nextEpisodeExitLabel: "",
  showSubmitIntro: false,
  showVideoSettings: false,
  showSources: false,
  showEpisodes: false,
  showExternalPlayer: false,
  durationMs: 0,
  positionMs: 0,
  bufferedPositionMs: 0,
  audioTracks: [],
  subtitleTracks: [],
  sourceIsLoading: false,
  sourceFilters: [],
  sourceItems: [],
  episodeItems: [],
  episodeSeasons: [],
  episodeStreamsVisible: false,
  episodeStreamsIsLoading: false,
  selectedEpisodeLabel: "",
  episodeStreamFilters: [],
  episodeStreamItems: [],
  blurUnwatchedEpisodes: false,
  submitIntroSegmentType: "intro",
  submitIntroStartTime: "00:00",
  submitIntroEndTime: "00:00",
  isSubmitIntroSubmitting: false,
  submitIntroStatusMessage: "",
  showP2pConsent: false,
  subtitleActiveTab: "BuiltIn",
  subtitleLanguageItems: [],
  subtitleOptionItems: [],
  selectedSubtitleLanguageKey: "__off__",
  selectedSubtitleOptionId: "",
  addonSubtitleItems: [],
  isLoadingAddonSubtitles: false,
  selectedAddonSubtitleId: "",
  useCustomSubtitles: false,
  showCustomSubtitleStyleToggle: false,
  customSubtitleStylingEnabled: false,
  subtitleOverlayEnabled: false,
  subtitleDelayMs: 0,
  hasSelectedAddonSubtitle: false,
  subtitleAutoSyncCapturedPositionMs: -1,
  subtitleAutoSyncCues: [],
  subtitleCarouselCues: [],
  subtitleBaseDelayMs: 0,
  subtitleAutoSyncIsLoading: false,
  subtitleAutoSyncErrorMessage: "",
  subtitleStyle: {
    textColor: "#FFFFFFFF",
    outlineColor: "#FF000000",
    outlineEnabled: true,
    bold: false,
    fontSizeSp: 18,
    bottomOffset: 20,
  },
  subtitleColorSwatches: [],
  subtitleOutlineColorSwatches: [],
  closeModalsToken: 0,
  submitIntroContentKey: "",
  notificationMessage: "",
  notificationToken: 0,
};
let isScrubbing = false;
let scrubPositionMs = 0;
let tapTimer = 0;
let activeModal = "";
let pressedButton = null;
let focusedActionCommand = "";
let sourceFilterId = "";
let sourceVirtualKey = "";
let sourceVirtualItems = [];
let sourceVirtualHeights = [];
let sourceVirtualOffsets = [];
let sourceVirtualTotalHeight = 0;
let sourceVirtualSpacer = null;
let sourceVirtualRenderRaf = 0;
let appliedRememberedVolume = false;
let rememberedEpisodeSeason = null;
let currentEpisodeStreamItems = [];
let currentEpisodeItems = [];
let selectedEpisodeSeason = null;
let episodeStreamFilterId = "";
let activeSubtitleLanguageKey = "";
let pendingSubtitleOptionId = "";
let pendingIsPlaying = null;
let pendingPlaybackTimer = 0;
let lastNativeIsPlaying = true;
let suppressNextPointerToggleClick = false;
let pendingCustomSubtitleStyling = null;
let pendingCustomSubtitleStylingTimer = 0;
const clearPendingCustomSubtitleStyling = () => {
  pendingCustomSubtitleStyling = null;
  window.clearTimeout(pendingCustomSubtitleStylingTimer);
  pendingCustomSubtitleStylingTimer = 0;
};
let pendingSpeedIndex = null;
let pendingSpeedTimer = 0;
let submitIntroDraft = {
  contentKey: "",
  segmentType: "intro",
  startTime: "00:00",
  endTime: "00:00",
  status: "",
};
let hasReceivedPlayerControls = false;
let parentalGuideRunId = 0;
let parentalGuideStartedKey = "";
let parentalGuideCompletedKey = "";
let skipPromptKey = "";
let skipPromptWasDismissed = false;
let skipPromptAutoHidden = false;
let skipPromptAutoHideTimer = 0;
let skipPromptAutoHideActive = false;
let skipPromptLiftTimer = 0;
let pauseMetadataReady = false;
let pauseMetadataTimer = 0;
let pauseMetadataEligibilityKey = "";
let chromeAutoHideTimer = 0;
let chromeAutoHideKey = "";
let chromeAutoHideActivity = 0;
let chromeInteractionLastNotedAt = 0;
let isChromePointerInside = false;
let isChromePointerDown = false;
let isChromeFocusInside = false;
let nativeViewportTimer = 0;
let playerToastTimer = 0;
let playerToastToken = 0;
let pendingSettingToastCommand = "";
let pendingSettingToastToken = 0;
let timeLabelShowRemaining = false;
let isPipLocked = false;
const pipLockButton = document.getElementById("pipLockButton");
const animeUpscalerButton = document.getElementById("animeUpscalerButton");
const animeUpscalerBadge = document.getElementById("animeUpscalerBadge");
let lastAnimeUpscalerLabel = null;
animeUpscalerButton.addEventListener("click", event => {
  event.stopPropagation();
  send("animeUpscalerCycle", 0);
});
animeUpscalerButton.addEventListener("contextmenu", event => {
  event.preventDefault();
  event.stopPropagation();
  send("animeUpscalerCycle", -1);
});
const pipLockOverlay = document.getElementById("pipLockOverlay");
const pipLockBadge = document.getElementById("pipLockBadge");
const pipLockLabel = () => String(state.lockLabel || "Lock player controls").trim();
const pipUnlockLabel = () => String(state.unlockLabel || "Unlock player controls").trim();
const setTextContent = (element, text) => {
  const value = String(text ?? "");
  const only = element.firstChild;
  if (only && only === element.lastChild && only.nodeType === 3) {
    if (only.data !== value) only.data = value;
  } else if (value || only) {
    element.textContent = value;
  }
};

const setAttr = (element, name, value) => {
  const text = String(value);
  if (element.getAttribute(name) !== text) element.setAttribute(name, text);
};

const syncPipLockLabels = () => {
  const lockLabel = isPipLocked ? pipUnlockLabel() : pipLockLabel();
  if (pipLockButton) {
    setAttr(pipLockButton, "aria-label", lockLabel);
    setAttr(pipLockButton, "title", lockLabel);
  }
  if (pipLockBadge) {
    const unlockLabel = pipUnlockLabel();
    setAttr(pipLockBadge, "aria-label", unlockLabel);
    setAttr(pipLockBadge, "title", unlockLabel);
  }
};
const setPipLocked = locked => {
  isPipLocked = locked;
  if (locked && document.body.style.cursor && document.body.style.cursor.includes("resize")) {
    document.body.style.cursor = "";
  }
  root.classList.toggle("pip-locked", locked);
  if (pipLockButton) {
    pipLockButton.setAttribute("aria-pressed", String(locked));
    const useEl = pipLockButton.querySelector("use");
    if (useEl) useEl.setAttribute("href", locked ? "#icon-lock-open" : "#icon-lock");
  }
  if (pipLockOverlay) {
    pipLockOverlay.setAttribute("aria-hidden", "true");
  }
  if (pipLockBadge) {
    pipLockBadge.hidden = !locked;
  }
  syncPipLockLabels();
};
const prefersReducedMotion = window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const modalTransitionMs = prefersReducedMotion ? 1 : 240;
const chromeAutoHideDelayMs = 3500;
const chromeActivityThrottleMs = 300;
const playerToastDurationMs = 1400;
const chromeInteractionSelector = [
  "button",
  "input",
  "textarea",
  "select",
  "[contenteditable='true']",
  ".header-actions",
  ".center-controls",
  ".progress",
  ".modal-layer",
  ".skip-prompt",
  ".next-episode-card",
].join(",");

const send = (type, value = 0) => {
  const bridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.player;
  if (bridge) {
    bridge.postMessage({ type, value });
    return;
  }
  const webViewBridge = window.chrome && window.chrome.webview;
  if (webViewBridge) webViewBridge.postMessage({ type, value });
};

const syncFullscreenButtons = () => {
  const isFullscreen = Boolean(state.isFullscreen);
  const icon = isFullscreen ? "#icon-fullscreen-exit" : "#icon-fullscreen";
  const label = isFullscreen ? "Exit fullscreen" : "Enter fullscreen";
  if (fullscreenIcon) setAttr(fullscreenIcon, "href", icon);
  if (openingFullscreenIcon) setAttr(openingFullscreenIcon, "href", icon);
  if (fullscreenButton) setAttr(fullscreenButton, "aria-label", label);
  if (openingFullscreenButton) setAttr(openingFullscreenButton, "aria-label", label);
};

const togglePlayerFullscreen = (fromEscape = false) => {
  send("toggleFullscreen", fromEscape ? 1 : 0);
};

const hidePlayerToast = token => {
  if (!playerToast || (token != null && token !== playerToastToken)) return;
  if (isSpeedBoosting) {
    const speedValueFormatted = formatSpeedBoostString(normalizedSpeedBoost());
    showPlayerToast(`${speedValueFormatted}x`, { icon: "icon-speed", persistent: true });
    return;
  }
  playerToast.classList.remove("visible");
  playerToast.setAttribute("aria-hidden", "true");
};

const showPlayerToast = (message, { durationMs = playerToastDurationMs, icon = null, persistent = false } = {}) => {
  const cleanMessage = String(message || "").trim();
  if (!playerToast || !playerToastText || !cleanMessage) return;
  window.clearTimeout(playerToastTimer);
  playerToastToken += 1;
  const token = playerToastToken;
  playerToastText.textContent = cleanMessage;
  if (playerToastIcon && playerToastIconUse) {
    if (icon) {
      playerToastIconUse.setAttribute("href", icon.startsWith("#") ? icon : `#${icon}`);
      playerToastIcon.removeAttribute("hidden");
    } else {
      playerToastIcon.setAttribute("hidden", "hidden");
    }
  }
  playerToast.setAttribute("aria-hidden", "false");
  playerToast.classList.add("visible");
  if (!persistent && durationMs > 0) {
    playerToastTimer = window.setTimeout(() => hidePlayerToast(token), durationMs);
  }
};

const settingToastLabel = command => {
  if (command === "resize") return state.resizeModeLabel || "Fit";
  if (command === "speed") return state.playbackSpeedLabel || "1x";
  return "";
};

const maxVolumeLevel = 2;
const standardMaxVolumeLevel = 1;
const volumeStepLevel = 0.05;

const clampVolumeLevel = level => Math.max(0, Math.min(maxVolumeLevel, level));

const volumeToastLabel = (fallbackDelta = 0) => {
  const volumeLevel = state.volumeLevel;
  if (typeof volumeLevel === "number" && Number.isFinite(volumeLevel)) {
    const percent = Math.round(clampVolumeLevel(volumeLevel) * 100);
    const mutedStr = state.mutedLabel || "";
    const volumeFormat = state.volumeLevelLabelFormat || "";
    return percent === 0 ? mutedStr : volumeFormat.replace("%s", `${percent}%`).replace("%1$s", `${percent}%`);
  }
  return "";
};

const syncVolumeControl = () => {
  if (!volumeControl || !volumeSlider || !volumeIcon) return;
  const volumeLevel = state.volumeLevel;
  const hasLevel = typeof volumeLevel === "number" && Number.isFinite(volumeLevel);
  const clampedLevel = hasLevel ? clampVolumeLevel(volumeLevel) : 1;
  const percent = Math.round(clampedLevel * 100);
  const sliderPosition = Math.round((clampedLevel / maxVolumeLevel) * 100);
  const mutedStr = state.mutedLabel || "";
  const volumeFormat = state.volumeLevelLabelFormat || "";
  const label = percent === 0 ? mutedStr : volumeFormat.replace("%s", `${percent}%`).replace("%1$s", `${percent}%`);
  volumeControl.style.setProperty("--volume-position", `${sliderPosition}%`);
  volumeSlider.value = String(percent);
  volumeSlider.setAttribute("aria-label", label);
  volumeSlider.setAttribute("aria-valuetext", percent > 100 ? `${percent}%, boosted` : `${percent}%`);
  volumeSlider.setAttribute("title", label);
  volumeIcon.setAttribute("href", percent === 0 ? "#icon-volume-muted" : "#icon-volume");
  if (volumeButton) {
    const btnLabel = percent === 0 ? (state.unmuteLabel || "Unmute") : (state.muteLabel || "Mute");
    volumeButton.setAttribute("aria-label", btnLabel);
    volumeButton.setAttribute("title", btnLabel);
  }
};

const seekToastLabel = command => {
  if (command === "seekBack" || command === "keyboardSeekBack") return "-10s";
  if (command === "seekForward" || command === "keyboardSeekForward") return "+10s";
  if (command === "pictureInPicture" || command === "pip") return state.pipLabel || "";
  return "";
};

const showCommandToast = command => {
  queueSettingToast(command);
  const seekLabel = seekToastLabel(command);
  if (seekLabel) {
    showPlayerToast(seekLabel);
  }
};

const queueSettingToast = command => {
  if (command !== "resize" && command !== "speed") return;
  pendingSettingToastCommand = command;
  pendingSettingToastToken += 1;
  const token = pendingSettingToastToken;
  window.setTimeout(() => {
    if (pendingSettingToastCommand !== command || pendingSettingToastToken !== token) return;
    const icon = command === "speed" ? "icon-speed" : command === "resize" ? "icon-aspect" : null;
    showPlayerToast(settingToastLabel(command), { icon });
  }, 900);
  window.setTimeout(() => {
    if (pendingSettingToastCommand !== command || pendingSettingToastToken !== token) return;
    pendingSettingToastCommand = "";
  }, 2500);
};

const animationDelay = ms => new Promise(resolve => {
  window.setTimeout(resolve, prefersReducedMotion ? 1 : ms);
});

const normalizedParentalWarnings = () =>
  Array.isArray(state.parentalWarnings)
    ? state.parentalWarnings
        .map(warning => ({
          label: String(warning && warning.label || "").trim(),
          severity: String(warning && warning.severity || "").trim(),
        }))
        .filter(warning => warning.label || warning.severity)
        .slice(0, 5)
    : [];

const parentalWarningKey = warnings =>
  warnings.map(warning => `${warning.label}\u0000${warning.severity}`).join("\u0001");

const hideParentalGuide = () => {
  root.classList.remove("parental-visible", "parental-line-visible");
  parentalGuide.setAttribute("aria-hidden", "true");
  parentalGuideList.querySelectorAll(".parental-guide-row").forEach(row => {
    row.classList.remove("visible");
  });
};

const renderParentalGuideRows = warnings => {
  parentalGuideList.innerHTML = "";
  const rowHeight = 18;
  const rowGap = 2;
  const totalHeight = warnings.length > 0
    ? (rowHeight * warnings.length) + (rowGap * (warnings.length - 1))
    : 0;
  parentalGuideLine.style.height = `${totalHeight}px`;

  warnings.forEach(warning => {
    const row = document.createElement("div");
    row.className = "parental-guide-row";

    const label = document.createElement("span");
    label.className = "parental-guide-label";
    label.textContent = warning.label;

    const separator = document.createElement("span");
    separator.className = "parental-guide-separator";
    separator.textContent = " · ";

    const severity = document.createElement("span");
    severity.className = "parental-guide-severity";
    severity.textContent = warning.severity;

    row.appendChild(label);
    row.appendChild(separator);
    row.appendChild(severity);
    parentalGuideList.appendChild(row);
  });
};

const runParentalGuideAnimation = async (warnings, key, runId) => {
  renderParentalGuideRows(warnings);
  parentalGuide.setAttribute("aria-hidden", "false");
  root.classList.add("parental-visible");
  await animationDelay(300);
  if (runId !== parentalGuideRunId) return;

  root.classList.add("parental-line-visible");
  await animationDelay(400);
  if (runId !== parentalGuideRunId) return;

  const rows = Array.from(parentalGuideList.querySelectorAll(".parental-guide-row"));
  for (const row of rows) {
    await animationDelay(80);
    if (runId !== parentalGuideRunId) return;
    row.classList.add("visible");
    await animationDelay(200);
    if (runId !== parentalGuideRunId) return;
  }

  await animationDelay(5000);
  if (runId !== parentalGuideRunId) return;

  for (const row of rows.slice().reverse()) {
    await animationDelay(60);
    if (runId !== parentalGuideRunId) return;
    row.classList.remove("visible");
    await animationDelay(150);
    if (runId !== parentalGuideRunId) return;
  }

  await animationDelay(100);
  if (runId !== parentalGuideRunId) return;
  root.classList.remove("parental-line-visible");

  await animationDelay(300);
  if (runId !== parentalGuideRunId) return;

  await animationDelay(200);
  if (runId !== parentalGuideRunId) return;
  root.classList.remove("parental-visible");
  await animationDelay(300);
  if (runId !== parentalGuideRunId) return;
  parentalGuide.setAttribute("aria-hidden", "true");
  parentalGuideCompletedKey = key;
  send("parentalGuideComplete", 0);
};

const syncParentalGuide = showOpening => {
  const warnings = normalizedParentalWarnings();
  const shouldShow = Boolean(state.showParentalGuide && warnings.length && !showOpening);
  if (!shouldShow) {
    parentalGuideRunId += 1;
    parentalGuideStartedKey = "";
    if (!state.showParentalGuide) {
      parentalGuideCompletedKey = "";
    }
    hideParentalGuide();
    return;
  }

  const key = parentalWarningKey(warnings);
  if (parentalGuideStartedKey === key || parentalGuideCompletedKey === key) return;
  parentalGuideStartedKey = key;
  parentalGuideRunId += 1;
  runParentalGuideAnimation(warnings, key, parentalGuideRunId);
};

const cssColorOrFallback = (value, fallback) => {
  const text = String(value || "").trim();
  return /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))$/.test(text) ? text : fallback;
};

const applyTheme = () => {
  const style = document.documentElement.style;
  const gradientColors = Array.isArray(state.themeAccentGradientColors)
    ? state.themeAccentGradientColors.map(color => cssColorOrFallback(color, "")).filter(Boolean)
    : [];
  const loadingColors = gradientColors.length > 0
    ? gradientColors
    : [cssColorOrFallback(state.themeAccentColor, "#2f6fed")];
  openingLoadingIndicator.setColors(loadingColors);
  bufferingLoadingIndicator.setColors(loadingColors);
  if (gradientColors.length > 1) {
    style.setProperty("--theme-accent-gradient", `linear-gradient(to right, ${gradientColors.join(", ")})`);
    style.setProperty("--theme-accent-gradient-vertical", `linear-gradient(to bottom, ${gradientColors.join(", ")})`);
  } else {
    style.removeProperty("--theme-accent-gradient");
    style.removeProperty("--theme-accent-gradient-vertical");
  }
  const setColor = (name, value, fallback) => {
    style.setProperty(name, cssColorOrFallback(value, fallback));
  };
  setColor("--theme-accent", state.themeAccentColor, "#2f6fed");
  setColor("--theme-accent-strong", state.themeAccentStrongColor, "#3c7bff");
  setColor("--theme-on-accent", state.themeOnAccentColor, "#fff");
  setColor("--theme-focus", state.themeFocusColor, "#9ecaff");
  setColor("--theme-selected-surface", state.themeSelectedSurfaceColor, "#26384f");
  setColor("--theme-selected-surface-hover", state.themeSelectedSurfaceHoverColor, "#2d4565");
  setColor("--theme-selected-ring", state.themeSelectedRingColor, "rgba(47, 111, 237, .35)");
  setColor("--theme-timeline-fill", state.themeTimelineFillColor, "#fff");
  setColor("--theme-timeline-track", state.themeTimelineTrackColor, "rgba(255, 255, 255, .3)");
  setColor("--theme-buffering", state.themeBufferingColor, "#fff");
  setColor("--theme-buffering-track", state.themeBufferingTrackColor, "rgba(255, 255, 255, .35)");
  setColor("--theme-control-foreground", state.themeControlForegroundColor, "#fff");
  setColor("--theme-surface-elevated", state.themeSurfaceElevatedColor, "#16171d");
  setColor("--theme-surface-card", state.themeSurfaceCardColor, "rgba(255, 255, 255, .08)");
  setColor("--theme-surface-popover", state.themeSurfacePopoverColor, "rgba(255, 255, 255, .08)");
  setColor("--theme-text-primary", state.themeTextPrimaryColor, "#fff");
  setColor("--theme-text-secondary", state.themeTextSecondaryColor, "rgba(255, 255, 255, .72)");
  setColor("--theme-text-muted", state.themeTextMutedColor, "rgba(255, 255, 255, .6)");
  setColor("--theme-border-default", state.themeBorderDefaultColor, "rgba(255, 255, 255, .12)");
  setColor("--theme-danger", state.themeDangerColor, "#e36a8a");
};

const formatTime = milliseconds => {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) milliseconds = 0;
  const total = Math.floor(milliseconds / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const setProgress = (positionMs, durationMs, bufferedPositionMs) => {
  const percent = durationMs > 0 ? Math.max(0, Math.min(100, positionMs / durationMs * 100)) : 0;
  const bufferPercent = bufferedPositionMs > 0 ?
    Math.max(0, Math.min(100, bufferedPositionMs / durationMs * 100)) : 0;
  seek.value = Math.round(percent * 10);
  seek.style.setProperty("--progress", `${percent}%`);
  seek.style.setProperty("--bufferProgress", `${bufferPercent}%`);
  setTextContent(positionLabel, formatTime(positionMs));
  setTextContent(durationLabel, formatTime(durationMs));
  if (timeLabel) {
    durationMs = durationMs - (durationMs % 1000);
    if (timeLabelShowRemaining) {
      let remainingTimeMs = durationMs - positionMs + (positionMs % 1000 == 0 ? 0 : 1000);
      setTextContent(timeLabel, `-${formatTime(remainingTimeMs)}`);
    } else {
      setTextContent(timeLabel, `${formatTime(positionMs)} / ${formatTime(durationMs)}`);
    }
  }
};

const setText = (element, text) => {
  setTextContent(element, text || "");
  element.hidden = !text;
};

function formatCssColor(colorStr) {
  if (!colorStr) return null;
  let str = String(colorStr).trim();
  if (!str) return null;
  const hex = str.replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return '#' + hex;
  }
  if (/^[0-9a-fA-F]{8}$/.test(hex)) {
    const a = parseInt(hex.substring(0, 2), 16) / 255;
    const r = parseInt(hex.substring(2, 4), 16);
    const g = parseInt(hex.substring(4, 6), 16);
    const b = parseInt(hex.substring(6, 8), 16);
    if (a <= 0) return null;
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
  }
  return str.startsWith('#') ? str : '#' + str;
}

let playerBadgesSignature = "";

const renderPlayerBadges = () => {
  const badges = Array.isArray(state.badges) ? state.badges : [];
  const signature = JSON.stringify(badges);
  if (signature === playerBadgesSignature) return;
  playerBadgesSignature = signature;
  playerBadges.textContent = "";
  badges.forEach((badge) => {
    const chip = document.createElement("span");
    chip.className = "player-badge";
    if (String(badge.tagStyle || "").toLowerCase() === "filled") {
      const bg = formatCssColor(badge.tagColor);
      if (bg) chip.style.background = bg;
    }
    const borderColor = formatCssColor(badge.borderColor);
    if (borderColor) chip.style.borderColor = borderColor;
    const image = document.createElement("img");
    image.alt = badge.name || "";
    image.draggable = false;
    image.addEventListener("error", () => chip.remove());
    image.addEventListener("load", () => { playerBadges.hidden = !playerBadges.childElementCount; });
    image.src = badge.imageUrl;
    chip.appendChild(image);
    playerBadges.appendChild(chip);
  });
  playerBadges.hidden = badges.length === 0;
};

const setVisible = (element, visible) => {
  element.hidden = !visible;
};

const setActionButtonLabel = (command, label) => {
  const button = document.querySelector(`.action[data-command="${command}"]`);
  if (!button) return;
  const text = String(label || "").trim();
  if (!text) return;
  setAttr(button, "aria-label", text);
  setAttr(button, "title", text);
};

const setImageVisualState = (element, stateName) => {
  const frame = element.parentElement;
  [element, frame].filter(Boolean).forEach(target => {
    target.classList.remove("image-loading", "image-loaded", "image-error");
    if (stateName) target.classList.add(`image-${stateName}`);
  });
};

const setImageSource = (element, source) => {
  const url = String(source || "").trim();
  if (!url) {
    element.removeAttribute("src");
    element.removeAttribute("data-loaded-src");
    setImageVisualState(element, "");
    return "";
  }
  const currentUrl = element.getAttribute("src") || "";
  const loadedUrl = element.getAttribute("data-loaded-src") || "";
  if (currentUrl !== url) {
    element.setAttribute("decoding", "async");
    setImageVisualState(element, "loading");
    element.onload = () => {
      if (element.getAttribute("src") !== url) return;
      element.setAttribute("data-loaded-src", url);
      window.requestAnimationFrame(() => setImageVisualState(element, "loaded"));
    };
    element.onerror = () => {
      if (element.getAttribute("src") !== url) return;
      element.removeAttribute("data-loaded-src");
      setImageVisualState(element, "error");
    };
    element.setAttribute("src", url);
    if (element.complete && element.naturalWidth > 0) {
      element.onload();
    }
  } else if (loadedUrl === url) {
    setImageVisualState(element, "loaded");
  }
  return url;
};

const resetPauseMetadataTimer = () => {
  window.clearTimeout(pauseMetadataTimer);
  pauseMetadataTimer = 0;
  pauseMetadataReady = false;
  pauseMetadataEligibilityKey = "";
};

const syncPauseMetadataTimer = showOpening => {
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  const eligible = Boolean(!state.isPlaying && !state.isLoading && durationMs > 0 && !showOpening);
  const key = eligible ? `${Math.round(durationMs)}:${state.title || ""}:${state.pauseOverlayEpisodeInfo || ""}` : "";
  if (!eligible) {
    resetPauseMetadataTimer();
    return;
  }
  if (pauseMetadataEligibilityKey === key) return;
  window.clearTimeout(pauseMetadataTimer);
  pauseMetadataReady = false;
  pauseMetadataEligibilityKey = key;
  pauseMetadataTimer = window.setTimeout(() => {
    pauseMetadataTimer = 0;
    pauseMetadataReady = true;
    renderChrome();
  }, prefersReducedMotion ? 1 : 5000);
};

const renderPauseMetadataOverlay = showOpening => {
  syncPauseMetadataTimer(showOpening);

  const logoUrl = setImageSource(pauseLogo, state.pauseOverlayLogo);
  const titleText = String(state.title || "").trim();
  const episodeInfo = String(state.pauseOverlayEpisodeInfo || state.providerName || "").trim();
  const episodeTitleText = String(state.pauseOverlayEpisodeTitle || "").trim();
  const descriptionText = String(state.pauseOverlayDescription || "").trim();
  const showOverlay = Boolean(
    pauseMetadataReady &&
    !state.controlsVisible &&
    !activeModal &&
    !showOpening,
  );

  pauseWatchingLabel.textContent = state.pauseOverlayWatchingLabel || "You're watching";
  pauseLogo.hidden = !logoUrl;
  pauseTitle.textContent = titleText;
  pauseTitle.hidden = Boolean(logoUrl || !titleText);
  pauseEpisodeInfo.textContent = episodeInfo;
  pauseEpisodeInfo.hidden = !episodeInfo;
  pauseEpisodeTitle.textContent = episodeTitleText;
  pauseEpisodeTitle.hidden = !episodeTitleText;
  pauseDescription.textContent = descriptionText;
  pauseDescription.hidden = !descriptionText;
  pauseMetadataOverlay.classList.toggle("visible", showOverlay);
  pauseMetadataOverlay.setAttribute("aria-hidden", showOverlay ? "false" : "true");
};

const normalizedOpeningProgress = () => {
  const progress = Number(state.openingProgress);
  return Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : null;
};

const playbackErrorText = () => String(state.playbackErrorMessage || "").trim();

const rangePositionMs = () => {
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  return durationMs > 0 ? Math.round(durationMs * Number(seek.value) / 1000) : 0;
};

const modalByName = {
  audio: audioModal,
  subtitles: subtitleModal,
  syncCarousel: syncCarouselModal,
  speed: speedModal,
  sources: sourceModal,
  episodes: episodesModal,
  chapters: chaptersModal,
  streamInfo: streamInfoModal,
  submitIntro: submitIntroModal,
  p2pConsent: p2pConsentModal,
  party: partyModal,
};
const modalElements = Object.values(modalByName);
const modalCloseTimers = new Map();

const setModalVisibility = (modal, visible, animated = true) => {
  const pendingTimer = modalCloseTimers.get(modal);
  if (pendingTimer) {
    window.clearTimeout(pendingTimer);
    modalCloseTimers.delete(modal);
  }
  if (visible) {
    modal.dataset.modalState = "open";
    modal.hidden = false;
    modal.classList.remove("modal-closing");
    window.requestAnimationFrame(() => {
      if (modal.dataset.modalState === "open") {
        modal.classList.add("modal-visible");
      }
    });
    return;
  }

  modal.dataset.modalState = "closed";
  modal.classList.remove("modal-visible");
  if (!animated || modal.hidden) {
    modal.hidden = true;
    modal.classList.remove("modal-closing");
    return;
  }

  modal.classList.add("modal-closing");
  const timer = window.setTimeout(() => {
    modalCloseTimers.delete(modal);
    if (modal.dataset.modalState === "closed") {
      modal.hidden = true;
      modal.classList.remove("modal-closing");
    }
  }, modalTransitionMs);
  modalCloseTimers.set(modal, timer);
};

const closePlayerModal = (notifyDismiss = false, animated = true) => {
  const closingModal = activeModal;
  activeModal = "";
  clearPendingCustomSubtitleStyling();
  if (fontPickerOpen) setFontPickerOpen(false);
  modalElements.forEach(modal => {
    setModalVisibility(modal, false, animated);
  });
  if (notifyDismiss && closingModal === "p2pConsent") {
    send("cancelP2pForPlayerControls", 0);
  }
  if (closingModal === "syncCarousel") send("subtitleCarouselClose", 0);
  if (closingModal === "episodes") onEpisodesModalClosed();
  if (closingModal === "party") onPartyModalClosed();
  renderChrome();
};

const openPlayerModal = modal => {
  const targetModal = modalByName[modal];
  if (!targetModal) {
    closePlayerModal(false);
    return;
  }
  if (activeModal === "party" && modal !== "party") onPartyModalClosed();
  if (modal === "party" && activeModal !== "party") onPartyModalOpened();
  activeModal = modal;
  if (modal === "submitIntro") {
    const contentKey = state.submitIntroContentKey || "";
    if (submitIntroDraft.contentKey !== contentKey) {
      submitIntroDraft = {
        contentKey: contentKey,
        segmentType: state.submitIntroSegmentType || "intro",
        startTime: state.submitIntroStartTime || "00:00",
        endTime: state.submitIntroEndTime || "00:00",
        status: "",
      };
    }
  }
  if (modal === "subtitles") {
    resetSubtitleSelectionState();
  }
  renderActiveModal(modal === "chapters");
  modalElements.forEach(modalElement => {
    setModalVisibility(modalElement, modalElement === targetModal);
  });
  renderChrome();
};

const onEpisodesModalClosed = () => {
  currentEpisodeItems = [];
  currentEpisodeStreamItems = [];
  selectedEpisodeSeason = null;
  episodeStreamFilterId = "";
  send("backToEpisodes", 0);
};

const normalizeTracks = tracks =>
  Array.isArray(tracks) ? tracks.filter(track => track && typeof track === "object") : [];

const trackIdValue = track => {
  const parsed = Number(track && track.id);
  return Number.isFinite(parsed) ? parsed : -1;
};

const buildCheckIcon = () => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "track-check");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#icon-check");
  svg.appendChild(use);
  return svg;
};

const buildSubtitleDownloadButton = option => {
  const button = document.createElement("span");
  button.className = "subtitle-download-button";
  button.setAttribute("role", "button");
  button.setAttribute("tabindex", "0");
  const label = option.experimentalDownload
    ? (state.downloadEmbeddedSubtitleLabel || "Download embedded subtitle (experimental, requires FFmpeg)")
    : (state.downloadSubtitleLabel || "Download subtitle");
  button.setAttribute("aria-label", label);
  button.title = label;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#icon-download");
  svg.appendChild(use);
  button.appendChild(svg);
  const trigger = event => {
    event.preventDefault();
    event.stopPropagation();
    send(option.downloadKind === "embedded" ? "downloadEmbeddedSubtitle" : "downloadAddonSubtitle", option.index);
  };
  button.addEventListener("click", trigger);
  button.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") trigger(event);
  });
  return button;
};

const appendEmptyTrackState = (container, label) => {
  const empty = document.createElement("div");
  empty.className = "track-empty";
  empty.textContent = label;
  container.appendChild(empty);
};

const speedOptions = [
  { value: 0.25, label: "0.25x" },
  { value: 0.5, label: "0.5x" },
  { value: 0.75, label: "0.75x" },
  { value: 1.0, label: "1x" },
  { value: 1.25, label: "1.25x" },
  { value: 1.5, label: "1.5x" },
  { value: 1.75, label: "1.75x" },
  { value: 2.0, label: "2x" },
];

const renderSpeedOptionList = () => {
  if (!speedOptionList) return;
  speedOptionList.textContent = "";
  if (speedPanelTitle) {
    speedPanelTitle.textContent = state.speedPanelTitle || "Playback Speed";
  }

  const currentSpeedStr = String(state.playbackSpeedLabel || "1x");
  const currentSpeedNum = parseFloat(currentSpeedStr.replace("x", "")) || 1.0;

  speedOptions.forEach(opt => {
    const isSelected = Math.abs(currentSpeedNum - opt.value) < 0.05;
    const row = document.createElement("button");
    row.type = "button";
    row.className = `track-row${isSelected ? " selected" : ""}`;
    row.addEventListener("click", event => {
      event.stopPropagation();
      send("setPlaybackSpeed", opt.value);
      window.setTimeout(closePlayerModal, 120);
    });
    const labelElement = document.createElement("span");
    labelElement.className = "track-label";
    labelElement.textContent = opt.label;
    row.appendChild(labelElement);
    row.appendChild(buildCheckIcon());
    speedOptionList.appendChild(row);
  });
};

const renderAudioTrackList = () => {
  audioPanelTitle.textContent = state.audioTracksPanelTitle || "Audio Tracks";
  audioTrackList.textContent = "";
  const tracks = normalizeTracks(state.audioTracks);
  if (tracks.length === 0) {
    appendEmptyTrackState(audioTrackList, state.noAudioTracksLabel || "No audio tracks available");
    return;
  }
  tracks.forEach(track => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = `track-row audio-track-row${track.selected ? " selected" : ""}`;
    row.addEventListener("click", event => {
      event.stopPropagation();
      send("selectAudioTrack", trackIdValue(track));
      window.setTimeout(closePlayerModal, 120);
    });
    const copy = document.createElement("span");
    copy.className = "audio-track-copy";
    const name = document.createElement("span");
    name.className = "audio-track-name";
    name.textContent = track.label || displayLanguageName(track.language) || `Track ${Number(track.index || 0) + 1}`;
    copy.appendChild(name);
    const language = normalizedLanguageCode(track.language);
    if (language && language !== "und") {
      const detail = document.createElement("span");
      detail.className = "audio-track-language";
      detail.textContent = displayLanguageName(language);
      copy.appendChild(detail);
    }
    row.appendChild(copy);
    row.appendChild(buildCheckIcon());
    audioTrackList.appendChild(row);
  });
};

const normalizedLanguageCode = value => String(value || "")
  .trim()
  .toLowerCase()
  .replace(/_/g, "-");

const displayLanguageName = (language, fallback = "") => {
  const normalized = normalizedLanguageCode(language);
  if (!normalized || normalized === "__unknown__" || normalized === "und") return fallback || "Unknown";
  try {
    const locale = document.documentElement.lang || navigator.language || "en";
    const displayNames = new Intl.DisplayNames([locale], { type: "language" });
    return displayNames.of(normalized) || fallback || normalized.toUpperCase();
  } catch (_) {
    return fallback || normalized.toUpperCase();
  }
};

const subtitleSelectionOptions = () => normalizeItems(state.subtitleOptionItems).map(item => ({
  id: String(item.id || ""),
  kind: item.kind === "addon" ? "addon" : "builtIn",
  languageKey: String(item.languageKey || "__unknown__"),
  sourceLabel: String(item.sourceLabel || ""),
  title: String(item.title || ""),
  metadata: String(item.metadata || ""),
  formatBadge: String(item.formatBadge || ""),
  selected: Boolean(item.isSelected),
  autoSynced: Boolean(item.isAutoSynced),
  isDownloadable: Boolean(item.isDownloadable),
  downloadKind: item.downloadKind === "embedded" ? "embedded" : "addon",
  experimentalDownload: Boolean(item.isExperimentalDownload),
  index: Number(item.index) || 0,
}));

const subtitleLanguages = () => normalizeItems(state.subtitleLanguageItems).map(item => ({
  key: String(item.key || "__unknown__"),
  count: Math.max(0, Number(item.count) || 0),
  label: String(item.label || ""),
  selected: Boolean(item.isSelected),
}));

const selectedSubtitleOption = options => options.find(option => option.selected) ||
  options.find(option => option.id === String(state.selectedSubtitleOptionId || ""));

const resetSubtitleSelectionState = () => {
  const options = subtitleSelectionOptions();
  const languages = subtitleLanguages();
  const selected = selectedSubtitleOption(options);
  const selectedLanguageKey = String(state.selectedSubtitleLanguageKey || "__off__");
  activeSubtitleLanguageKey = languages.some(item => item.key === selectedLanguageKey)
    ? selectedLanguageKey
    : (selected ? selected.languageKey : "__off__");
  pendingSubtitleOptionId = String(state.selectedSubtitleOptionId || (selected ? selected.id : ""));
  clearPendingCustomSubtitleStyling();
};

const appendSubtitleLanguageRow = item => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = `track-row subtitle-language-row${item.key === activeSubtitleLanguageKey ? " selected" : ""}`;
  row.addEventListener("click", event => {
    event.stopPropagation();
    activeSubtitleLanguageKey = item.key;
    const options = subtitleSelectionOptions().filter(option => option.languageKey === item.key);
    pendingSubtitleOptionId = options.some(option => option.id === pendingSubtitleOptionId) ? pendingSubtitleOptionId : "";
    clearPendingCustomSubtitleStyling();
    showHiddenSubtitles();
    if (item.key === "__off__") send("selectBuiltInSubtitleTrack", -1);
    renderSubtitleModal();
    if (event.detail === 0 && item.key !== "__off__") {
      window.requestAnimationFrame(() => {
        const firstOption = addonSubtitleList.querySelector('.track-row:not([disabled]):not([hidden])');
        if (firstOption) firstOption.focus();
      });
    }
  });
  const label = document.createElement("span");
  label.className = "track-label";
  label.textContent = item.label;
  row.appendChild(label);
  if (item.count > 0) {
    const count = document.createElement("span");
    count.className = "subtitle-count";
    count.textContent = String(item.count);
    row.appendChild(count);
  }
  subtitleTrackList.appendChild(row);
};

const appendSubtitleOptionRow = option => {
  const selected = option.id === pendingSubtitleOptionId || (!pendingSubtitleOptionId && option.selected);
  const row = document.createElement("button");
  row.type = "button";
  row.className = `track-row subtitle-option-row${selected ? " selected" : ""}`;
  row.addEventListener("click", event => {
    event.stopPropagation();
    pendingSubtitleOptionId = option.id;
    clearPendingCustomSubtitleStyling();
    showHiddenSubtitles();
    if (option.kind === "builtIn") send("selectBuiltInSubtitleTrack", option.index);
    else send("selectAddonSubtitle", option.index);
    renderSubtitleModal();
  });
  const copy = document.createElement("span");
  copy.className = "subtitle-option-copy";
  const sourceRow = document.createElement("span");
  sourceRow.className = "subtitle-source-row";
  const source = document.createElement("span");
  source.className = "subtitle-source-chip";
  source.textContent = option.sourceLabel;
  sourceRow.appendChild(source);
  if (option.autoSynced) {
    const chip = document.createElement("span");
    chip.className = "autosynced-chip";
    chip.innerHTML = '<svg aria-hidden="true"><use href="#icon-sync"></use></svg>';
    const text = document.createElement("span");
    text.textContent = state.autoSyncedLabel || "Auto synced";
    chip.appendChild(text);
    sourceRow.appendChild(chip);
  }
  copy.appendChild(sourceRow);
  const titleRow = document.createElement("span");
  titleRow.className = "subtitle-option-title-row";
  const title = document.createElement("span");
  title.className = "subtitle-option-title";
  title.textContent = option.title;
  titleRow.appendChild(title);
  if (option.formatBadge) {
    const badge = document.createElement("span");
    badge.className = "subtitle-format-chip";
    badge.textContent = option.formatBadge;
    titleRow.appendChild(badge);
  }
  if (option.experimentalDownload) {
    const badge = document.createElement("span");
    badge.className = "subtitle-format-chip subtitle-experimental-chip";
    badge.textContent = state.experimentalBadgeLabel || "EXP";
    badge.title = state.downloadEmbeddedSubtitleLabel || "Download embedded subtitle (experimental, requires FFmpeg)";
    titleRow.appendChild(badge);
  }
  copy.appendChild(titleRow);
  if (option.metadata) {
    const metadata = document.createElement("span");
    metadata.className = "subtitle-option-metadata";
    metadata.textContent = option.metadata;
    copy.appendChild(metadata);
  }
  row.appendChild(copy);
  if (option.isDownloadable) row.appendChild(buildSubtitleDownloadButton(option));
  row.appendChild(buildCheckIcon());
  addonSubtitleList.appendChild(row);
};

const appendSubtitleOptionsEmptyState = label => appendEmptyTrackState(addonSubtitleList, label);

const renderSubtitleSelectionRails = () => {
  const options = subtitleSelectionOptions();
  const languages = subtitleLanguages();
  const selected = selectedSubtitleOption(options);
  if (!languages.some(language => language.key === activeSubtitleLanguageKey)) {
    const selectedLanguage = languages.find(language => language.selected);
    activeSubtitleLanguageKey = selectedLanguage ? selectedLanguage.key : (selected ? selected.languageKey : "__off__");
  }
  if (!pendingSubtitleOptionId && selected && selected.languageKey === activeSubtitleLanguageKey) {
    pendingSubtitleOptionId = selected.id;
  }
  if (subtitleDownloadCurrent) {
    subtitleDownloadCurrent.hidden = !(selected && selected.isDownloadable);
    const downloadCurrentLabel = selected && selected.experimentalDownload
      ? (state.downloadEmbeddedSubtitleLabel || "Download embedded subtitle (experimental, requires FFmpeg)")
      : (state.downloadCurrentSubtitleLabel || "Download current subtitle");
    subtitleDownloadCurrent.title = downloadCurrentLabel;
    subtitleDownloadCurrent.setAttribute("aria-label", downloadCurrentLabel);
  }
  subtitleTrackList.textContent = "";
  languages.forEach(appendSubtitleLanguageRow);
  addonSubtitleList.textContent = "";
  const activeOptions = options.filter(option => option.languageKey === activeSubtitleLanguageKey);
  if (activeSubtitleLanguageKey === "__off__") {
    appendSubtitleOptionsEmptyState(state.noneLabel || "None");
  } else if (activeOptions.length > 0) {
    activeOptions.forEach(appendSubtitleOptionRow);
  } else if (state.isLoadingAddonSubtitles) {
    appendSubtitleOptionsEmptyState("Loading subtitles...");
  } else {
    appendSubtitleOptionsEmptyState(state.noSubtitlesLabel || "No subtitles found");
  }
  const styleVisible = activeSubtitleLanguageKey !== "__off__" && activeOptions.some(option =>
    option.id === pendingSubtitleOptionId || (!pendingSubtitleOptionId && option.selected));
  subtitleStyleRail.hidden = !styleVisible;
  subtitleStyleRail.parentElement.classList.toggle("style-visible", styleVisible);
  if (!styleVisible && fontPickerOpen) setFontPickerOpen(false);
  if (styleVisible) renderSubtitleStylePanel();
};

const formatDelay = delayMs => {
  const value = Number(delayMs) || 0;
  const sign = value >= 0 ? "+" : "-";
  const absolute = Math.abs(value);
  const seconds = Math.floor(absolute / 1000);
  const millis = absolute % 1000;
  return `${sign}${seconds}.${String(millis).padStart(3, "0")}s`;
};

const formatDelayInput = delayMs => formatDelay(delayMs).replace(/s$/, "");

// Accepts what the user types in the delay field: bare numbers are seconds, a trailing "s" is
// tolerated, "ms" switches to milliseconds and commas work as decimal separators.
const parseSubtitleDelayInput = raw => {
  let text = String(raw ?? "").trim().toLowerCase().replace(/,/g, ".");
  if (!text) return null;
  let multiplier = 1000;
  if (text.endsWith("ms")) {
    multiplier = 1;
    text = text.slice(0, -2).trim();
  } else if (text.endsWith("s")) {
    text = text.slice(0, -1).trim();
  }
  if (text.startsWith("+")) text = text.slice(1);
  if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(text)) return null;
  const value = Number(text);
  if (!Number.isFinite(value)) return null;
  const millis = value * multiplier;
  if (!Number.isFinite(millis) || millis < -2147483648 || millis > 2147483647) return null;
  return Math.round(millis);
};

const parseArgb = value => {
  const raw = String(value || "").replace("#", "");
  const hex = raw.length === 8 ? raw : `FF${raw.padStart(6, "0")}`;
  const alpha = parseInt(hex.slice(0, 2), 16);
  const red = parseInt(hex.slice(2, 4), 16);
  const green = parseInt(hex.slice(4, 6), 16);
  const blue = parseInt(hex.slice(6, 8), 16);
  return { alpha, red, green, blue, css: `rgba(${red}, ${green}, ${blue}, ${(alpha / 255).toFixed(3)})` };
};

const sameRgb = (left, right) => {
  const a = parseArgb(left);
  const b = parseArgb(right);
  return a.red === b.red && a.green === b.green && a.blue === b.blue;
};

const renderSwatches = (container, colors, selectedColor, eventType) => {
  container.textContent = "";
  const items = Array.isArray(colors) ? colors : [];
  items.forEach((color, index) => {
    const parsed = parseArgb(color);
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = `swatch${parsed.alpha === 0 ? " transparent" : ""}${sameRgb(color, selectedColor) ? " selected" : ""}`;
    swatch.style.setProperty("--swatch", parsed.css);
    swatch.addEventListener("click", event => {
      event.stopPropagation();
      send(eventType, index);
    });
    container.appendChild(swatch);
  });
};

const AUTO_SYNC_CUES_PAGE_SIZE = 8;
let autoSyncCuesExpanded = false;
let autoSyncCuesExpandedCaptureMs = -1;

const renderAutoSyncCues = () => {
  const previousExpandedList = autoSyncCueList.querySelector(".sync-cue-list.is-expanded");
  const previousScrollTop = previousExpandedList ? previousExpandedList.scrollTop : 0;
  autoSyncCueList.textContent = "";
  autoSyncReload.disabled = !state.hasSelectedAddonSubtitle;
  autoSyncCapture.disabled = !state.hasSelectedAddonSubtitle;
  autoSyncCarousel.disabled = !state.hasSelectedAddonSubtitle;
  const cues = normalizeItems(state.subtitleAutoSyncCues);
  const capturedPositionMs = Number(state.subtitleAutoSyncCapturedPositionMs);
  const hasCapturedPosition = typeof state.subtitleAutoSyncCapturedPositionMs === "number" &&
    Number.isFinite(capturedPositionMs) && capturedPositionMs >= 0;
  // A fresh capture (or reload) starts collapsed again.
  if (!hasCapturedPosition || state.subtitleAutoSyncIsLoading || capturedPositionMs !== autoSyncCuesExpandedCaptureMs) {
    autoSyncCuesExpanded = false;
    autoSyncCuesExpandedCaptureMs = hasCapturedPosition ? capturedPositionMs : -1;
  }
  if (!state.hasSelectedAddonSubtitle) {
    autoSyncStatus.textContent = state.selectAddonSubtitleFirstLabel || "Select an addon subtitle first";
    return;
  }
  if (state.subtitleAutoSyncIsLoading) {
    autoSyncStatus.textContent = state.loadingSubtitleLinesLabel || "Loading subtitle lines...";
  } else if (state.subtitleAutoSyncErrorMessage) {
    autoSyncStatus.textContent = state.subtitleAutoSyncErrorMessage;
  } else if (hasCapturedPosition && cues.length === 0) {
    autoSyncStatus.textContent = state.noSubtitleLinesFoundLabel || "No subtitle lines found";
  } else {
    autoSyncStatus.textContent = "";
  }
  if (cues.length === 0) return;
  const canExpand = cues.length > AUTO_SYNC_CUES_PAGE_SIZE;
  if (!canExpand) autoSyncCuesExpanded = false;
  const list = document.createElement("div");
  list.className = `sync-cue-list${autoSyncCuesExpanded ? " is-expanded" : ""}`;
  const visibleCues = autoSyncCuesExpanded ? cues : cues.slice(0, AUTO_SYNC_CUES_PAGE_SIZE);
  visibleCues.forEach(cue => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "sync-cue";
    const startMs = Number(cue.timeMs);
    const endMs = Number(cue.endTimeMs);
    if (hasCapturedPosition &&
        Number.isFinite(startMs) && Number.isFinite(endMs) &&
        startMs <= capturedPositionMs && capturedPositionMs <= endMs) {
      row.classList.add("is-current");
    }
    row.addEventListener("click", event => {
      event.stopPropagation();
      send("subtitleAutoSyncCue", Number(cue.index) || 0);
    });
    const time = document.createElement("span");
    time.className = "sync-time";
    time.textContent = cue.timeLabel || "";
    const text = document.createElement("span");
    text.className = "sync-text";
    text.dir = "auto";
    text.textContent = cue.text || "";
    row.appendChild(time);
    row.appendChild(text);
    if (cue.offsetLabel) {
      const offset = document.createElement("span");
      offset.className = "sync-offset";
      offset.textContent = cue.offsetLabel;
      row.appendChild(offset);
    }
    list.appendChild(row);
  });
  autoSyncCueList.appendChild(list);
  if (canExpand) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "panel-button sync-cue-toggle";
    toggle.textContent = autoSyncCuesExpanded
      ? (state.showLessLabel || "Show less")
      : (state.showMoreLabel || "Show more");
    toggle.addEventListener("click", event => {
      event.stopPropagation();
      autoSyncCuesExpanded = !autoSyncCuesExpanded;
      renderAutoSyncCues();
    });
    autoSyncCueList.appendChild(toggle);
  }
  // The panel is rebuilt on every state push, so keep the expanded list where the user left it.
  if (autoSyncCuesExpanded && previousScrollTop > 0) {
    list.scrollTop = previousScrollTop;
  }
};

// ---- Sync carousel -------------------------------------------------------------------------
// Pick the subtitle line that belongs to a frame and align it. Paused mode works on a still
// frame; Live mode keeps playing and the carousel follows the playhead in real time.
// Lines arrive once as [startMs, endMs, text]; the position and delay come from the live state.
// Fork texts come from the app language (state.forkLabels); the English text is the fallback.
const T = (key, fallback) => (state.forkLabels && state.forkLabels[key]) || fallback;
const forkFormat = (template, value) => String(template).replace("{0}", value);
const syncCarouselOpacityLabel = document.getElementById("syncCarouselOpacityLabel");
const playbackErrorClearCacheLabel = playbackErrorClearCache.querySelector("span");
const applyForkLabels = () => {
  setTextContent(autoSyncCarousel, T("carouselOpen", "Carousel"));
  setTextContent(syncCarouselTitle, T("carouselTitle", "Sync carousel"));
  setTextContent(syncCarouselFollow, T("carouselFollow", "Follow frame"));
  setTextContent(syncCarouselClose, T("carouselClose", "Close carousel"));
  setTextContent(syncCarouselLive, T("carouselLive", "Live"));
  setTextContent(syncCarouselOpacityLabel, T("carouselOpacity", "Opacity"));
  setTextContent(syncCarouselGoto, T("carouselGoto", "Go to this line"));
  setTextContent(syncCarouselAlign, T("carouselAlign", "Align line to frame"));
  syncCarouselUndo.setAttribute("aria-label", T("carouselUndo", "Undo"));
  setTextContent(syncCarouselReset, T("carouselReset", "Reset"));
  syncCarouselUndo.title = T("carouselUndoHint", "Go back to the previous subtitle delay");
  setTextContent(syncCarouselLeadLabel, T("carouselLead", "Timeline lead"));
  setTextContent(syncCarouselLeadValue, `${carouselLeadMs} ms`);
  syncCarouselLead.title = T("carouselLeadHint", "If the strip reaches a line after its subtitle appears (heavy videos), raise it. If it is early, lower it.");
  syncCarouselLeadDown.setAttribute("aria-label", T("carouselLeadDown", "Less lead"));
  syncCarouselLeadUp.setAttribute("aria-label", T("carouselLeadUp", "More lead"));
  syncCarouselReset.title = T("carouselResetHint", "Set the subtitle delay back to 0");
  syncCarouselGoto.title = T("carouselGotoHint", "Jump the video to just before this line");
  syncCarouselSearch.placeholder = T("carouselSearchPlaceholder", "Search words...");
  syncCarouselSearch.setAttribute("aria-label", T("carouselSearchLabel", "Search words"));
  syncCarouselPrevMatch.setAttribute("aria-label", T("carouselPrevMatch", "Previous match"));
  syncCarouselNextMatch.setAttribute("aria-label", T("carouselNextMatch", "Next match"));
  syncCarouselOpacity.setAttribute("aria-label", T("carouselOpacity", "Opacity"));
  syncCarouselModal.setAttribute("aria-label", T("carouselTitle", "Sync carousel"));
  setTextContent(syncCarouselHint, carouselKeysActive
    ? T("carouselHintKeys", CAROUSEL_HINT_KEYS_EN)
    : T("carouselHintPlayer", CAROUSEL_HINT_PLAYER_EN));
  setTextContent(playbackErrorClearCacheLabel, T("playbackClearCache", "Clear stream cache and go back"));
  playbackErrorClearCache.title = T("playbackClearCacheHint", "Forget saved links and cached stream lists, then go back");
};
const SUBTITLE_DELAY_LIMIT_MS = 600000;
const CAROUSEL_STRIP_HALF_WINDOW_MS = 8000;
const CAROUSEL_FINE_STEPS = [-1000, -100, -10, 10, 100, 1000];
// Aligning while playing happens after hearing the line, so take the reaction time off.
const CAROUSEL_LIVE_REACTION_MS = 300;
const CAROUSEL_LIVE_TICK_MS = 40;
let carouselIndex = 0;
let carouselFollow = true;
let carouselLive = false;
let carouselQuery = "";
let carouselOpacity = 100;
const CAROUSEL_LEAD_DEFAULT_MS = 50;
const CAROUSEL_LEAD_MAX_MS = 2000;
const CAROUSEL_LEAD_STEP_MS = 50;
// How far the strip runs ahead of the reported position. Heavy videos report the position later,
// so this is adjustable (and remembered) instead of a fixed guess.
let carouselLeadMs = CAROUSEL_LEAD_DEFAULT_MS;
let carouselTickTimer = 0;
let carouselLastKey = "";
let carouselPosSeen = -1;
let carouselPosSeenAt = 0;
let carouselNormalizedFor = null;
let carouselNormalized = [];

const carouselStorageGet = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    return fallback;
  }
};
const carouselStorageSet = (key, value) => {
  try {
    window.localStorage.setItem(key, String(value));
  } catch (error) {
    // Storage is only a convenience; ignore when the page cannot use it.
  }
};
carouselLive = carouselStorageGet("nuvio.syncCarousel.live", "0") === "1";
carouselOpacity = Math.max(15, Math.min(100, Number(carouselStorageGet("nuvio.syncCarousel.opacity", "100")) || 100));
{
  const storedLead = Number(carouselStorageGet("nuvio.syncCarousel.lead", String(CAROUSEL_LEAD_DEFAULT_MS)));
  carouselLeadMs = Number.isFinite(storedLead)
    ? Math.max(0, Math.min(CAROUSEL_LEAD_MAX_MS, Math.round(storedLead / CAROUSEL_LEAD_STEP_MS) * CAROUSEL_LEAD_STEP_MS))
    : CAROUSEL_LEAD_DEFAULT_MS;
}

const carouselCues = () => Array.isArray(state.subtitleCarouselCues) ? state.subtitleCarouselCues : [];

// Delay really applied to the player: AutoSync's own delay plus the manual one.
const carouselAppliedDelayMs = () =>
  (Number(state.subtitleDelayMs) || 0) + (Number(state.subtitleBaseDelayMs) || 0);

// Index of the line shown at [videoMs] under [delayMs]: the active one, or the closest to it.
const carouselCueIndexAt = (cues, videoMs, delayMs) => {
  if (cues.length === 0) return -1;
  const time = videoMs - delayMs;
  let low = 0;
  let high = cues.length - 1;
  let last = -1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (cues[mid][0] <= time) {
      last = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  if (last < 0) return 0;
  if (time <= cues[last][1] || last === cues.length - 1) return last;
  const gapBefore = time - cues[last][1];
  const gapAfter = cues[last + 1][0] - time;
  return gapAfter < gapBefore ? last + 1 : last;
};

// Manual delay that puts the start of [cue] on the frame at [videoMs].
const carouselAlignDelayMs = (cue, videoMs, baseDelayMs) =>
  Math.max(-SUBTITLE_DELAY_LIMIT_MS, Math.min(SUBTITLE_DELAY_LIMIT_MS, Math.round(videoMs - cue[0] - baseDelayMs)));

const formatCarouselTime = ms => {
  const total = Math.max(0, Math.round(Number(ms) || 0));
  const minutes = Math.floor(total / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const millis = total % 1000;
  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
};

const formatCarouselGap = ms => `${(Math.abs(ms) / 1000).toFixed(2)}s`;

// Where the selected line sits relative to the frame once its delay is applied.
const carouselVerdict = (cue, videoMs, delayMs) => {
  const start = cue[0] + delayMs;
  const end = cue[1] + delayMs;
  if (videoMs < start) return { onFrame: false, text: forkFormat(T("carouselLineStarts", "Line starts {0} after the frame"), formatCarouselGap(start - videoMs)) };
  if (videoMs > end) return { onFrame: false, text: forkFormat(T("carouselLineEnded", "Line ended {0} before the frame"), formatCarouselGap(videoMs - end)) };
  return { onFrame: true, text: T("carouselOnFrame", "On frame now") };
};

// Lower-case, accent-free text so "cafe" finds "Café".
const carouselNormalizeText = text =>
  String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const carouselNormalizedCues = cues => {
  if (carouselNormalizedFor !== cues) {
    carouselNormalizedFor = cues;
    carouselNormalized = cues.map(cue => carouselNormalizeText(cue[2]));
  }
  return carouselNormalized;
};

// Indexes of every line containing the query, in time order.
const carouselMatchIndexes = (cues, query) => {
  const needle = carouselNormalizeText(query).trim();
  if (!needle) return [];
  const haystack = carouselNormalizedCues(cues);
  const matches = [];
  for (let index = 0; index < haystack.length; index += 1) {
    if (haystack[index].includes(needle)) matches.push(index);
  }
  return matches;
};

// Next (direction 1) or previous (-1) match relative to [from], wrapping around.
const carouselStepMatch = (matches, from, direction) => {
  if (matches.length === 0) return -1;
  if (direction > 0) {
    const next = matches.find(index => index > from);
    return next === undefined ? matches[0] : next;
  }
  for (let i = matches.length - 1; i >= 0; i -= 1) {
    if (matches[i] < from) return matches[i];
  }
  return matches[matches.length - 1];
};

// Playhead position in video time. The player reports its position in coarse, late steps, so
// between reports it is extrapolated with a clock whose offset only moves forward to the least
// delayed report (and decays slowly): the strip glides instead of jumping back on every report,
// and it lags the picture by the shortest transport delay instead of the average one.
const CAROUSEL_CLOCK_DRIFT_PER_MS = 0.02;
// Guard against extrapolating past a stalled position report. The configured lead is added on
// top of it: capping the estimate at reported + 1500 alone froze the strip once the lead (plus
// report latency) crossed that limit, and it then jumped forward with every new report.
const CAROUSEL_CLOCK_MAX_EXTRAPOLATION_MS = 1500;

let carouselClockOffset = null;
let carouselClockAt = 0;
let carouselClockSpeed = 1;
const carouselVideoMs = () => {
  const reported = Math.max(0, Number(state.positionMs) || 0);
  const now = performance.now();
  const playing = Boolean(state.isPlaying);
  const speed = parseFloat(String(state.playbackSpeedLabel || "1")) || 1;
  if (reported !== carouselPosSeen) {
    const previous = carouselPosSeen;
    carouselPosSeen = reported;
    carouselPosSeenAt = now;
    const sample = reported - now * speed;
    if (carouselClockOffset === null || !playing || speed !== carouselClockSpeed ||
        reported < previous || Math.abs(sample - carouselClockOffset) > 1500) {
      carouselClockOffset = sample;
    } else {
      const decayed = carouselClockOffset - (now - carouselClockAt) * CAROUSEL_CLOCK_DRIFT_PER_MS * speed;
      carouselClockOffset = Math.max(sample, decayed);
    }
    carouselClockAt = now;
    carouselClockSpeed = speed;
  }
  if (!playing) {
    carouselClockOffset = null;
    return reported;
  }
  if (carouselClockOffset === null) return reported;
  const estimate = now * speed + carouselClockOffset + carouselLeadMs;
  const maxAhead = CAROUSEL_CLOCK_MAX_EXTRAPOLATION_MS * speed + carouselLeadMs;
  return Math.max(reported, Math.min(estimate, reported + maxAhead));
};

const moveCarousel = steps => {
  const cues = carouselCues();
  if (cues.length === 0) return;
  carouselFollow = false;
  carouselIndex = Math.max(0, Math.min(cues.length - 1, carouselIndex + steps));
  renderSyncCarousel();
};

const jumpCarouselToMatch = direction => {
  const cues = carouselCues();
  const matches = carouselMatchIndexes(cues, carouselQuery);
  const target = carouselStepMatch(matches, direction > 0 ? carouselIndex : carouselIndex, direction);
  if (target < 0) return;
  carouselFollow = false;
  carouselIndex = target;
  renderSyncCarousel();
};

const alignCarouselLine = () => {
  const cues = carouselCues();
  const cue = cues[carouselIndex];
  if (!cue) return;
  let videoMs = carouselVideoMs();
  if (state.isPlaying) videoMs -= CAROUSEL_LIVE_REACTION_MS;
  send("subtitleDelaySet", carouselAlignDelayMs(cue, Math.max(0, videoMs), Number(state.subtitleBaseDelayMs) || 0));
};

// Seeks the video to just before the selected line is shown (with the delay in use), so the
// line can be checked by ear. The cue start is in subtitle time; the screen time adds the delay.
const CAROUSEL_GOTO_LEAD_MS = 2000;
const carouselGotoTargetMs = (cue, delayMs) => Math.max(0, cue[0] + delayMs - CAROUSEL_GOTO_LEAD_MS);
const gotoCarouselLine = () => {
  const cue = carouselCues()[carouselIndex];
  if (!cue) return;
  carouselFollow = true;
  carouselLastKey = "";
  send("subtitleCarouselSeek", carouselGotoTargetMs(cue, carouselAppliedDelayMs()));
};

const nudgeCarouselDelay = deltaMs => send("subtitleDelayDelta", deltaMs);

// Row layout: -1s -100ms -10ms [Align line to frame] +10ms +100ms +1s. The Align button is
// already in the row (see the HTML); the negative steps go before it and the positive ones after.
const buildCarouselFineButtons = () => {
  if (syncCarouselFine.dataset.built === "1") return;
  syncCarouselFine.dataset.built = "1";
  CAROUSEL_FINE_STEPS.forEach(step => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "panel-button";
    const magnitude = Math.abs(step);
    button.textContent = `${step < 0 ? "-" : "+"}${magnitude >= 1000 ? `${magnitude / 1000}s` : `${magnitude}ms`}`;
    button.addEventListener("click", event => {
      event.stopPropagation();
      nudgeCarouselDelay(step);
    });
    if (step < 0) syncCarouselFine.insertBefore(button, syncCarouselAlign);
    else syncCarouselFine.appendChild(button);
  });
};

// Writes [text] into [element], wrapping the searched word in <mark> when it can be located.
const carouselFillText = (element, text, query) => {
  element.textContent = "";
  const needle = carouselNormalizeText(query).trim();
  const folded = carouselNormalizeText(text);
  if (!needle || folded.length !== text.length) {
    element.textContent = text;
    return;
  }
  let cursor = 0;
  let found = folded.indexOf(needle, cursor);
  if (found < 0) {
    element.textContent = text;
    return;
  }
  while (found >= 0) {
    if (found > cursor) element.appendChild(document.createTextNode(text.slice(cursor, found)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(found, found + needle.length);
    element.appendChild(mark);
    cursor = found + needle.length;
    found = folded.indexOf(needle, cursor);
  }
  if (cursor < text.length) element.appendChild(document.createTextNode(text.slice(cursor)));
};

const syncCarouselControls = () => {
  syncCarouselLive.classList.toggle("is-active", carouselLive);
  syncCarouselLive.setAttribute("aria-pressed", carouselLive ? "true" : "false");
  syncCarouselModal.style.setProperty("--sync-carousel-alpha", String(carouselOpacity / 100));
  if (syncCarouselOpacity.value !== String(carouselOpacity)) syncCarouselOpacity.value = String(carouselOpacity);
};

// Neighbouring lines drawn on the strip (dim blocks) around the selected one, so the delay can be
// judged against the rhythm of the dialogue. The blocks are pooled: no DOM churn on each tick.
const CAROUSEL_STRIP_MAX_CONTEXT = 80;
const carouselStripPool = [];
const renderCarouselStripContext = (cues, videoMs, delayMs) => {
  const windowStart = videoMs - CAROUSEL_STRIP_HALF_WINDOW_MS;
  const windowEnd = videoMs + CAROUSEL_STRIP_HALF_WINDOW_MS;
  const windowSize = CAROUSEL_STRIP_HALF_WINDOW_MS * 2;
  // First line that can reach the window; the margin covers long lines that started earlier.
  let low = 0;
  let high = cues.length;
  const startLimit = windowStart - delayMs - 15000;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (cues[mid][0] < startLimit) low = mid + 1;
    else high = mid;
  }
  let used = 0;
  for (let i = low; i < cues.length && used < CAROUSEL_STRIP_MAX_CONTEXT; i++) {
    const start = cues[i][0] + delayMs;
    if (start > windowEnd) break;
    const end = cues[i][1] + delayMs;
    if (end < windowStart) continue;
    let block = carouselStripPool[used];
    if (!block) {
      block = document.createElement("div");
      block.className = "sync-carousel-ctx";
      syncCarouselStrip.insertBefore(block, syncCarouselSpan);
      carouselStripPool.push(block);
    }
    const left = Math.max(0, ((start - windowStart) / windowSize) * 100);
    const right = Math.min(100, ((end - windowStart) / windowSize) * 100);
    block.style.left = `${left}%`;
    block.style.width = `${Math.max(right - left, 0.5)}%`;
    block.dataset.index = String(i);
    block.classList.toggle("is-selected", i === carouselIndex);
    block.classList.toggle("is-active", videoMs >= start && videoMs <= end);
    block.title = String(cues[i][2] || "");
    block.hidden = false;
    used++;
  }
  for (let i = used; i < carouselStripPool.length; i++) carouselStripPool[i].hidden = true;
};

// The cheap part, run on every live tick: delay label, verdict and the sliding strip.
const renderSyncCarouselLive = (cues, videoMs, delayMs, baseDelayMs) => {
  const cue = cues[carouselIndex];
  syncCarouselDelay.textContent = `${T("carouselFrame", "Frame")} ${formatCarouselTime(videoMs)} \u00b7 ${T("carouselDelay", "Delay")} ${formatDelay(state.subtitleDelayMs)}` +
    (baseDelayMs !== 0 ? ` (+ ${T("carouselAuto", "auto")} ${formatDelay(baseDelayMs)})` : "") +
    (carouselLive ? ` \u00b7 ${T("carouselLiveBadge", "LIVE")}` : "");
  const verdict = carouselVerdict(cue, videoMs, delayMs);
  syncCarouselVerdict.textContent = verdict.text;
  syncCarouselVerdict.classList.toggle("is-on-frame", verdict.onFrame);
  syncCarouselStrip.classList.toggle("is-on-frame", verdict.onFrame);
  renderCarouselStripContext(cues, videoMs, delayMs);
  let alignMs = videoMs;
  if (state.isPlaying) alignMs -= CAROUSEL_LIVE_REACTION_MS;
  syncCarouselAlign.title = `${T("carouselDelay", "Delay")} ${formatDelay(state.subtitleDelayMs)} -> ${formatDelay(carouselAlignDelayMs(cue, Math.max(0, alignMs), baseDelayMs))}`;
};

const renderSyncCarousel = () => {
  buildCarouselFineButtons();
  syncCarouselControls();
  applyForkLabels();
  const cues = carouselCues();
  const delayMs = carouselAppliedDelayMs();
  const videoMs = carouselVideoMs();
  const baseDelayMs = Number(state.subtitleBaseDelayMs) || 0;

  if (cues.length === 0) {
    carouselLastKey = "";
    syncCarouselDelay.textContent = `${T("carouselFrame", "Frame")} ${formatCarouselTime(videoMs)}`;
    syncCarouselStatus.textContent = state.subtitleAutoSyncIsLoading
      ? (state.loadingSubtitleLinesLabel || "Loading subtitle lines...")
      : (state.subtitleAutoSyncErrorMessage ||
        (state.hasSelectedAddonSubtitle
          ? (state.noSubtitleLinesFoundLabel || "No subtitle lines found")
          : (state.selectAddonSubtitleFirstLabel || "Select an addon subtitle first")));
    syncCarouselTrack.textContent = "";
    syncCarouselPosition.textContent = "";
    syncCarouselMatches.textContent = "";
    syncCarouselVerdict.textContent = "";
    syncCarouselVerdict.classList.remove("is-on-frame");
    syncCarouselStrip.classList.remove("is-on-frame");
    syncCarouselSpan.style.width = "0";
    carouselStripPool.forEach(block => { block.hidden = true; });
    syncCarouselAlign.disabled = true;
    syncCarouselFollow.disabled = true;
    return;
  }
  syncCarouselStatus.textContent = "";
  syncCarouselAlign.disabled = false;
  syncCarouselFollow.disabled = carouselFollow;
  syncCarouselUndo.disabled = state.subtitleDelayCanUndo !== true;
  syncCarouselReset.disabled = (Number(state.subtitleDelayMs) || 0) === 0;

  if (carouselFollow) carouselIndex = carouselCueIndexAt(cues, videoMs, delayMs);
  carouselIndex = Math.max(0, Math.min(cues.length - 1, carouselIndex));

  const matches = carouselMatchIndexes(cues, carouselQuery);
  const matchPosition = matches.indexOf(carouselIndex);
  syncCarouselMatches.textContent = carouselQuery.trim()
    ? (matches.length === 0 ? "0" : `${matchPosition >= 0 ? matchPosition + 1 : "-"}/${matches.length}`)
    : "";
  syncCarouselPrevMatch.disabled = matches.length === 0;
  syncCarouselNextMatch.disabled = matches.length === 0;

  // Rebuilding the cards only when something they show changed keeps clicks reliable while Live ticks.
  const key = `${carouselIndex}|${delayMs}|${carouselQuery}|${cues.length}|${cues === carouselNormalizedFor}`;
  if (key !== carouselLastKey) {
    carouselLastKey = key;
    syncCarouselTrack.textContent = "";
    for (let offset = -2; offset <= 2; offset += 1) {
      const index = carouselIndex + offset;
      const cue = cues[index];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "sync-card";
      if (offset === 0) card.classList.add("is-center");
      else if (Math.abs(offset) === 1) card.classList.add("is-near");
      else card.classList.add("is-far");
      if (!cue) {
        card.classList.add("is-empty");
        card.disabled = true;
        syncCarouselTrack.appendChild(card);
        continue;
      }
      const time = document.createElement("span");
      time.className = "sync-card-time";
      time.textContent = formatCarouselTime(cue[0] + delayMs);
      const text = document.createElement("span");
      text.className = "sync-card-text";
      text.dir = "auto";
      carouselFillText(text, cue[2] || "", carouselQuery);
      card.appendChild(time);
      card.appendChild(text);
      if (offset !== 0) {
        card.addEventListener("click", event => {
          event.stopPropagation();
          moveCarousel(offset);
        });
      }
      syncCarouselTrack.appendChild(card);
    }
    syncCarouselPosition.textContent = `${carouselIndex + 1} / ${cues.length}`;
  }
  renderSyncCarouselLive(cues, videoMs, delayMs, baseDelayMs);
};

// Keeps the carousel moving while Live is on and the video plays.
const stopCarouselTick = () => {
  if (carouselTickTimer) {
    window.clearInterval(carouselTickTimer);
    carouselTickTimer = 0;
  }
};
const startCarouselTick = () => {
  stopCarouselTick();
  carouselTickTimer = window.setInterval(() => {
    if (activeModal !== "syncCarousel") {
      stopCarouselTick();
      return;
    }
    if (state.isPlaying) renderSyncCarousel();
  }, CAROUSEL_LIVE_TICK_MS);
};

const openSyncCarousel = () => {
  setCarouselKeys(true);
  carouselFollow = true;
  carouselLastKey = "";
  // Live keeps the video playing; otherwise the player pauses on the frame to match.
  send("subtitleCarouselOpen", carouselLive ? 1 : 0);
  openPlayerModal("syncCarousel");
  startCarouselTick();
};

const setCarouselLive = live => {
  if (carouselLive === live) return;
  carouselLive = live;
  carouselStorageSet("nuvio.syncCarousel.live", live ? "1" : "0");
  if (live) {
    // Resume playback if opening the carousel paused it; the carousel then follows the playhead.
    send("subtitleCarouselClose", 0);
    carouselFollow = true;
  } else {
    send("subtitleCarouselOpen", 0);
  }
  carouselLastKey = "";
  renderSyncCarousel();
};

let carouselKeysActive = true;
const CAROUSEL_HINT_KEYS_EN = "Left/Right: pick line \u00b7 Enter: align (Live: reaction time is compensated) \u00b7 G: go to line \u00b7 Up/Down: \u00b10.1s (Shift: \u00b10.01s) \u00b7 Wheel: scroll lines";
const CAROUSEL_HINT_PLAYER_EN = "Player keys active: Left/Right seek the video, Space plays/pauses. Click the panel to use the carousel keys again.";
const setCarouselKeys = active => {
  if (carouselKeysActive === active) return;
  carouselKeysActive = active;
  syncCarouselModal.classList.toggle("keys-released", !active);
  applyForkLabels();
  if (!active && document.activeElement && document.activeElement !== document.body) {
    document.activeElement.blur();
    focusShortcutRoot();
  }
};

// With the keys released the carousel stays open, so the player's own shortcuts are done here:
// the open modal would otherwise treat the arrows as menu navigation.
const handlePlayerKeyWhileCarousel = event => {
  switch (event.code) {
    case "ArrowLeft": showCommandToast("seekBack"); send("seekBack", 0); break;
    case "ArrowRight": showCommandToast("seekForward"); send("seekForward", 0); break;
    case "Space": requestPlaybackState("setPlaybackState", true); break;
    default: return false;
  }
  event.preventDefault();
  return true;
};

const handleCarouselKey = event => {
  switch (event.code) {
    case "ArrowLeft": moveCarousel(-1); break;
    case "ArrowRight": moveCarousel(1); break;
    case "PageUp": moveCarousel(-10); break;
    case "PageDown": moveCarousel(10); break;
    case "Home": carouselFollow = false; carouselIndex = 0; renderSyncCarousel(); break;
    case "End": carouselFollow = false; carouselIndex = Math.max(0, carouselCues().length - 1); renderSyncCarousel(); break;
    case "ArrowUp": nudgeCarouselDelay(event.shiftKey ? 10 : 100); break;
    case "ArrowDown": nudgeCarouselDelay(event.shiftKey ? -10 : -100); break;
    case "Enter":
    case "NumpadEnter": alignCarouselLine(); break;
    case "KeyG": gotoCarouselLine(); break;
    default: return false;
  }
  event.preventDefault();
  return true;
};

autoSyncCarousel.addEventListener("click", event => {
  event.stopPropagation();
  openSyncCarousel();
});
syncCarouselClose.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal(true);
});
syncCarouselFollow.addEventListener("click", event => {
  event.stopPropagation();
  carouselFollow = true;
  renderSyncCarousel();
});
syncCarouselAlign.addEventListener("click", event => {
  event.stopPropagation();
  alignCarouselLine();
});
// Clicking a neighbouring block on the strip selects that line.
syncCarouselStrip.addEventListener("click", event => {
  const block = event.target instanceof Element ? event.target.closest(".sync-carousel-ctx") : null;
  if (!block) return;
  event.stopPropagation();
  carouselFollow = false;
  carouselIndex = Number(block.dataset.index) || 0;
  carouselLastKey = "";
  renderSyncCarousel();
});
const setCarouselLead = value => {
  carouselLeadMs = Math.max(0, Math.min(CAROUSEL_LEAD_MAX_MS, value));
  carouselStorageSet("nuvio.syncCarousel.lead", carouselLeadMs);
  applyForkLabels();
  renderSyncCarousel();
};
syncCarouselLeadDown.addEventListener("click", event => {
  event.stopPropagation();
  setCarouselLead(carouselLeadMs - CAROUSEL_LEAD_STEP_MS);
});
syncCarouselLeadUp.addEventListener("click", event => {
  event.stopPropagation();
  setCarouselLead(carouselLeadMs + CAROUSEL_LEAD_STEP_MS);
});
syncCarouselUndo.addEventListener("click", event => {
  event.stopPropagation();
  if (state.subtitleDelayCanUndo === true) send("subtitleDelayUndo", 0);
});
syncCarouselReset.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleDelayReset", 0);
});
syncCarouselGoto.addEventListener("click", event => {
  event.stopPropagation();
  gotoCarouselLine();
});
syncCarouselLive.addEventListener("click", event => {
  event.stopPropagation();
  setCarouselLive(!carouselLive);
});
syncCarouselOpacity.addEventListener("input", () => {
  carouselOpacity = Math.max(15, Math.min(100, Number(syncCarouselOpacity.value) || 100));
  carouselStorageSet("nuvio.syncCarousel.opacity", carouselOpacity);
  syncCarouselControls();
});
syncCarouselOpacity.addEventListener("change", () => {
  syncCarouselOpacity.blur();
  focusShortcutRoot();
});
syncCarouselSearch.addEventListener("input", () => {
  carouselQuery = syncCarouselSearch.value;
  const cues = carouselCues();
  const matches = carouselMatchIndexes(cues, carouselQuery);
  if (matches.length > 0) {
    // Land on the first match at or after the current line so the search feels local.
    const target = matches.find(index => index >= carouselIndex);
    carouselFollow = false;
    carouselIndex = target === undefined ? matches[0] : target;
  }
  carouselLastKey = "";
  renderSyncCarousel();
});
syncCarouselSearch.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    event.stopPropagation();
    jumpCarouselToMatch(event.shiftKey ? -1 : 1);
  }
});
syncCarouselPrevMatch.addEventListener("click", event => {
  event.stopPropagation();
  jumpCarouselToMatch(-1);
});
syncCarouselNextMatch.addEventListener("click", event => {
  event.stopPropagation();
  jumpCarouselToMatch(1);
});
syncCarouselTrack.addEventListener("wheel", event => {
  if (activeModal !== "syncCarousel") return;
  event.preventDefault();
  moveCarousel(event.deltaY > 0 ? 1 : -1);
}, { passive: false });

const renderSubtitleStylePanel = () => {
  const style = state.subtitleStyle || {};
  const pendingOption = pendingSubtitleOptionId && pendingSubtitleOptionId !== String(state.selectedSubtitleOptionId || "")
    ? subtitleSelectionOptions().find(option => option.id === pendingSubtitleOptionId)
    : null;
  const showCustomStyleToggle = pendingOption
    ? false
    : state.showCustomSubtitleStyleToggle === true;
  const storedCustomStyling = state.customSubtitleStylingEnabled === true;
  if (!showCustomStyleToggle || (pendingCustomSubtitleStyling !== null && pendingCustomSubtitleStyling === storedCustomStyling)) {
    clearPendingCustomSubtitleStyling();
  }
  const customStylingEnabled = pendingCustomSubtitleStyling ?? storedCustomStyling;
  subtitleDelayLabel.textContent = state.subtitleDelayLabel || "Subtitle Delay";
  subtitleDelayValue.setAttribute("aria-label", subtitleDelayLabel.textContent);
  if (document.activeElement !== subtitleDelayValue) {
    subtitleDelayValue.value = formatDelay(state.subtitleDelayMs);
  }
  subtitleDelayReset.textContent = state.resetLabel || "Reset";
  if (subtitleDelayUndo) {
    subtitleDelayUndo.textContent = state.undoLabel || "Undo";
    subtitleDelayUndo.disabled = state.subtitleDelayCanUndo !== true;
  }
  autoSyncLabel.textContent = state.autoSyncLabel || "Auto Sync";
  autoSyncReload.textContent = state.reloadSmallLabel || "Reload";
  autoSyncCapture.textContent = state.captureLineLabel || "Capture";
  autoSyncCarousel.textContent = state.syncCarouselLabel || "Carousel";
  customSubtitleStyleSection.hidden = !showCustomStyleToggle;
  customSubtitleStyleLabel.textContent = state.customSubtitleStyleLabel || "Customize ASS/SSA styling";
  customSubtitleStyleToggle.textContent = customStylingEnabled
    ? (state.onLabel || "On")
    : (state.offLabel || "Off");
  customSubtitleStyleToggle.classList.toggle("primary", customStylingEnabled);
  customSubtitleStyleToggle.setAttribute("aria-pressed", customStylingEnabled ? "true" : "false");
  fontSizeLabel.textContent = state.fontSizeLabel || "Font Size";
  fontSizeValue.textContent = `${Number(style.fontSizeSp) || 18}sp`;
  outlineLabel.textContent = state.outlineLabel || "Outline";
  outlineToggle.textContent = style.outlineEnabled ? (state.onLabel || "On") : (state.offLabel || "Off");
  outlineToggle.classList.toggle("primary", Boolean(style.outlineEnabled));
  boldLabel.textContent = state.boldLabel || "Bold";
  boldToggle.textContent = style.bold ? (state.onLabel || "On") : (state.offLabel || "Off");
  boldToggle.classList.toggle("primary", Boolean(style.bold));
  bottomOffsetLabel.textContent = state.bottomOffsetLabel || "Bottom Offset";
  bottomOffsetValue.textContent = String(Number(style.bottomOffset) || 0);
  subtitleColorLabel.textContent = state.colorLabel || "Color";
  textOpacityLabel.textContent = state.textOpacityLabel || "Text Opacity";
  const textAlpha = Math.round((parseArgb(style.textColor).alpha / 255) * 100);
  textOpacityValue.textContent = `${textAlpha}%`;
  outlineColorLabel.textContent = state.outlineColorLabel || "Outline Color";
  subtitleStyleReset.textContent = state.resetDefaultsLabel || "Reset Defaults";
  subtitleFontLabel.textContent = state.fontLabel || "Font";
  const activeFont = (state.subtitleFonts || []).find(font => font.id === (style.fontId || "default"));
  subtitleFontName.textContent = activeFont ? activeFont.label : ((state.subtitleFonts || [])[0] || {}).label || "";
  renderFontPicker();
  shadowLabel.textContent = state.shadowLabel || "Drop shadow";
  shadowToggle.textContent = style.shadowEnabled ? (state.onLabel || "On") : (state.offLabel || "Off");
  shadowToggle.classList.toggle("primary", Boolean(style.shadowEnabled));
  shadowOpacityLabel.textContent = state.shadowOpacityLabel || "Shadow opacity";
  shadowOpacityValue.textContent = `${Number(style.shadowOpacity) || 0}%`;
  shadowSizeLabel.textContent = state.shadowSizeLabel || "Shadow size";
  shadowSizeValue.textContent = String(Number(style.shadowSize) || 1);
  renderSwatches(subtitleColorSwatches, state.subtitleColorSwatches, style.textColor, "subtitleTextColor");
  renderSwatches(outlineColorSwatches, state.subtitleColorSwatches, style.outlineColor, "subtitleOutlineColor");
  backgroundColorLabel.textContent = state.backgroundColorLabel || "Background Color";
  backgroundOpacityLabel.textContent = state.backgroundOpacityLabel || "Background opacity";
  backgroundOpacityValue.textContent = `${Math.round((parseArgb(style.backgroundColor).alpha / 255) * 100)}%`;
  renderSwatches(backgroundColorSwatches, state.subtitleColorSwatches, style.backgroundColor, "subtitleBackgroundColor");
  outlineColorSection.hidden = !style.outlineEnabled;
  shadowOpacitySection.hidden = !style.shadowEnabled;
  shadowSizeSection.hidden = !style.shadowEnabled;
  renderAutoSyncCues();
};

const isBuiltInFont = id => ["default", "sans", "serif", "mono"].includes(id);
const fontSampleFamily = id => ({ sans: "sans-serif", serif: "serif", mono: "monospace" })[id] || "inherit";

const renderFontPicker = () => {
  subtitleFontModalTitle.textContent = state.fontLabel || "Font";
  subtitleFontImport.textContent = state.fontImportLabel || "Import font";
  subtitleFontDone.textContent = state.doneLabel || "Done";
  subtitleFontHint.textContent = state.fontImportHint || "";
  subtitleFontError.textContent = state.fontImportError || "";
  subtitleFontError.hidden = !state.subtitleFontImportFailed;
  if (!fontPickerOpen) return;
  const selectedId = (state.subtitleStyle || {}).fontId || "default";
  subtitleFontList.textContent = "";
  (state.subtitleFonts || []).forEach((font, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "font-option";
    const row = document.createElement("button");
    row.type = "button";
    row.className = `track-row${font.id === selectedId ? " selected" : ""}`;
    row.addEventListener("click", event => {
      event.stopPropagation();
      send("subtitleFont", index);
    });
    const sample = document.createElement("span");
    sample.className = "font-option-sample";
    sample.style.fontFamily = fontSampleFamily(font.id);
    sample.textContent = "Aa";
    const label = document.createElement("span");
    label.className = "track-label";
    label.textContent = font.label;
    row.append(sample, label);
    if (font.id === selectedId) row.appendChild(buildCheckIcon());
    wrapper.appendChild(row);
    if (!isBuiltInFont(font.id)) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "panel-button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", (state.fontRemoveLabel || "Remove {name}").replace("{name}", font.label));
      remove.addEventListener("click", event => {
        event.stopPropagation();
        send("subtitleFontRemove", index);
      });
      wrapper.appendChild(remove);
    }
    subtitleFontList.appendChild(wrapper);
  });
};

const setFontPickerOpen = open => {
  fontPickerOpen = open;
  if (open) renderFontPicker();
  setModalVisibility(subtitleFontModal, open);
};

const subtitleSyncStatusIcons = {
  synced: "icon-check",
  not_needed: "icon-sync-status-arrow",
  in_progress: "icon-sync",
  no_fit: "icon-sync-status-priority",
  no_reference: "icon-sync-status-minus",
  failed: "icon-sync-status-close",
};

const renderSubtitleSyncStatus = () => {
  const syncState = state.subtitleSyncState || "";
  subtitleSyncStatus.hidden = !syncState;
  subtitleModal.classList.toggle("has-sync-status", Boolean(syncState));
  subtitleSyncStatus.dataset.state = syncState;
  subtitleSyncStatus.textContent = "";
  if (!syncState) return;
  const icon = document.createElement("span");
  icon.className = "subtitle-sync-status-icon";
  icon.innerHTML = `<svg aria-hidden="true"><use href="#${subtitleSyncStatusIcons[syncState] || "icon-sync"}"></use></svg>`;
  const text = document.createElement("span");
  text.className = "subtitle-sync-status-text";
  const title = document.createElement("span");
  title.className = "subtitle-sync-status-title";
  title.textContent = state.subtitleSyncStatusTitle || "Auto sync status";
  const label = document.createElement("span");
  label.className = "subtitle-sync-status-label";
  label.textContent = state.subtitleSyncStateLabel || "";
  text.append(title, label);
  subtitleSyncStatus.append(icon, text);
};

const renderSubtitleModal = () => {
  subtitlePanelTitle.textContent = state.subtitlesPanelTitle || "Subtitles";
  subtitleLanguageRailTitle.textContent = state.subtitleLanguagesLabel || "Languages";
  subtitleOptionsRailTitle.textContent = state.subtitlesPanelTitle || "Subtitles";
  subtitleStyleRailTitle.textContent = state.subtitleStyleTabLabel || "Style";
  if (subtitleLoadFile) {
    subtitleLoadFile.style.display = state.subtitleLoadFileEnabled === false ? "none" : "";
  }
  renderSubtitleSelectionRails();
  renderSubtitleSyncStatus();
};

const filterRows = document.querySelectorAll(".filter-row");
let filterRowPointerId = null;
let filterRowStartX = null;
let filterRowStartY = null;
let filterRowDragging = false;

const resetFilterRowDragHelpers = () => {
  filterRowPointerId = null;
  filterRowStartX = null;
  filterRowStartY = null;
  filterRowDragging = false;
};

const releaseFilterRowPointerCaptures = () => {
  filterRows.forEach(filterRow => {
    if (filterRow?.hasPointerCapture(filterRowPointerId)) {
      filterRow.releasePointerCapture(filterRowPointerId);
      resetFilterRowDragHelpers();
    }
  });
};

filterRows.forEach(filterRow => {
  const setXYValues = (event) => {
    filterRowStartX = event.screenX;
    filterRowStartY = event.screenY;
  };
  const prepareDrag = (event) => {
    resetFilterRowDragHelpers();
    setXYValues(event);
  }
  const shouldDragStart = (event) => {
    const dx = Math.abs(event.screenX - filterRowStartX);
    const dy = Math.abs(event.screenY - filterRowStartY);
    if (dx > 8 || dy > 8) {
      filterRow.setPointerCapture(event.pointerId);
      filterRowPointerId = event.pointerId;
      filterRowDragging = true;
    }
  };
  const clearDrag = (event) => {
    filterRow.releasePointerCapture(event.pointerId);
    resetFilterRowDragHelpers();
  };
  const drag = (event) => {
    if (filterRowStartX && !filterRowDragging) shouldDragStart(event);
    if (filterRow.hasPointerCapture(event.pointerId)) filterRow.scrollLeft -= event.movementX;
  };

  filterRow.addEventListener("pointerdown", (event) => {
    if (event.button == 0) prepareDrag(event);
  });
  filterRow.addEventListener("pointermove", drag);
  filterRow.addEventListener("pointerup", clearDrag);
  filterRow.addEventListener("pointercancel", clearDrag);
});

const normalizeItems = items =>
  Array.isArray(items) ? items.filter(item => item && typeof item === "object") : [];

const scrollChildIntoContainer = (container, child, axis = "x", behavior = "instant", blockAlign = "start") => {
  if (!container || !child) return;
  if (axis === "x") {
    const left = Math.max(0, child.offsetLeft - container.offsetLeft);
    if (behavior === "smooth" && typeof container.scrollTo === "function") {
      container.scrollTo({ left, behavior: "smooth" });
    } else {
      container.scrollLeft = left;
    }
    return;
  }
  const offset = blockAlign === "center"
    ? child.offsetTop - container.offsetTop - (container.clientHeight / 2)
    : child.offsetTop - container.offsetTop;
  container.scrollTop = Math.max(0, offset);
};

const appendFilterChip = (container, label, selected, onSelect, isLoading = false, hasError = false) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `filter-chip${selected ? " selected" : ""}${hasError ? " has-error" : ""}`;
  if (isLoading) {
    const loading = document.createElement("span");
    loading.className = "filter-chip-loading";
    chip.appendChild(loading);
  }
  const text = document.createElement("span");
  text.textContent = label;
  chip.appendChild(text);
  chip.addEventListener("click", event => {
    event.stopPropagation();
    if (!selected) {
      scrollChildIntoContainer(container, chip, "x", "smooth");
      onSelect();
    }
  });
  container.appendChild(chip);
};

const renderFilterRow = (container, filters, selectedId, onSelect) => {
  container.textContent = "";
  const list = normalizeItems(filters);
  container.hidden = list.length === 0;
  list.forEach(filter => {
    appendFilterChip(
      container,
      filter.label || state.allFilterLabel || "All",
      String(filter.id ?? "") === String(selectedId ?? ""),
      () => onSelect(String(filter.id ?? "")),
      Boolean(filter.isLoading),
      Boolean(filter.hasError),
    );
  });
};

const SourceRowEstimatedHeight = 116;
const SourceRowGap = 8;
const SourceRowOverscanPx = 720;

const sourceKeyForItems = items => {
  const first = items[0] || {};
  const last = items[items.length - 1] || {};
  return [
    sourceFilterId || "",
    items.length,
    first.index == null ? "" : first.index,
    first.label || "",
    last.index == null ? "" : last.index,
    last.label || "",
  ].join("\u0001");
};

const resetSourceVirtualState = (items, key) => {
  sourceVirtualKey = key;
  sourceVirtualItems = items;
  sourceVirtualHeights = new Array(items.length).fill(SourceRowEstimatedHeight);
  sourceVirtualOffsets = [];
  sourceVirtualTotalHeight = 0;
  sourceVirtualSpacer = null;
  window.cancelAnimationFrame(sourceVirtualRenderRaf);
  sourceVirtualRenderRaf = 0;
};

const rebuildSourceVirtualLayout = () => {
  let offset = 0;
  sourceVirtualOffsets = sourceVirtualItems.map((_, index) => {
    const current = offset;
    offset += sourceVirtualHeights[index] || SourceRowEstimatedHeight;
    if (index < sourceVirtualItems.length - 1) offset += SourceRowGap;
    return current;
  });
  sourceVirtualTotalHeight = offset;
  if (sourceVirtualSpacer) {
    sourceVirtualSpacer.style.height = `${sourceVirtualTotalHeight}px`;
  }
};

const sourceIndexForOffset = offset => {
  let low = 0;
  let high = sourceVirtualOffsets.length - 1;
  let result = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const rowBottom = sourceVirtualOffsets[mid] + (sourceVirtualHeights[mid] || SourceRowEstimatedHeight);
    if (rowBottom < offset) {
      low = mid + 1;
    } else {
      result = mid;
      high = mid - 1;
    }
  }
  return result;
};

const buildSourceRow = (item, onSelect) => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = `track-row stream-row source-row${item.isCurrent ? " selected" : ""}${item.isEnabled === false ? " disabled" : ""}`;
  row.disabled = item.isEnabled === false;
  row.addEventListener("click", event => {
    event.stopPropagation();
    onSelect(item);
  });

  const copy = document.createElement("span");
  copy.className = "track-copy";

  const top = document.createElement("span");
  top.className = "track-row-top";
  const name = document.createElement("span");
  name.className = "stream-name";
  name.textContent = item.label || "Stream";
  top.appendChild(name);
  if (item.isCurrent) {
    const chip = document.createElement("span");
    chip.className = "status-chip";
    chip.textContent = state.playingLabel || "Playing";
    top.appendChild(chip);
  }

  let subtitle = null;
  if (item.subtitle) {
    subtitle = document.createElement("span");
    subtitle.className = "stream-subtitle";
    subtitle.textContent = item.subtitle;
  }

  const isTopPlacement = (item.badgePlacement || "").toUpperCase() === "TOP";
  const badges = Array.isArray(item.badges) ? item.badges.filter(b => b && b.imageURL) : [];
  const hasSize = Boolean(item.formattedSize);
  let badgeRow = null;
  if (badges.length > 0 || hasSize) {
    badgeRow = document.createElement("span");
    badgeRow.className = `stream-badge-row${isTopPlacement ? " badge-placement-top" : ""}`;

    badges.forEach(badge => {
      const container = document.createElement("span");
      container.className = "stream-badge-chip-container";
      
      const tagStyle = (badge.tagStyle || "").trim().toLowerCase();
      const isFilled = tagStyle === "filled";
      
      if (badge.tagColor && isFilled) {
        const bg = formatCssColor(badge.tagColor);
        if (bg) container.style.backgroundColor = bg;
      }
      
      if (badge.borderColor) {
        const borderCol = formatCssColor(badge.borderColor);
        if (borderCol) container.style.border = `1px solid ${borderCol}`;
      }

      const img = document.createElement("img");
      img.className = "stream-badge-chip-img";
      img.alt = badge.name || "";
      img.loading = "lazy";
      setImageSource(img, badge.imageURL);
      container.appendChild(img);
      badgeRow.appendChild(container);
    });

    if (hasSize) {
      const sizeBadge = document.createElement("span");
      sizeBadge.className = "stream-size-badge";
      sizeBadge.textContent = item.formattedSize;
      badgeRow.appendChild(sizeBadge);
    }
  }

  if (isTopPlacement) {
    if (badgeRow) copy.appendChild(badgeRow);
    copy.appendChild(top);
    if (subtitle) copy.appendChild(subtitle);
  } else {
    copy.appendChild(top);
    if (subtitle) copy.appendChild(subtitle);
    if (badgeRow) copy.appendChild(badgeRow);
  }

  row.appendChild(copy);

  if (item.showAddonLogo && (item.addonLogo || item.addonName)) {
    const addonCol = document.createElement("span");
    addonCol.className = "stream-addon-col";

    if (item.addonLogo) {
      const logoImg = document.createElement("img");
      logoImg.className = "stream-addon-logo";
      logoImg.alt = item.addonName || "";
      setImageSource(logoImg, item.addonLogo);
      addonCol.appendChild(logoImg);
    }

    if (item.addonName) {
      const addonLabel = document.createElement("span");
      addonLabel.className = "stream-addon-label";
      addonLabel.textContent = item.addonName;
      addonCol.appendChild(addonLabel);
    }

    row.appendChild(addonCol);
  }

  return row;
};

const renderSourceVirtualRows = () => {
  sourceVirtualRenderRaf = 0;
  if (!sourceVirtualSpacer) return;
  const count = sourceVirtualItems.length;
  if (count === 0) return;

  const viewportTop = Math.max(0, sourceList.scrollTop - SourceRowOverscanPx);
  const viewportBottom = sourceList.scrollTop + sourceList.clientHeight + SourceRowOverscanPx;
  const start = sourceIndexForOffset(viewportTop);
  let end = start;
  while (end < count && sourceVirtualOffsets[end] <= viewportBottom) {
    end += 1;
  }
  end = Math.min(count, Math.max(end + 1, start + 1));

  sourceVirtualSpacer.textContent = "";
  const fragment = document.createDocumentFragment();
  const rendered = [];
  for (let index = start; index < end; index += 1) {
    const item = sourceVirtualItems[index];
    const wrapper = document.createElement("div");
    wrapper.className = "source-virtual-row";
    wrapper.style.transform = `translateY(${sourceVirtualOffsets[index]}px)`;
    const row = buildSourceRow(item, selected => {
      send("selectSource", Number(selected.index) || 0);
      window.setTimeout(closePlayerModal, 120);
    });
    wrapper.appendChild(row);
    fragment.appendChild(wrapper);
    rendered.push({ index, wrapper });
  }
  sourceVirtualSpacer.appendChild(fragment);

  window.requestAnimationFrame(() => {
    let changed = false;
    rendered.forEach(({ index, wrapper }) => {
      const measured = Math.ceil(wrapper.getBoundingClientRect().height);
      if (measured > 0 && Math.abs((sourceVirtualHeights[index] || SourceRowEstimatedHeight) - measured) > 1) {
        sourceVirtualHeights[index] = measured;
        changed = true;
      }
    });
    if (changed) {
      rebuildSourceVirtualLayout();
      requestSourceVirtualRender();
    }
  });
};

const requestSourceVirtualRender = () => {
  if (sourceVirtualRenderRaf) return;
  sourceVirtualRenderRaf = window.requestAnimationFrame(renderSourceVirtualRows);
};

const renderSourceModal = (modalOpened = false) => {
  sourcePanelTitle.textContent = state.sourcesPanelTitle || "Sources";
  sourceReloadButton.textContent = state.reloadLabel || "Reload";
  sourceCloseButton.textContent = state.panelCloseLabel || "Close";
  sourceContextLabel.textContent = state.episodeText || state.title || "";
  sourceContextLabel.hidden = !sourceContextLabel.textContent;

  const filters = normalizeItems(state.sourceFilters);
  if (sourceFilterId && !filters.some(filter => String(filter.id || "") === sourceFilterId)) {
    sourceFilterId = "";
  }
  renderFilterRow(sourceFilterList, filters, sourceFilterId, id => {
    sourceFilterId = id;
    sourceList.scrollTop = 0;
    renderSourceModal(true);
  });

  if (!modalOpened || !sourceVirtualSpacer) {
    window.requestAnimationFrame(() => {
      scrollChildIntoContainer(sourceFilterList, sourceFilterList.querySelector(".filter-chip.selected"), "x");
    });
  }

  sourceList.textContent = "";
  sourceList.classList.remove("virtualized");
  let items = normalizeItems(state.sourceItems);
  if (sourceFilterId) {
    items = items.filter(item => String(item.filterId || "") === sourceFilterId);
  }
  if (items.length === 0) {
    sourceVirtualItems = [];
    sourceVirtualSpacer = null;
    window.cancelAnimationFrame(sourceVirtualRenderRaf);
    sourceVirtualRenderRaf = 0;
    appendEmptyTrackState(
      sourceList,
      state.sourceIsLoading ? "Loading streams..." : (state.noStreamsLabel || "No streams found"),
    );
    return;
  }
  const nextKey = sourceKeyForItems(items);
  if (nextKey !== sourceVirtualKey) {
    resetSourceVirtualState(items, nextKey);
    sourceList.scrollTop = 0;
  } else {
    sourceVirtualItems = items;
  }
  sourceList.classList.add("virtualized");
  sourceVirtualSpacer = document.createElement("div");
  sourceVirtualSpacer.className = "source-virtual-spacer";
  sourceList.appendChild(sourceVirtualSpacer);
  rebuildSourceVirtualLayout();
  requestSourceVirtualRender();
};

const appendEpisodeRow = (container, item) => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = `track-row episode-row${item.isCurrent ? " selected" : ""}`;
  if (item.isCurrent) row.setAttribute("aria-current", "true");
  row.addEventListener("click", event => {
    event.stopPropagation();
    send("selectEpisode", Number(item.index) || 0);
  });

  const thumb = document.createElement("span");
  thumb.className = `episode-thumb${state.blurUnwatchedEpisodes && !item.isWatched && !item.isCurrent ? " blurred" : ""}`;
  if (item.thumbnail) {
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    setImageSource(image, item.thumbnail);
    thumb.appendChild(image);
  }
  if (item.code) {
    const code = document.createElement("span");
    code.className = "episode-code";
    code.textContent = item.code;
    thumb.appendChild(code);
  }
  if (item.isWatched) {
    const watched = document.createElement("span");
    watched.className = "episode-watched";
    watched.appendChild(buildCheckIcon());
    thumb.appendChild(watched);
  }
  row.appendChild(thumb);

  const copy = document.createElement("span");
  copy.className = "episode-copy";
  const name = document.createElement("span");
  name.className = "episode-name";
  name.textContent = item.title || item.code || "Episode";
  copy.appendChild(name);
  if (item.released) {
    const released = document.createElement("span");
    released.className = "episode-release";
    released.textContent = item.released;
    copy.appendChild(released);
  }
  if (item.overview) {
    const overview = document.createElement("span");
    overview.className = "episode-overview";
    overview.textContent = item.overview;
    copy.appendChild(overview);
  }
  row.appendChild(copy);
  container.appendChild(row);
};

const ensureEpisodeSeason = (modalOpened) => {
  const seasons = normalizeItems(state.episodeSeasons);
  if (seasons.length === 0) {
    selectedEpisodeSeason = null;
    rememberedEpisodeSeason = null;
    return null;
  }
  if (
    selectedEpisodeSeason == null ||
    !seasons.some(season => Number(season.season) === Number(selectedEpisodeSeason))
  ) {
    const preferred = seasons.find(season => Boolean(season.isSelected)) || seasons[0];
    selectedEpisodeSeason = Number(preferred.season) || 0;
    rememberedEpisodeSeason = selectedEpisodeSeason;
  }
  return modalOpened ? selectedEpisodeSeason : rememberedEpisodeSeason;
};

const compareArrays = (prevArray, currArray) => {
  if (prevArray === null || currArray === null) return false;
  if (!Array.isArray(prevArray) || !Array.isArray(currArray)) return false;
  if (prevArray.length !== currArray.length) return false;
  return (JSON.stringify(currArray) === JSON.stringify(prevArray));
};

const renderEpisodeList = (modalOpened = false) => {
  episodesPanelTitle.textContent = state.episodesPanelTitle || "Episodes";
  episodesCloseButton.textContent = state.panelCloseLabel || "Close";

  const selectedSeason = ensureEpisodeSeason(modalOpened);
  const seasons = normalizeItems(state.episodeSeasons);
  renderFilterRow(
    seasonFilterList,
    seasons.map(season => ({ id: String(season.season), label: season.label })),
    selectedSeason == null ? "" : String(selectedSeason),
    id => {
      selectedEpisodeSeason = Number(id);
      currentEpisodeItems = [];
      renderEpisodeList(true);
    },
  );

  if (!modalOpened) {
    window.requestAnimationFrame(() => {
      scrollChildIntoContainer(seasonFilterList, seasonFilterList.querySelector(".filter-chip.selected"), "x");
    });
  }

  let items = normalizeItems(state.episodeItems);
  if (selectedSeason != null) {
    items = items.filter(item => Number(item.season) === Number(selectedSeason));
  }
  if (items.length === 0) {
    episodeList.textContent = "";
    appendEmptyTrackState(episodeList, state.noEpisodesLabel || "No episodes available");
    return;
  }

  if (!compareArrays(currentEpisodeItems, items)) {
    episodeList.textContent = "";
    items.forEach(item => appendEpisodeRow(episodeList, item));
    currentEpisodeItems = items;

    window.requestAnimationFrame(() => {
      const selectedEpisode = episodeList.querySelector(".track-row.episode-row.selected");
      if (selectedEpisode) {
        scrollChildIntoContainer(episodeList, selectedEpisode, "y");
      } else {
        episodeList.scrollTop = 0;
      }
    });
  }
};

const renderEpisodeStreams = (modalOpened = false) => {
  streamsPanelTitle.textContent = state.streamsPanelTitle || "Streams";
  episodeBackButton.textContent = state.backLabel || "Back";
  episodeReloadButton.textContent = state.reloadLabel || "Reload";
  episodeStreamsCloseButton.textContent = state.panelCloseLabel || "Close";
  episodeStreamContextLabel.textContent = state.selectedEpisodeLabel || "";
  episodeStreamContextLabel.hidden = !episodeStreamContextLabel.textContent;

  const filters = normalizeItems(state.episodeStreamFilters);
  if (episodeStreamFilterId && !filters.some(filter => String(filter.id || "") === episodeStreamFilterId)) {
    episodeStreamFilterId = "";
  }
  renderFilterRow(episodeStreamFilterList, filters, episodeStreamFilterId, id => {
    episodeStreamFilterId = id;
    episodeStreamList.scrollTop = 0;
    currentEpisodeStreamItems = [];
    renderEpisodeStreams(true);
  });

  if (!modalOpened && currentEpisodeStreamItems?.length === 0) {
    window.requestAnimationFrame(() => {
      scrollChildIntoContainer(episodeStreamFilterList, episodeStreamFilterList.querySelector(".filter-chip.selected"), "x");
    });
  }

  let items = normalizeItems(state.episodeStreamItems);
  if (episodeStreamFilterId) {
    items = items.filter(item => String(item.filterId || "") === episodeStreamFilterId);
  }
  if (items.length === 0) {
    episodeStreamList.textContent = "";
    appendEmptyTrackState(
      episodeStreamList,
      state.episodeStreamsIsLoading ? "Loading streams..." : (state.noStreamsLabel || "No streams found"),
    );
    return;
  }
  if (!compareArrays(currentEpisodeStreamItems, items)) {
    episodeStreamList.textContent = "";
    items.forEach(item => {
      episodeStreamList.appendChild(buildSourceRow(item, selected => {
        send("selectEpisodeStream", Number(selected.index) || 0);
        window.setTimeout(closePlayerModal, 120);
      }));
    });
    currentEpisodeStreamItems = items;
  };
};

const renderEpisodesModal = (modalOpened = false) => {
  const showStreams = Boolean(state.episodeStreamsVisible);
  episodeListView.hidden = showStreams;
  episodeStreamsView.hidden = !showStreams;
  if (showStreams) {
    renderEpisodeStreams();
  } else {
    renderEpisodeList(modalOpened);
  }
};

const setInputValue = (input, value) => {
  if (document.activeElement !== input && input.value !== value) {
    input.value = value;
  }
};

const renderSubmitIntroModal = () => {
  submitIntroPanelTitle.textContent = state.submitIntroPanelTitle || "Submit Timestamps";
  submitIntroCloseButton.textContent = state.panelCloseLabel || "Close";
  segmentTypeLabel.textContent = state.submitIntroSegmentTypeLabel || "SEGMENT TYPE";
  segmentIntroButton.textContent = state.submitIntroSegmentIntroLabel || "Intro";
  segmentRecapButton.textContent = state.submitIntroSegmentRecapLabel || "Recap";
  segmentOutroButton.textContent = state.submitIntroSegmentOutroLabel || "Outro";
  startTimeLabel.textContent = state.submitIntroStartTimeLabel || "START TIME (MM:SS)";
  endTimeLabel.textContent = state.submitIntroEndTimeLabel || "END TIME (MM:SS)";
  captureStartButton.textContent = state.submitIntroCaptureLabel || "Capture";
  captureEndButton.textContent = state.submitIntroCaptureLabel || "Capture";
  submitIntroCancelButton.textContent = state.cancelLabel || "Cancel";
  submitIntroSubmitButton.textContent = state.isSubmitIntroSubmitting
    ? `${state.submitIntroSubmitLabel || "Submit"}...`
    : (state.submitIntroSubmitLabel || "Submit");
  submitIntroSubmitButton.disabled = Boolean(state.isSubmitIntroSubmitting);

  [segmentIntroButton, segmentRecapButton, segmentOutroButton].forEach(button => {
    button.classList.toggle("selected", button.dataset.segment === submitIntroDraft.segmentType);
  });
  setInputValue(submitIntroStartInput, submitIntroDraft.startTime);
  setInputValue(submitIntroEndInput, submitIntroDraft.endTime);
  submitIntroStatus.textContent = submitIntroDraft.status || state.submitIntroStatusMessage || "";
};

const renderP2pConsentModal = () => {
  p2pConsentTitle.textContent = state.p2pConsentTitle || "P2P Streaming";
  p2pConsentBody.textContent = state.p2pConsentBody || "";
  p2pConsentCloseButton.textContent = state.p2pConsentCancelLabel || "Cancel";
  p2pConsentCancelButton.textContent = state.p2pConsentCancelLabel || "Cancel";
  p2pConsentEnableButton.textContent = state.p2pConsentEnableLabel || "Enable P2P";
};

const formatChapterClock = ms => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = value => String(value).padStart(2, "0");
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
};

const currentChapterIndex = chapters => {
  const positionMs = Math.max(0, Number(state.positionMs) || 0);
  let index = -1;
  chapters.forEach((chapter, i) => {
    if (chapter.startMs <= positionMs) index = i;
  });
  return index;
};

let chapterListSignature = "";

let streamInfoSignature = "";

const renderStreamInfoModal = () => {
  const sections = Array.isArray(state.streamInfoSections) ? state.streamInfoSections : [];
  const signature = JSON.stringify(sections);
  if (signature === streamInfoSignature) return;
  streamInfoSignature = signature;
  streamInfoContent.textContent = "";
  sections.forEach(section => {
    const block = document.createElement("div");
    block.className = "stream-info-section";
    const title = document.createElement("div");
    title.className = "stream-info-section-title";
    title.textContent = String(section.title || "").toUpperCase();
    block.appendChild(title);
    if (section.name) {
      const head = document.createElement("div");
      head.className = "stream-info-source";
      if (section.logo) {
        const logo = document.createElement("img");
        logo.className = "stream-info-logo";
        logo.alt = "";
        logo.draggable = false;
        logo.addEventListener("error", () => logo.remove());
        logo.src = section.logo;
        head.appendChild(logo);
      }
      const names = document.createElement("div");
      names.className = "stream-info-names";
      const name = document.createElement("div");
      name.className = "stream-info-name";
      name.textContent = section.name;
      names.appendChild(name);
      if (section.subtitle) {
        const subtitle = document.createElement("div");
        subtitle.className = "stream-info-secondary";
        subtitle.textContent = section.subtitle;
        names.appendChild(subtitle);
      }
      head.appendChild(names);
      block.appendChild(head);
      if (section.description) {
        const description = document.createElement("div");
        description.className = "stream-info-secondary";
        description.textContent = section.description;
        block.appendChild(description);
      }
    }
    if (Array.isArray(section.items) && section.items.length) {
      const row = document.createElement("div");
      row.className = "stream-info-row";
      section.items.forEach(item => {
        const cell = document.createElement("div");
        cell.className = "stream-info-item";
        const label = document.createElement("div");
        label.className = "stream-info-label";
        label.textContent = item.label;
        const value = document.createElement("div");
        value.className = "stream-info-value";
        value.textContent = item.value;
        cell.append(label, value);
        row.appendChild(cell);
      });
      block.appendChild(row);
    }
    streamInfoContent.appendChild(block);
  });
};

const renderChaptersModal = (modalOpened = false) => {
  const chapters = Array.isArray(state.chapters) ? state.chapters : [];
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  const positionMs = Math.max(0, Number(state.positionMs) || 0);
  chaptersPanelTitle.textContent = state.chaptersPanelTitle || "Chapters";
  chaptersCloseButton.textContent = state.panelCloseLabel || "Close";
  const signature = JSON.stringify(chapters);
  if (signature !== chapterListSignature) {
    chapterListSignature = signature;
    chapterList.textContent = "";
    chapters.forEach((chapter, index) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "chapter-row";
      row.addEventListener("click", event => {
        event.stopPropagation();
        send("selectChapter", index);
        window.setTimeout(closePlayerModal, 120);
      });
      const main = document.createElement("span");
      main.className = "chapter-row-main";
      const lead = document.createElement("span");
      lead.className = "chapter-row-lead";
      lead.textContent = String(index + 1);
      const name = document.createElement("span");
      name.className = "chapter-row-name";
      name.textContent = chapter.title;
      const time = document.createElement("span");
      time.className = "chapter-row-time";
      time.textContent = formatChapterClock(chapter.startMs);
      main.append(lead, name, time);
      const extra = document.createElement("span");
      extra.className = "chapter-row-extra";
      extra.hidden = true;
      const bar = document.createElement("span");
      bar.className = "chapter-row-bar";
      bar.appendChild(document.createElement("span"));
      const remaining = document.createElement("span");
      remaining.className = "chapter-row-remaining";
      extra.append(bar, remaining);
      row.append(main, extra);
      chapterList.appendChild(row);
    });
  }
  const current = currentChapterIndex(chapters);
  Array.from(chapterList.children).forEach((row, index) => {
    const isCurrent = index === current;
    row.classList.toggle("current", isCurrent);
    const lead = row.querySelector(".chapter-row-lead");
    const hasIcon = lead.firstElementChild !== null;
    if (isCurrent && !hasIcon) {
      lead.innerHTML = '<svg aria-hidden="true"><use href="#icon-play"></use></svg>';
    } else if (!isCurrent && hasIcon) {
      lead.textContent = String(index + 1);
    }
    const extra = row.querySelector(".chapter-row-extra");
    extra.hidden = !isCurrent;
    if (!isCurrent) return;
    const startMs = chapters[index].startMs;
    const endMs = chapters[index + 1] ? chapters[index + 1].startMs : durationMs;
    if (endMs > startMs) {
      const fraction = Math.min(1, Math.max(0, (positionMs - startMs) / (endMs - startMs)));
      row.querySelector(".chapter-row-bar > span").style.width = `${fraction * 100}%`;
      row.querySelector(".chapter-row-remaining").textContent = (state.chapterRemainingTemplate || "{time} left")
        .replace("{time}", formatChapterClock(Math.max(0, endMs - positionMs)));
    }
  });
  if (modalOpened && current >= 0) {
    const row = chapterList.children[current];
    if (row) scrollChildIntoContainer(chapterList, row, "y", "instant", "center");
  }
};

let chapterMarksSignature = "";

const renderChapterMarks = () => {
  const chapters = Array.isArray(state.chapters) ? state.chapters : [];
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  const signature = `${durationMs}|${JSON.stringify(chapters.map(chapter => chapter.startMs))}`;
  if (signature !== chapterMarksSignature) {
    chapterMarksSignature = signature;
    chapterMarks.textContent = "";
    if (durationMs > 0) {
      chapters.forEach(chapter => {
        const fraction = chapter.startMs / durationMs;
        if (fraction <= 0 || fraction >= 1) return;
        const mark = document.createElement("span");
        mark.className = "chapter-mark";
        mark.style.left = `${fraction * 100}%`;
        chapterMarks.appendChild(mark);
      });
    }
  }
  const index = currentChapterIndex(chapters);
  setText(chapterTitle, index >= 0 && state.chapterTitleEnabled !== false ? chapters[index].title : "");
};

const renderActiveModal = (modalOpened = false) => {
  if (activeModal === "audio") renderAudioTrackList();
  if (activeModal === "subtitles") renderSubtitleModal();
  if (activeModal === "syncCarousel") renderSyncCarousel();
  if (activeModal === "speed") renderSpeedOptionList();
  if (activeModal === "sources") renderSourceModal(modalOpened);
  if (activeModal === "episodes") renderEpisodesModal(modalOpened);
  if (activeModal === "chapters") renderChaptersModal(modalOpened);
  if (activeModal === "streamInfo") renderStreamInfoModal();
  if (activeModal === "submitIntro") renderSubmitIntroModal();
  if (activeModal === "p2pConsent") renderP2pConsentModal();
  if (activeModal === "party") renderPartyModal();
};

window.nuvioNativeViewportChanged = () => {
  root.classList.add("native-resizing");
  window.clearTimeout(nativeViewportTimer);
  const timeoutMs = state.isInPip ? 5000 : 180;
  nativeViewportTimer = window.setTimeout(() => {
    root.classList.remove("native-resizing");
  }, timeoutMs);
  syncSkipPromptPlacement(skipPrompt.classList.contains("visible"));
  if (activeModal) renderActiveModal();
};

window.nuvioNativeResizeEnded = () => {
  window.clearTimeout(nativeViewportTimer);
  root.classList.remove("native-resizing");
  noteChromeActivity(true);
  syncSkipPromptPlacement(skipPrompt.classList.contains("visible"));
  if (activeModal) renderActiveModal();
};

const trackListSignature = tracks =>
  normalizeTracks(tracks)
    .map(track => [
      track.id == null ? "" : String(track.id),
      track.index == null ? "" : String(track.index),
      track.label == null ? "" : String(track.label),
      track.language == null ? "" : String(track.language),
      Boolean(track.selected) ? "1" : "0",
    ].join(":"))
    .join("|");

let openingHideTimer = 0;

const renderOpeningOverlay = suppress => {
  const progress = normalizedOpeningProgress();
  const artworkUrl = setImageSource(openingArtwork, state.openingArtwork);
  const logoUrl = setImageSource(openingLogoBase, state.openingLogo);
  setImageSource(openingLogoFill, state.openingLogo);

  const hasProgress = progress !== null;
  const openingBootstrap = !hasReceivedPlayerControls;
  const wantsOpening = Boolean(openingBootstrap || state.showOpeningOverlay);
  const showOpening = Boolean(!suppress && wantsOpening && state.isLoading);
  const titleText = String(state.openingTitle || state.title || "").trim();
  const messageText = String(state.openingMessage || "").trim();
  const showHorizontalProgress = hasProgress && !logoUrl;

  window.clearTimeout(openingHideTimer);
  if (showOpening) {
    if (openingOverlay.hidden) {
      openingOverlay.hidden = false;
      void openingOverlay.offsetWidth;
    }
  } else if (!openingOverlay.hidden) {
    openingHideTimer = window.setTimeout(() => { openingOverlay.hidden = true; }, 260);
  }
  root.classList.toggle("opening-active", showOpening);
  openingOverlay.classList.toggle("visible", showOpening);
  openingOverlay.classList.toggle("has-artwork", Boolean(artworkUrl));
  openingOverlay.classList.toggle("has-progress", hasProgress);
  openingOverlay.setAttribute("aria-hidden", showOpening ? "false" : "true");
  openingBackButton.setAttribute("aria-label", state.closeLabel || "Close player");
  syncFullscreenButtons();

  openingLogoSlot.hidden = !logoUrl;
  openingLogoFillClip.style.width = `${(progress || 0) * 100}%`;

  openingTitle.textContent = titleText;
  openingTitle.hidden = Boolean(logoUrl || !titleText);
  openingSpinner.hidden = Boolean(logoUrl || titleText);
  openingLoadingIndicator.setActive(showOpening && !openingSpinner.hidden);

  openingMessage.textContent = messageText;
  openingStatus.hidden = !(messageText || showHorizontalProgress);
  openingProgressTrack.hidden = !showHorizontalProgress;
  openingProgressBar.style.width = `${(progress || 0) * 100}%`;

  return showOpening;
};

const renderPlaybackError = () => {
  const messageText = playbackErrorText();
  const showError = Boolean(messageText);
  const titleText = String(state.playbackErrorTitle || "Playback error").trim();
  const actionText = String(state.playbackErrorActionLabel || "Go back").trim();

  root.classList.toggle("error-active", showError);
  playbackError.classList.toggle("visible", showError);
  playbackError.setAttribute("aria-hidden", showError ? "false" : "true");
  playbackError.setAttribute("aria-label", titleText || "Playback error");
  playbackErrorTitle.textContent = titleText || "Playback error";
  playbackErrorMessage.textContent = messageText;
  playbackErrorActionLabel.textContent = actionText || "Go back";
  playbackErrorAction.setAttribute("aria-label", actionText || "Go back");

  return showError;
};

const resetSkipPromptAutoHide = () => {
  window.clearTimeout(skipPromptAutoHideTimer);
  skipPromptAutoHideTimer = 0;
  skipPromptAutoHideActive = false;
  skipPromptAutoHidden = false;
  skipPromptProgress.style.transition = "none";
  skipPromptProgress.style.width = "0%";
};

const startSkipPromptAutoHide = () => {
  if (skipPromptAutoHideActive || skipPromptAutoHidden) return;
  skipPromptAutoHideActive = true;
  skipPromptProgress.style.transition = "none";
  skipPromptProgress.style.width = "0%";
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      skipPromptProgress.style.transition = `width ${prefersReducedMotion ? 1 : 10000}ms linear`;
      skipPromptProgress.style.width = "100%";
    });
  });
  skipPromptAutoHideTimer = window.setTimeout(() => {
    skipPromptAutoHideActive = false;
    skipPromptAutoHidden = true;
    renderNativePlaybackPrompts();
  }, prefersReducedMotion ? 1 : 10000);
};

const syncSkipPromptPlacement = showSkip => {
  const currentLift = Math.max(0, Number.parseFloat(
    skipPrompt.style.getPropertyValue("--skip-prompt-lift"),
  ) || 0);
  let targetLift = 0;
  if (showSkip && !state.isInPip && state.controlsVisible && (title.textContent || episode.textContent)) {
    const rootTop = root.getBoundingClientRect().top;
    const metadataTop = playbackMetadata.getBoundingClientRect().top - rootTop;
    const promptBottom = skipPrompt.offsetTop + skipPrompt.offsetHeight + currentLift;
    const requiredLift = Math.max(0, Math.ceil(promptBottom - metadataTop + 14));
    const availableLift = Math.max(0, skipPrompt.offsetTop + currentLift - 12);
    targetLift = Math.min(requiredLift, availableLift);
  }

  window.clearTimeout(skipPromptLiftTimer);
  const animateDown = showSkip && targetLift < currentLift;
  skipPrompt.classList.toggle("lift-down", animateDown);
  skipPrompt.style.setProperty("--skip-prompt-lift", `${targetLift}px`);
  if (animateDown) {
    skipPromptLiftTimer = window.setTimeout(() => {
      skipPromptLiftTimer = 0;
      skipPrompt.classList.remove("lift-down");
    }, 240);
  }
};

const renderNativePlaybackPrompts = () => {
  const nextSkipKey = [
    state.skipPromptStartMs || 0,
    state.skipPromptEndMs || 0,
    state.skipPromptLabel || "",
  ].join(":");
  if (
    nextSkipKey !== skipPromptKey ||
    !state.skipPromptVisible ||
    (skipPromptWasDismissed && !state.skipPromptDismissed)
  ) {
    skipPromptKey = nextSkipKey;
    resetSkipPromptAutoHide();
  }
  skipPromptWasDismissed = Boolean(state.skipPromptDismissed);

  const shouldShowSkip = Boolean(state.skipPromptVisible && (!state.skipPromptDismissed || state.controlsVisible));
  const showSkip = Boolean(shouldShowSkip && (!skipPromptAutoHidden || state.controlsVisible));
  const showSkipProgress = Boolean(showSkip && !state.controlsVisible && !skipPromptAutoHidden && !state.skipPromptDismissed);
  skipPromptLabel.textContent = state.skipPromptLabel || "Skip";
  skipPrompt.setAttribute("aria-label", state.skipPromptLabel || "Skip");
  skipPrompt.setAttribute("aria-hidden", showSkip ? "false" : "true");
  skipPrompt.classList.toggle("visible", showSkip);
  skipPrompt.classList.toggle("show-progress", showSkipProgress);
  syncSkipPromptPlacement(showSkip);
  if (showSkipProgress) {
    startSkipPromptAutoHide();
  } else if (!showSkip || state.controlsVisible || state.skipPromptDismissed) {
    window.clearTimeout(skipPromptAutoHideTimer);
    skipPromptAutoHideTimer = 0;
    skipPromptAutoHideActive = false;
  }

  const showNextEpisode = Boolean(state.nextEpisodeVisible);
  const nextThumbUrl = setImageSource(nextEpisodeThumb, state.nextEpisodeThumbnail);
  const blurNextThumb = Boolean(nextThumbUrl) && Boolean(state.nextEpisodeThumbnailBlurred);
  nextEpisodeHeader.textContent = state.nextEpisodeHeaderLabel || "Next episode";
  nextEpisodeTitle.textContent = state.nextEpisodeTitle || "";
  nextEpisodeStatus.textContent = state.nextEpisodeStatus || "";
  nextEpisodeStatus.hidden = !state.nextEpisodeStatus;
  nextEpisodeAction.textContent = state.nextEpisodeActionLabel || "Play";
  nextEpisodeExitLabel.textContent = state.nextEpisodeExitLabel || "";
  nextEpisodeExit.hidden = !state.nextEpisodeExitLabel;
  nextEpisodeCard.setAttribute("aria-hidden", showNextEpisode ? "false" : "true");
  nextEpisodeCard.classList.toggle("visible", showNextEpisode);
  nextEpisodeCard.classList.toggle("playable", Boolean(state.nextEpisodePlayable));
  nextEpisodeCard.classList.toggle("has-thumb", Boolean(nextThumbUrl));
  nextEpisodeCard.classList.toggle("blur-thumb", blurNextThumb);
  nextEpisodeCard.classList.toggle("hide-thumb", Boolean(state.nextEpisodeThumbnailHidden));
  nextEpisodeCard.classList.toggle("hide-title", Boolean(state.nextEpisodeTitleHidden));
};

const isOpeningOverlayActive = () =>
  Boolean((!hasReceivedPlayerControls || state.showOpeningOverlay) && state.isLoading);

const isChromeInteractionTarget = target =>
  Boolean(target && target.closest && target.closest(chromeInteractionSelector));

const isInteractingWithChrome = () =>
  Boolean(isChromePointerInside || isChromePointerDown || isChromeFocusInside);

const canAutoHideChrome = showOpening => Boolean(
  state.controlsVisible &&
  !state.isLoading &&
  !activeModal &&
  !isScrubbing &&
  !isInteractingWithChrome() &&
  !playbackErrorText() &&
  !showOpening,
);

const currentChromeAutoHideKey = showOpening => {
  if (!canAutoHideChrome(showOpening)) return "";
  return [
    chromeAutoHideActivity,
    state.controlsVisible ? "visible" : "hidden",
    state.isPlaying ? "playing" : "paused",
    state.isLoading ? "loading" : "ready",
    activeModal || "none",
    isScrubbing ? "scrubbing" : "idle",
    isInteractingWithChrome() ? "interacting" : "idle-controls",
    showOpening ? "opening" : "ready",
  ].join(":");
};

const clearChromeAutoHideTimer = () => {
  window.clearTimeout(chromeAutoHideTimer);
  chromeAutoHideTimer = 0;
  chromeAutoHideKey = "";
};

const revealChrome = () => {
  if (state.controlsVisible || playbackErrorText() || activeModal || isPipLocked) return;
  state = { ...state, controlsVisible: true };
  renderChrome();
  send("cursorActivity", 0);
};

const hideChromeFromAutoTimer = () => {
  if (!canAutoHideChrome(isOpeningOverlayActive())) return;
  state = { ...state, controlsVisible: false };
  if (isChromeInteractionTarget(document.activeElement)) focusShortcutRoot();
  renderChrome();
  send("hideChrome", 0);
};

const syncChromeAutoHideTimer = showOpening => {
  const key = currentChromeAutoHideKey(showOpening);
  if (!key) {
    clearChromeAutoHideTimer();
    return;
  }
  if (chromeAutoHideKey === key) return;

  window.clearTimeout(chromeAutoHideTimer);
  chromeAutoHideKey = key;
  chromeAutoHideTimer = window.setTimeout(() => {
    chromeAutoHideTimer = 0;
    if (currentChromeAutoHideKey(isOpeningOverlayActive()) !== key) return;
    chromeAutoHideKey = "";
    hideChromeFromAutoTimer();
  }, chromeAutoHideDelayMs);
};

const noteChromeActivity = (force = false) => {
  if (!state.controlsVisible) return;
  const now = window.performance ? window.performance.now() : Date.now();
  if (!force && now - chromeInteractionLastNotedAt < chromeActivityThrottleMs) {
    syncChromeAutoHideTimer(isOpeningOverlayActive());
    return;
  }
  chromeInteractionLastNotedAt = now;
  chromeAutoHideActivity += 1;
  syncChromeAutoHideTimer(isOpeningOverlayActive());
  send("keepChromeVisible", 0);
};

const updateChromePointerInside = inside => {
  if (isChromePointerInside === inside) return;
  isChromePointerInside = inside;
  noteChromeActivity(true);
};

const finishChromePointerInteraction = event => {
  isChromePointerDown = false;
  if (event && event.type !== "pointercancel" && event.pointerType !== "touch") {
    isChromePointerInside = isChromeInteractionTarget(event.target);
  } else {
    isChromePointerInside = false;
  }
  clearPressedButton();
  noteChromeActivity(true);
};

const subtitleFontFamily = id => {
  switch (id) {
    case "default":
    case "sans":
      return "sans-serif";
    case "serif":
      return "serif";
    case "mono":
      return "monospace";
    default:
      return "sans-serif";
  }
};

const renderSubtitleOverlay = () => {
  if (!subtitleOverlay || !subtitleOverlayText) return;
  const text = String(state.subtitleOverlayText || "")
    .replace(/\r/g, "")
    .replace(/\\[Nn]/g, "\n");
  const style = state.subtitleStyle || {};
  if (!state.subtitleOverlayEnabled || text.trim() === "") {
    subtitleOverlay.classList.remove("visible");
    subtitleOverlayText.textContent = "";
    return;
  }
  const textColor = parseArgb(style.textColor);
  const outlineColor = parseArgb(style.outlineColor);
  const background = parseArgb(style.backgroundColor);
  const viewportHeight = Math.max(320, window.innerHeight || 720);
  const scale = Math.max(.6, Math.min(3, viewportHeight / 360));
  const styleScale = Math.max(.6, Math.min(1.6, scale));
  const fontSizePx = Math.max(10, (Number(style.fontSizeSp) || 18) * scale);
  const outlineWidth = style.outlineEnabled
    ? Math.max(1, (Number(style.outlineWidth) || 2) * styleScale)
    : 0;
  const textAlpha = textColor.alpha / 255;
  const shadowEnabled = Boolean(style.shadowEnabled);
  const shadowSize = Math.max(1, Number(style.shadowSize) || 2) * styleScale;
  const shadowAlpha = Math.max(0, Math.min(100, Number(style.shadowOpacity) || 0)) / 100 * textAlpha;
  const shadows = [];
  if (outlineWidth > 0) {
    const color = `rgba(${outlineColor.red}, ${outlineColor.green}, ${outlineColor.blue}, ${(outlineColor.alpha / 255 * textAlpha).toFixed(3)})`;
    [
      [-outlineWidth, 0], [outlineWidth, 0], [0, -outlineWidth], [0, outlineWidth],
      [-outlineWidth, -outlineWidth], [outlineWidth, -outlineWidth],
      [-outlineWidth, outlineWidth], [outlineWidth, outlineWidth],
    ].forEach(([dx, dy]) => shadows.push(`${dx}px ${dy}px 0 ${color}`));
  }
  if (shadowEnabled && shadowAlpha > 0) {
    shadows.push(`${shadowSize}px ${shadowSize}px ${shadowSize * 1.6}px rgba(0, 0, 0, ${shadowAlpha.toFixed(3)})`);
  }
  const bottomOffset = Math.max(0, Math.min(200, Number(style.bottomOffset) || 0));
  subtitleOverlayText.textContent = text;
  subtitleOverlayText.style.color = textColor.css;
  subtitleOverlayText.style.fontSize = `${fontSizePx}px`;
  subtitleOverlayText.style.fontFamily = subtitleFontFamily(style.fontId);
  subtitleOverlayText.style.fontWeight = style.bold ? "700" : "400";
  subtitleOverlayText.style.textShadow = shadows.length > 0 ? shadows.join(", ") : "none";
  subtitleOverlayText.style.backgroundColor = background.css;
  subtitleOverlayText.style.borderRadius = `${Math.max(0, Math.min(24, Number(style.backgroundRadius) || 0)) * styleScale}px`;
  subtitleOverlay.style.bottom = `${(0.0533 + bottomOffset / 1000) * 100}%`;
  subtitleOverlay.classList.add("visible");
};

const renderChrome = () => {
  applyForkLabels();
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  const positionMs = isScrubbing ? scrubPositionMs : Math.max(0, Number(state.positionMs) || 0);
  const bufferedPositionMs = Math.max(0, Number(state.bufferedPositionMs) || 0);
  const isPlaying = Boolean(state.isPlaying);
  const showError = renderPlaybackError();
  const timeLabelAria = timeLabelShowRemaining
    ? (state.showElapsedTimeLabel || "Show elapsed time")
    : (state.showRemainingTimeLabel || "Show remaining time");
  root.classList.toggle("pip-mode", Boolean(state.isInPip));
  if (!state.isInPip && isPipLocked) setPipLocked(false);
  root.classList.toggle("chrome-hidden", Boolean(showError || !state.controlsVisible));
  root.classList.toggle("modal-open", Boolean(activeModal));
  root.classList.toggle("info-open", activeModal === "streamInfo");
  root.classList.toggle("source-visible", Boolean(!showError && !isPlaying && !state.isLoading && (state.streamTitle || state.providerName)));
  root.classList.toggle("cursor-hidden", !showError && !state.controlsVisible && !activeModal);
  const showOpening = renderOpeningOverlay(showError);
  if (state.pauseOverlayEnabled || showError) renderPauseMetadataOverlay(showOpening || showError);
  syncParentalGuide(showOpening || showError);

  setTextContent(title, state.title || "");
  setText(episode, state.episodeText);
  setText(streamTitle, state.streamTitle);
  setText(providerName, state.providerName);
  renderPlayerBadges();
  setTextContent(resizeLabel, state.resizeModeLabel || "Fit");
  setTextContent(speedLabel, state.playbackSpeedLabel || "1x");
  setTextContent(subtitlesLabel, state.subtitlesLabel || "Subs");
  setTextContent(audioLabel, state.audioLabel || "Audio");
  setTextContent(sourcesLabel, state.sourcesLabel || "Sources");
  setTextContent(episodesLabel, state.episodesLabel || "Episodes");
  setAttr(timeLabel, "aria-label", timeLabelAria);
  setAttr(timeLabel, "title", timeLabelAria);
  setActionButtonLabel("resize", state.resizeModeLabel || "Fit");
  setActionButtonLabel("speed", state.playbackSpeedLabel || "1x");
  setActionButtonLabel("subtitles", state.subtitlesLabel || "Subs");
  setActionButtonLabel("audio", state.audioLabel || "Audio");
  setActionButtonLabel("sources", state.sourcesLabel || "Sources");
  setActionButtonLabel("episodes", state.episodesLabel || "Episodes");
  if (pipButton) {
    const pipLabel = String(state.pipLabel || "").trim();
    setAttr(pipButton, "aria-label", pipLabel);
    setAttr(pipButton, "title", pipLabel);
    pipButton.hidden = !pipLabel;
  }
  syncPipLockLabels();
  const showBuffering = Boolean(!showError && state.isLoading && !activeModal && !showOpening);
  bufferingStatus.classList.toggle("visible", showBuffering);
  setAttr(bufferingStatus, "aria-hidden", showBuffering ? "false" : "true");
  bufferingLoadingIndicator.setActive(showBuffering);

  setVisible(externalPlayerButton, Boolean(state.showExternalPlayer));
  setAttr(externalPlayerButton, "aria-label", state.externalPlayerLabel);
  setAttr(externalPlayerButton, "title", state.externalPlayerLabel);
  setVisible(submitIntroButton, Boolean(state.showSubmitIntro));
  setVisible(videoSettingsButton, Boolean(state.showVideoSettings));
  const animeOn = Boolean(state.animeUpscalerEnabled);
  const animeHint = (state.animeUpscalerLabel || "Anime4K") + " - clic para cambiar de modo, clic derecho para volver";
  animeUpscalerButton.style.opacity = animeOn ? "1" : "0.55";
  animeUpscalerButton.style.background = animeOn ? "var(--theme-selected-surface)" : "";
  animeUpscalerButton.setAttribute("aria-label", animeHint);
  animeUpscalerButton.title = animeHint;
  animeUpscalerBadge.hidden = !animeOn;
  animeUpscalerBadge.textContent = animeOn ? (state.animeUpscalerModeLabel || "") : "";
  if (state.animeUpscalerLabel) {
    if (lastAnimeUpscalerLabel !== null && state.animeUpscalerLabel !== lastAnimeUpscalerLabel) {
      showPlayerToast(state.animeUpscalerLabel, { durationMs: 1800 });
    }
    lastAnimeUpscalerLabel = state.animeUpscalerLabel;
  }
  setVisible(sourcesButton, Boolean(state.showSources));
  setVisible(episodesButton, Boolean(state.showEpisodes));
  const hasChapters = Array.isArray(state.chapters) && state.chapters.length > 0;
  setVisible(chaptersButton, hasChapters);
  setTextContent(chaptersLabel, state.chaptersLabel || "Chapters");
  setActionButtonLabel("chapters", state.chaptersLabel || "Chapters");
  setTextContent(streamInfoLabel, state.streamInfoLabel || "Stream info");
  setActionButtonLabel("streamInfo", state.streamInfoLabel || "Stream info");
  renderChapterMarks();
  if (!hasChapters && activeModal === "chapters") closePlayerModal(false);
  syncActionFocusState();

  const playPauseLabel = isPlaying ? state.pauseLabel : state.playLabel;
  if (toggle) {
    setAttr(toggle, "aria-label", playPauseLabel || (isPlaying ? "Pause" : "Play"));
  }
  if (toggleIcon) {
    setAttr(toggleIcon, "href", isPlaying ? "#icon-pause" : "#icon-play");
  }
  if (toggleLabel) {
    setTextContent(toggleLabel, playPauseLabel || (isPlaying ? "Pause" : "Play"));
  }
  if (nextEpisodeButton) {
    nextEpisodeButton.hidden = !state.nextEpisodePlayable;
    const nextLabel = state.nextEpisodeHeaderLabel || "Next episode";
    setAttr(nextEpisodeButton, "aria-label", nextLabel);
    setAttr(nextEpisodeButton, "title", nextLabel);
    if (nextEpisodeButtonLabel) nextEpisodeButtonLabel.textContent = nextLabel;
  }
  syncFullscreenButtons();
  setAttr(backButton, "aria-label", state.closeLabel || "Close player");
  setAttr(submitIntroButton, "aria-label", state.submitIntroLabel || "Submit Intro");
  setAttr(videoSettingsButton, "aria-label", state.videoSettingsLabel || "Video settings");
  setProgress(positionMs, durationMs, bufferedPositionMs);
  if (showError) {
    skipPrompt.classList.remove("visible", "show-progress");
    setAttr(skipPrompt, "aria-hidden", "true");
    nextEpisodeCard.classList.remove("visible");
    setAttr(nextEpisodeCard, "aria-hidden", "true");
  } else {
    renderNativePlaybackPrompts();
  }
  renderPartyChrome();
  syncChromeAutoHideTimer(showOpening);
};

const render = (modalOpened = false) => {
  applyTheme();
  renderChrome();
  renderSubtitleOverlay();
  renderActiveModal(modalOpened);
};

const focusShortcutRoot = () => {
  if (document.activeElement !== root) {
    root.focus({ preventScroll: true });
  }
};

const isTextEntryTarget = target => {
  const element = target && target.closest && target.closest("input, textarea, select, [contenteditable='true']");
  return Boolean(element && element.type !== "range");
};

const requestPlaybackState = (eventType, revealControls) => {
  const currentIsPlaying = pendingIsPlaying === null
    ? Boolean(state.isPlaying)
    : pendingIsPlaying;
  const nextIsPlaying = !currentIsPlaying;
  pendingIsPlaying = nextIsPlaying;
  state = {
    ...state,
    isPlaying: nextIsPlaying,
    controlsVisible: revealControls ? true : state.controlsVisible,
  };
  renderChrome();
  send(eventType, nextIsPlaying ? 1 : 0);

  window.clearTimeout(pendingPlaybackTimer);
  pendingPlaybackTimer = window.setTimeout(() => {
    pendingPlaybackTimer = 0;
    pendingIsPlaying = null;
    state = { ...state, isPlaying: lastNativeIsPlaying };
    renderChrome();
  }, 1500);
};

const isInteractiveControlTarget = target => Boolean(
  target && target.closest && target.closest("button, input, textarea, select, a, [contenteditable='true']"),
);
const shortcutCommandForEvent = event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return "";
  const isShift = Boolean(event.shiftKey);
  switch (event.code) {
    case "KeyK":
      return "keyboardToggle";
    case "ArrowLeft":
    case "KeyJ":
      return isShift ? "keyboardFineSeekBack" : "keyboardSeekBack";
    case "ArrowRight":
    case "KeyL":
      return isShift ? "keyboardFineSeekForward" : "keyboardSeekForward";
    case "ArrowUp":
      return "keyboardVolumeUp";
    case "ArrowDown":
      return "keyboardVolumeDown";
    default:
      return "";
  }
};

const visibleActionButtons = () =>
  Array.from(document.querySelectorAll(".action-pill .action"))
    .filter(button => !button.hidden && !button.disabled && window.getComputedStyle(button).display !== "none");

const setFocusedActionButton = (button, { focus = true } = {}) => {
  if (!button || button.hidden || button.disabled) return false;
  visibleActionButtons().forEach(control => {
    if (control !== button) control.classList.remove("focused");
  });
  focusedActionCommand = button.dataset.command || "";
  button.classList.add("focused");
  if (focus) {
    button.focus({ preventScroll: true });
  }
  return true;
};

const ensureActionFocus = ({ focus = true } = {}) => {
  const controls = visibleActionButtons();
  if (!controls.length) {
    focusedActionCommand = "";
    return false;
  }
  const current = controls.find(button => button.classList.contains("focused"));
  const preferred = current ||
    controls.find(button => button.dataset.command === focusedActionCommand) ||
    controls[0];
  return setFocusedActionButton(preferred, { focus });
};

const syncActionFocusState = () => {
  const controls = visibleActionButtons();
  const visibleSet = new Set(controls);
  document.querySelectorAll(".action-pill .action.focused").forEach(button => {
    if (!visibleSet.has(button)) button.classList.remove("focused");
  });
  if (controls.some(button => button.classList.contains("focused"))) return;
  if (!focusedActionCommand) return;
  const preferred = controls.find(button => button.dataset.command === focusedActionCommand);
  if (preferred) {
    setFocusedActionButton(preferred, { focus: false });
  }
};

const moveActionFocus = delta => {
  const controls = visibleActionButtons();
  if (!controls.length) return false;
  const current = controls.find(button => button.classList.contains("focused"));
  const currentIndex = Math.max(0, current ? controls.indexOf(current) : 0);
  const nextIndex = Math.max(0, Math.min(controls.length - 1, currentIndex + delta));
  return setFocusedActionButton(controls[nextIndex], { focus: true });
};

const performActionCommand = command => {
  if (!command) return false;
  const button = visibleActionButtons().find(control => control.dataset.command === command);
  if (!button) return false;
  setFocusedActionButton(button, { focus: true });
  button.click();
  return true;
};

const actionShortcutCommandForEvent = event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return "";
  switch (event.code) {
    case "KeyS":
      return "subtitles";
    case "KeyT":
      return "audio";
    case "KeyC":
      return "sources";
    case "KeyE":
      return "episodes";
    default:
      return "";
  }
};

const keepChromeVisibleFromKeyboard = () => {
  noteChromeActivity(true);
};

let fineSeekTimer = 0;
let fineSeekAccumulatedMs = 0;
let fineSeekDirection = null;
let partySeekTimer = 0;
const partySeekSettleMs = 300;

const finishPartySeek = () => {
  partySeekTimer = 0;
  isScrubbing = false;
  state.positionMs = scrubPositionMs;
  send("scrubFinish", scrubPositionMs);
  render();
};

const fineSeek = (isForward, stepMsOverride) => {
  const direction = isForward ? "forward" : "backward";
  const step = Math.max(500, Number(stepMsOverride) || 1000);
  const stepMs = isForward ? step : -step;

  if (fineSeekDirection === direction) {
    fineSeekAccumulatedMs += stepMs;
  } else {
    fineSeekDirection = direction;
    fineSeekAccumulatedMs = stepMs;
  }

  const partySeek = Boolean(partySeekTimer || currentParty().synced);
  const currentPosMs = Math.max(0, Number(partySeekTimer ? scrubPositionMs : state.positionMs) || 0);
  const durationMs = Math.max(0, Number(state.durationMs) || 0);
  const bufferedPositionMs = Math.max(0, Number(state.bufferedPositionMs) || 0);
  const targetPosMs = Math.max(0, durationMs > 0 ? Math.min(durationMs, currentPosMs + stepMs) : currentPosMs + stepMs);

  state.positionMs = targetPosMs;
  setProgress(targetPosMs, durationMs, bufferedPositionMs);

  const deltaSec = Math.round(fineSeekAccumulatedMs / 1000);
  const sign = deltaSec > 0 ? "+" : "";
  showPlayerToast(`${sign}${deltaSec}s`);

  if (partySeek) {
    isScrubbing = true;
    scrubPositionMs = targetPosMs;
    send("scrubChange", targetPosMs);
    window.clearTimeout(partySeekTimer);
    partySeekTimer = window.setTimeout(finishPartySeek, partySeekSettleMs);
  } else {
    send("scrubFinish", targetPosMs);
  }

  if (fineSeekTimer) {
    window.clearTimeout(fineSeekTimer);
  }
  fineSeekTimer = window.setTimeout(() => {
    fineSeekAccumulatedMs = 0;
    fineSeekDirection = null;
  }, 800);
};

const sendKeyboardVolume = delta => {
  const currentLevel = typeof state.volumeLevel === "number" && Number.isFinite(state.volumeLevel)
    ? state.volumeLevel
    : 1;
  if (delta > 0 && currentLevel >= standardMaxVolumeLevel) {
    showPlayerToast(volumeToastLabel(delta));
    return;
  }
  const adjustedLevel = currentLevel + (delta * volumeStepLevel);
  const nextLevel = delta > 0
    ? Math.min(standardMaxVolumeLevel, clampVolumeLevel(adjustedLevel))
    : clampVolumeLevel(adjustedLevel);
  state.volumeLevel = nextLevel;
  if (nextLevel > 0) {
    preMuteVolumeLevel = nextLevel;
  }
  syncVolumeControl();
  showPlayerToast(volumeToastLabel(delta));
  send("volumeChange", nextLevel);
};

const setChromeVisibleFromKeyboard = (visible, { focusAction = false } = {}) => {
  if (playbackErrorText()) return false;
  const nextVisible = Boolean(visible);
  if (state.controlsVisible !== nextVisible) {
    state = { ...state, controlsVisible: nextVisible };
    renderChrome();
    send(nextVisible ? "toggleChrome" : "hideChrome", 0);
  }
  if (nextVisible) {
    keepChromeVisibleFromKeyboard();
    if (focusAction) {
      ensureActionFocus({ focus: true });
    }
  } else {
    clearChromeAutoHideTimer();
    focusShortcutRoot();
  }
  return true;
};

const toggleChrome = () => {
  if (playbackErrorText()) return;
  const nextControlsVisible = !state.controlsVisible;
  if (nextControlsVisible) {
    chromeAutoHideActivity += 1;
  } else {
    clearChromeAutoHideTimer();
  }
  state = { ...state, controlsVisible: nextControlsVisible };
  renderChrome();
  send("toggleChrome", 0);
};

const clearPressedButton = () => {
  if (!pressedButton) return;
  pressedButton.classList.remove("is-pressed");
  pressedButton = null;
};

// A click outside the carousel panel keeps it open but hands the keyboard back to the player
// (arrows seek, Space plays/pauses). A click inside the panel takes the keys again.
document.addEventListener("pointerdown", event => {
  if (activeModal !== "syncCarousel" || event.button !== 0) return;
  const inside = event.target instanceof Element && event.target.closest(".sync-carousel-panel");
  setCarouselKeys(Boolean(inside));
}, true);

document.addEventListener("pointerdown", event => {
  if (event.button === 3) {
    showCommandToast("seekBack");
    send("seekBack", 0);
    return;
  } else if (event.button === 4) {
    showCommandToast("seekForward");
    send("seekForward", 0);
    return;
  }
  isChromeFocusInside = false;
  const interactingWithChrome = isChromeInteractionTarget(event.target);
  if (interactingWithChrome) {
    isChromePointerDown = true;
    isChromePointerInside = true;
    noteChromeActivity(true);
  }
  if (!isTextEntryTarget(event.target) && !isInteractiveControlTarget(event.target)) {
    focusShortcutRoot();
    if (!interactingWithChrome) {
      noteChromeActivity(true);
    }
  }
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  clearPressedButton();
  pressedButton = button;
  button.classList.add("is-pressed");
}, true);

document.addEventListener("pointermove", event => {
  revealChrome();
  updateChromePointerInside(isChromeInteractionTarget(event.target));
  noteChromeActivity();
}, true);

document.addEventListener("pointerup", finishChromePointerInteraction, true);
document.addEventListener("pointercancel", finishChromePointerInteraction, true);
document.addEventListener("dragend", clearPressedButton, true);
document.addEventListener("pointerleave", event => {
  if (!event.relatedTarget) updateChromePointerInside(false);
}, true);
document.addEventListener("focusin", event => {
  isChromeFocusInside = !isChromePointerDown &&
    isChromeInteractionTarget(event.target) && event.target.matches(":focus-visible");
  const actionButton = event.target.closest && event.target.closest(".action-pill .action");
  if (actionButton) {
    setFocusedActionButton(actionButton, { focus: false });
  }
  if (isChromeFocusInside) {
    revealChrome();
    noteChromeActivity(true);
  }
}, true);
document.addEventListener("focusout", () => {
  isChromeFocusInside = false;
  noteChromeActivity(true);
}, true);
window.addEventListener("blur", () => {
  isChromePointerInside = false;
  isChromePointerDown = false;
  isChromeFocusInside = false;
  clearPressedButton();
  syncChromeAutoHideTimer(isOpeningOverlayActive());
  clearSpeedBoostTimers();
  spacePressed = false;
  clearNextEpisodeCardDrag();
  releaseFilterRowPointerCaptures();
  if (isHoldSpeedActive || isSpaceBoosting || isSpeedBoosting) {
    suppressNextRootClick = true;
    stopSpeedBoost();
  }
});

playbackErrorClearCache.addEventListener("click", event => {
  event.stopPropagation();
  send("playbackClearCache", 0);
});

document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    if (button.closest(".action-pill")) {
      setFocusedActionButton(button, { focus: false });
    }
    noteChromeActivity(true);
    const command = button.dataset.command;
    if (command === "toggle") {
      if (event.detail !== 0 && suppressNextPointerToggleClick) {
        suppressNextPointerToggleClick = false;
        return;
      }
      requestPlaybackState("setPlaybackState", true);
      return;
    }
    if (command === "audio") {
      openPlayerModal("audio");
      return;
    }
    if (command === "subtitles") {
      openPlayerModal("subtitles");
      return;
    }
    if (command === "speed") {
      openPlayerModal("speed");
      return;
    }
    if (command === "sources") {
      sourceFilterId = "";
      openPlayerModal("sources");
      send("sources", 0);
      return;
    }
    if (command === "episodes") {
      episodeStreamFilterId = "";
      openPlayerModal("episodes");
      send("episodes", 0);
      return;
    }
    if (command === "chapters") {
      openPlayerModal("chapters");
      return;
    }
    if (command === "streamInfo") {
      streamInfoSignature = "";
      send("streamInfo", 0);
      openPlayerModal("streamInfo");
      return;
    }
    if (command === "submitIntro") {
      openPlayerModal("submitIntro");
      return;
    }
    if (command === "toggleFullscreen") {
      togglePlayerFullscreen();
      return;
    }
    showCommandToast(command);
    send(command, 0);
  });
});

toggle.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressNextPointerToggleClick = true;
  requestPlaybackState("setPlaybackState", true);
});

openingOverlay.addEventListener("click", event => {
  event.stopPropagation();
  if (!event.target.closest("button,input")) {
    toggleChrome();
  }
});

modalElements.forEach(modal => {
  modal.addEventListener("click", event => {
    event.stopPropagation();
    if (modal.classList.contains("player-rail-modal")) {
      if (event.target === modal) closePlayerModal(true);
      return;
    }
    if (event.target === modal) closePlayerModal(true);
  });
});

subtitleLoadFile.addEventListener("click", event => {
  event.stopPropagation();
  if (state.subtitleLoadFileEnabled === false) return;
  send("subtitleLoadLocalFile", 0);
});
if (subtitleDownloadCurrent) {
  subtitleDownloadCurrent.addEventListener("click", event => {
    event.stopPropagation();
    const selected = selectedSubtitleOption(subtitleSelectionOptions());
    if (!selected || !selected.isDownloadable) return;
    send(selected.downloadKind === "embedded" ? "downloadEmbeddedSubtitle" : "downloadAddonSubtitle", selected.index);
  });
}
// Quick-sync stepper: a tap moves one step, holding repeats it after a short delay.
const bindHoldRepeatStep = (button, action, { startMs = 500, repeatMs = 100 } = {}) => {
  if (!button) return;
  let holdTimer = 0;
  let repeatTimer = 0;
  let didRepeat = false;
  const stop = () => {
    window.clearTimeout(holdTimer);
    window.clearInterval(repeatTimer);
    holdTimer = 0;
    repeatTimer = 0;
  };
  const finish = () => {
    stop();
    window.setTimeout(() => {
      didRepeat = false;
    }, 60);
  };
  button.addEventListener("pointerdown", event => {
    if (event.button !== undefined && event.button !== 0) return;
    didRepeat = false;
    stop();
    holdTimer = window.setTimeout(() => {
      didRepeat = true;
      action();
      repeatTimer = window.setInterval(action, repeatMs);
    }, startMs);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(name => button.addEventListener(name, finish));
  window.addEventListener("pointerup", finish);
  button.addEventListener("click", event => {
    event.stopPropagation();
    stop();
    if (didRepeat) {
      didRepeat = false;
      return;
    }
    action();
  });
};
bindHoldRepeatStep(subtitleDelayMinus, () => send("subtitleDelayDelta", -100));
bindHoldRepeatStep(subtitleDelayPlus, () => send("subtitleDelayDelta", 100));
if (subtitleDelayValue) {
  subtitleDelayValue.addEventListener("focus", () => {
    subtitleDelayValue.value = formatDelayInput(state.subtitleDelayMs);
    window.requestAnimationFrame(() => subtitleDelayValue.select());
  });
  subtitleDelayValue.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      subtitleDelayValue.blur();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      subtitleDelayValue.value = formatDelay(state.subtitleDelayMs);
      subtitleDelayValue.blur();
    }
  });
  subtitleDelayValue.addEventListener("blur", () => {
    const parsed = parseSubtitleDelayInput(subtitleDelayValue.value);
    if (parsed === null) {
      subtitleDelayValue.value = formatDelay(state.subtitleDelayMs);
      return;
    }
    const currentDelayMs = Math.round(Number(state.subtitleDelayMs) || 0);
    if (parsed !== currentDelayMs) {
      send("subtitleDelaySet", parsed);
    }
    subtitleDelayValue.value = formatDelay(parsed);
  });
  subtitleDelayValue.addEventListener("click", event => event.stopPropagation());
}
subtitleDelayReset.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleDelayReset", 0);
});
if (subtitleDelayUndo) {
  subtitleDelayUndo.addEventListener("click", event => {
    event.stopPropagation();
    if (state.subtitleDelayCanUndo !== true) return;
    send("subtitleDelayUndo", 0);
  });
}
autoSyncReload.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleAutoSyncReload", 0);
});
autoSyncCapture.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleAutoSyncCapture", 0);
});
customSubtitleStyleToggle.addEventListener("click", event => {
  event.stopPropagation();
  if (state.showCustomSubtitleStyleToggle !== true) return;
  const current = pendingCustomSubtitleStyling ?? (state.customSubtitleStylingEnabled === true);
  pendingCustomSubtitleStyling = !current;
  renderSubtitleStylePanel();
  send("subtitleCustomStyleToggle", 0);
  window.clearTimeout(pendingCustomSubtitleStylingTimer);
  pendingCustomSubtitleStylingTimer = window.setTimeout(() => {
    clearPendingCustomSubtitleStyling();
    if (activeModal === "subtitles" && !subtitleStyleRail.hidden) renderSubtitleStylePanel();
  }, 1500);
});
fontSizeMinus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleFontSizeDelta", -2);
});
fontSizePlus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleFontSizeDelta", 2);
});
outlineToggle.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleOutlineToggle", 0);
});
boldToggle.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleBoldToggle", 0);
});
bottomOffsetMinus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleBottomOffsetDelta", -5);
});
bottomOffsetPlus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleBottomOffsetDelta", 5);
});
textOpacityMinus.addEventListener("click", event => {
  event.stopPropagation();
  const style = state.subtitleStyle || {};
  const next = Math.max(0, Math.round((parseArgb(style.textColor).alpha / 255) * 100) - 5);
  send("subtitleTextOpacity", next);
});
textOpacityPlus.addEventListener("click", event => {
  event.stopPropagation();
  const style = state.subtitleStyle || {};
  const next = Math.min(100, Math.round((parseArgb(style.textColor).alpha / 255) * 100) + 5);
  send("subtitleTextOpacity", next);
});
backgroundOpacityMinus.addEventListener("click", event => {
  event.stopPropagation();
  const style = state.subtitleStyle || {};
  send("subtitleBackgroundOpacity", Math.max(0, Math.round((parseArgb(style.backgroundColor).alpha / 255) * 100) - 5));
});
backgroundOpacityPlus.addEventListener("click", event => {
  event.stopPropagation();
  const style = state.subtitleStyle || {};
  send("subtitleBackgroundOpacity", Math.min(100, Math.round((parseArgb(style.backgroundColor).alpha / 255) * 100) + 5));
});
subtitleFontRow.addEventListener("click", event => {
  event.stopPropagation();
  setFontPickerOpen(true);
});
subtitleFontDone.addEventListener("click", event => {
  event.stopPropagation();
  setFontPickerOpen(false);
});
subtitleFontImport.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleFontImport", 0);
});
subtitleFontModal.addEventListener("click", event => {
  event.stopPropagation();
  if (event.target === subtitleFontModal) setFontPickerOpen(false);
});
shadowToggle.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleShadowToggle", 0);
});
shadowOpacityMinus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleShadowOpacityDelta", -5);
});
shadowOpacityPlus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleShadowOpacityDelta", 5);
});
shadowSizeMinus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleShadowSizeDelta", -1);
});
shadowSizePlus.addEventListener("click", event => {
  event.stopPropagation();
  send("subtitleShadowSizeDelta", 1);
});
subtitleStyleReset.addEventListener("click", event => {
  event.stopPropagation();
  clearPendingCustomSubtitleStyling();
  send("subtitleStyleReset", 0);
});

sourceReloadButton.addEventListener("click", event => {
  event.stopPropagation();
  send("reloadSources", 0);
});
sourceCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});
sourceList.addEventListener("scroll", () => {
  if (activeModal === "sources") {
    requestSourceVirtualRender();
  }
}, { passive: true });
chaptersCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});

episodesCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});
episodeStreamsCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});
episodeBackButton.addEventListener("click", event => {
  event.stopPropagation();
  episodeStreamFilterId = "";
  currentEpisodeStreamItems = [];
  send("backToEpisodes", 0);
});
episodeReloadButton.addEventListener("click", event => {
  event.stopPropagation();
  currentEpisodeStreamItems = [];
  send("reloadEpisodeStreams", 0);
});

const updateSubmitSegment = segment => {
  submitIntroDraft.segmentType = segment;
  submitIntroDraft.status = "";
  renderSubmitIntroModal();
};

[segmentIntroButton, segmentRecapButton, segmentOutroButton].forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    updateSubmitSegment(button.dataset.segment || "intro");
  });
});

const currentTimeText = () => {
  // The submission fields use MM:SS even when the playback clock shows hours.
  const positionMs = isScrubbing ? scrubPositionMs : state.positionMs;
  const total = Number.isFinite(positionMs) ? Math.max(0, Math.floor(positionMs / 1000)) : 0;
  const minutes = Math.floor(total / 60);
  return `${String(minutes).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

captureStartButton.addEventListener("click", event => {
  event.stopPropagation();
  submitIntroDraft.startTime = currentTimeText();
  submitIntroDraft.status = "";
  renderSubmitIntroModal();
});
captureEndButton.addEventListener("click", event => {
  event.stopPropagation();
  submitIntroDraft.endTime = currentTimeText();
  submitIntroDraft.status = "";
  renderSubmitIntroModal();
});

submitIntroStartInput.addEventListener("input", () => {
  submitIntroDraft.startTime = submitIntroStartInput.value;
});

submitIntroEndInput.addEventListener("input", () => {
  submitIntroDraft.endTime = submitIntroEndInput.value;
});

submitIntroCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});
submitIntroCancelButton.addEventListener("click", event => {
  event.stopPropagation();
  closePlayerModal();
});

const parseIntroTime = raw => {
  const value = String(raw || "").trim();
  if (!value) return null;
  const separator = value.includes(":") ? ":" : (value.includes(".") ? "." : "");
  if (separator) {
    const parts = value.split(separator);
    if (parts.length !== 2) return null;
    const minutes = Number(parts[0]);
    const seconds = Number(parts[1]);
    if (!Number.isFinite(minutes) || !Number.isFinite(seconds) || seconds < 0 || seconds >= 60) return null;
    return minutes * 60 + seconds;
  }
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null;
};

submitIntroSubmitButton.addEventListener("click", event => {
  event.stopPropagation();
  submitIntroDraft.startTime = submitIntroStartInput.value;
  submitIntroDraft.endTime = submitIntroEndInput.value;
  const start = parseIntroTime(submitIntroDraft.startTime);
  const end = parseIntroTime(submitIntroDraft.endTime);
  if (start == null || end == null || end <= start) {
    submitIntroDraft.status = "Check the start and end times.";
    renderSubmitIntroModal();
    return;
  }
  const segmentIndex = submitIntroDraft.segmentType === "recap" ? 1 : (submitIntroDraft.segmentType === "outro" ? 2 : 0);
  submitIntroDraft.status = "";
  send("submitIntroSegment", segmentIndex);
  send("submitIntroStart", start);
  send("submitIntroEnd", end);
  send("submitIntroCommit", 0);
});

const cancelP2pConsent = () => {
  send("cancelP2pForPlayerControls", 0);
  closePlayerModal();
};

p2pConsentCloseButton.addEventListener("click", event => {
  event.stopPropagation();
  cancelP2pConsent();
});
p2pConsentCancelButton.addEventListener("click", event => {
  event.stopPropagation();
  cancelP2pConsent();
});
p2pConsentEnableButton.addEventListener("click", event => {
  event.stopPropagation();
  send("enableP2pForPlayerControls", 0);
});

skipPrompt.addEventListener("click", event => {
  event.stopPropagation();
  send("skipInterval", 0);
});

nextEpisodeCardStartRight =
  Number(getComputedStyle(nextEpisodeCard).getPropertyValue("--hp").replace(/[^0-9.-]/g, ''));
nextEpisodeCardStartX = null;
nextEpisodeCardPointerId = null;
nextEpisodeCardDragging = false;

nextEpisodeCard.addEventListener("pointerdown", event => {
  if (event.button == 0) nextEpisodeCardStartX = event.screenX;
});

nextEpisodeCard.addEventListener("pointermove", event => {
  if (nextEpisodeCardStartX) {
    const dx = event.screenX - nextEpisodeCardStartX;
    if (dx > 8) {
      if (!nextEpisodeCardDragging) {
        nextEpisodeCardDragging = true;
        nextEpisodeCard.setPointerCapture(event.pointerId);
        nextEpisodeCardPointerId = event.pointerId;
      }
      if (nextEpisodeCard.hasPointerCapture(event.pointerId)) {
        nextEpisodeCard.style.right = `${Number(nextEpisodeCardStartRight - dx)}px`;
      }
    }
  }
});

const checkNextEpisodeCardClickType = (event) => {
  let dismissed = false;
  if (nextEpisodeCardDragging) {
    const nextEpisodeCardRight =
      Number(getComputedStyle(nextEpisodeCard).right.replace(/[^0-9.]/g, ''));
    if (nextEpisodeCardRight > nextEpisodeCardStartRight) {
      dismissed = true;
      send("dismissNextEpisode", 0);
    }
  } else if (event && event.button == 0 && state.nextEpisodeExitLabel && event.target.closest("#nextEpisodeExit")) {
    send("exitStillWatching", 0);
  } else if (event && event.button == 0 && state.nextEpisodePlayable) {
    send("playNextEpisode", 0);
  }
  clearNextEpisodeCardDrag(event, dismissed);
};

const clearNextEpisodeCardDrag = (event = null, dismissed = false) => {
  if (event || nextEpisodeCardDragging) {
    if (nextEpisodeCard.hasPointerCapture(nextEpisodeCardPointerId)) {
      nextEpisodeCard.releasePointerCapture(nextEpisodeCardPointerId);
    }
    nextEpisodeCardStartRight =
      Number(getComputedStyle(nextEpisodeCard).getPropertyValue("--hp").replace(/[^0-9.-]/g, ''));
    if (dismissed) {
      nextEpisodeCard.classList.toggle("dismissed", true);
      window.setTimeout(resetDismissedNextEpisodeCard, 320);
    } else {
      nextEpisodeCard.style.right = `${nextEpisodeCardStartRight}px`;
    }
    nextEpisodeCardStartX = null;
    nextEpisodeCardPointerId = null;
    nextEpisodeCardDragging = false;
  }
};

const resetDismissedNextEpisodeCard = () => {
  nextEpisodeCard.classList.toggle("dismissed", false);
  nextEpisodeCard.style.right = `${nextEpisodeCardStartRight}px`;
};

nextEpisodeCard.addEventListener("pointerup", checkNextEpisodeCardClickType);
nextEpisodeCard.addEventListener("pointercancel", checkNextEpisodeCardClickType);

seek.addEventListener("input", () => {
  noteChromeActivity();
  isScrubbing = true;
  scrubPositionMs = rangePositionMs();
  setProgress(scrubPositionMs, state.durationMs, state.bufferedPositionMs);
  send("scrubChange", scrubPositionMs);
});

seek.addEventListener("change", () => {
  noteChromeActivity();
  scrubPositionMs = rangePositionMs();
  isScrubbing = false;
  send("scrubFinish", scrubPositionMs);
  state.positionMs = scrubPositionMs;
  render();
});

volumeSlider.addEventListener("input", event => {
  if (event && !event.isTrusted) return;
  noteChromeActivity();
  const percent = Math.max(0, Math.min(maxVolumeLevel * 100, Number(volumeSlider.value) || 0));
  const nextLevel = percent / 100;
  state.volumeLevel = nextLevel;
  if (nextLevel > 0) {
    preMuteVolumeLevel = nextLevel;
  }
  syncVolumeControl();
  showPlayerToast(volumeToastLabel());
  send("volumeChange", nextLevel);
});

let preMuteVolumeLevel = 1.0;
let subtitlesHidden = false;

function showHiddenSubtitles() {
  if (!subtitlesHidden) return;
  subtitlesHidden = false;
  send("subtitleVisibility", 1);
}

volumeButton.addEventListener("click", () => {
  noteChromeActivity();
  if (state.volumeLevel > 0) {
    preMuteVolumeLevel = state.volumeLevel;
    state.volumeLevel = 0;
  } else {
    state.volumeLevel = preMuteVolumeLevel > 0 ? preMuteVolumeLevel : 1.0;
  }
  syncVolumeControl();
  send("volumeChangeTemporary", state.volumeLevel);
});

timeLabel.addEventListener("click", () => {
  noteChromeActivity();
  timeLabelShowRemaining = !timeLabelShowRemaining;
  renderChrome();
});

window.playerUpdate = update => {
  const durationMs = Math.round((Number(update.duration) || 0) * 1000);
  const positionMs = Math.round((Number(update.position) || 0) * 1000);
  const bufferedPositionMs = Math.round((Number(update.bufferedPosition) || 0) * 1000);
  const reportedVolumeLevel = Number(update.volumeLevel);
  const volumeLevel = Number.isFinite(reportedVolumeLevel)
    ? clampVolumeLevel(reportedVolumeLevel)
    : state.volumeLevel;
  const audioTracks = normalizeTracks(update.audioTracks);
  const subtitleTracks = normalizeTracks(update.subtitleTracks);
  const audioTracksChanged = trackListSignature(audioTracks) !== trackListSignature(state.audioTracks);
  const subtitleTracksChanged = trackListSignature(subtitleTracks) !== trackListSignature(state.subtitleTracks);
  const nativeIsPlaying = !Boolean(update.paused);
  lastNativeIsPlaying = nativeIsPlaying;
  if (pendingIsPlaying !== null && nativeIsPlaying === pendingIsPlaying) {
    pendingIsPlaying = null;
    window.clearTimeout(pendingPlaybackTimer);
    pendingPlaybackTimer = 0;
  }
  const nextIsPlaying = pendingIsPlaying === null ? nativeIsPlaying : pendingIsPlaying;
  const nextIsLoading = Boolean(update.loading || update.isLoading);
  const unchanged = state.durationMs === durationMs &&
    Math.floor(state.positionMs / 1000) === Math.floor(positionMs / 1000) &&
    Math.floor(state.bufferedPositionMs / 1000) === Math.floor(bufferedPositionMs / 1000) &&
    state.isPlaying === nextIsPlaying &&
    state.isLoading === nextIsLoading &&
    state.volumeLevel === volumeLevel &&
    !audioTracksChanged &&
    !subtitleTracksChanged;
  state = {
    ...state,
    durationMs,
    positionMs,
    bufferedPositionMs,
    isPlaying: nextIsPlaying,
    isLoading: nextIsLoading,
    volumeLevel,
    audioTracks,
    subtitleTracks,
  };
  if (!appliedRememberedVolume) {
    appliedRememberedVolume = true;
    syncVolumeControl();
  }
  if (typeof volumeLevel === "number" && volumeLevel > 0) {
    preMuteVolumeLevel = volumeLevel;
  }
  if (unchanged) return;
  renderChrome();
  if ((audioTracksChanged && activeModal === "audio") ||
      (nativeIsPlaying && activeModal === "chapters")) {
    renderActiveModal();
  }
};

window.playerControls = nextState => {
  const hadReceivedPlayerControls = hasReceivedPlayerControls;
  const previousSubtitleDelayMs = Number(state.subtitleDelayMs);
  const previousCloseToken = Number(state.closeModalsToken) || 0;
  const previousSubmitIntroSuccessToken = Number(state.submitIntroSuccessToken) || 0;
  const previousNotificationToken = Number(state.notificationToken) || 0;
  const previousResizeLabel = state.resizeModeLabel || "";
  const previousSpeedLabel = state.playbackSpeedLabel || "";
  const previousEpisodeStreamsVisible = Boolean(state.episodeStreamsVisible);
  const previousSelectedSubtitleLanguageKey = state.selectedSubtitleLanguageKey || "__off__";
  const previousSelectedSubtitleOptionId = state.selectedSubtitleOptionId || "";
  const previousParty = state.party;
  const replayingParty = !hasReceivedPlayerControls;
  const currentPlaybackState = pendingIsPlaying === null
    ? state.isPlaying
    : pendingIsPlaying;
  const currentVolumeLevel = hasReceivedPlayerControls ? state.volumeLevel : undefined;
  state = {
    ...state,
    ...nextState,
    isPlaying: currentPlaybackState,
    volumeLevel: currentVolumeLevel ?? nextState.volumeLevel,
  };
  if (typeof state.volumeLevel === "number" && state.volumeLevel > 0) {
    preMuteVolumeLevel = state.volumeLevel;
  }
  hasReceivedPlayerControls = true;
  const closeToken = Number(state.closeModalsToken) || 0;
  const submitIntroSuccessToken = Number(state.submitIntroSuccessToken) || 0;
  if (closeToken !== previousCloseToken) {
    closePlayerModal();
  }
  if (submitIntroSuccessToken !== previousSubmitIntroSuccessToken) {
    submitIntroDraft.segmentType = "intro";
    submitIntroDraft.startTime = "00:00";
    submitIntroDraft.endTime = "00:00";
    submitIntroDraft.status = "";
  }
  const notificationToken = Number(state.notificationToken) || 0;
  if (notificationToken !== previousNotificationToken) {
    showPlayerToast(state.notificationMessage);
  }
  // Quick-sync HUD: any change of the subtitle delay (G/H keys, +/- buttons, line pick, undo,
  // reset or restoring a subtitle's saved delay) shows the resulting offset without opening a panel.
  const nextSubtitleDelayMs = Number(state.subtitleDelayMs);
  if (hadReceivedPlayerControls &&
      Number.isFinite(previousSubtitleDelayMs) &&
      Number.isFinite(nextSubtitleDelayMs) &&
      nextSubtitleDelayMs !== previousSubtitleDelayMs) {
    showPlayerToast(`${state.subtitleDelayLabel || "Subtitle Delay"} ${formatDelay(nextSubtitleDelayMs)}`);
  }
  if (!replayingParty) applyPartyControls(previousParty);
  if (state.showP2pConsent && activeModal !== "p2pConsent") {
    openPlayerModal("p2pConsent");
  } else if (!state.showP2pConsent && activeModal === "p2pConsent") {
    closePlayerModal();
  } else if (state.episodeStreamsVisible && !previousEpisodeStreamsVisible && activeModal !== "episodes") {
    openPlayerModal("episodes");
  }
  if (
    activeModal === "subtitles" &&
    ((state.selectedSubtitleLanguageKey || "__off__") !== previousSelectedSubtitleLanguageKey ||
      (state.selectedSubtitleOptionId || "") !== previousSelectedSubtitleOptionId)
  ) {
    resetSubtitleSelectionState();
  }
  if (state.showCustomSubtitleStyleToggle !== true ||
      (pendingCustomSubtitleStyling !== null && pendingCustomSubtitleStyling === (state.customSubtitleStylingEnabled === true))) {
    clearPendingCustomSubtitleStyling();
  }
  const preventModalAutoScrolling = activeModal === "sources" || activeModal === "episodes";
  render(preventModalAutoScrolling);
  if (pendingSettingToastCommand === "resize" && (state.resizeModeLabel || "") !== previousResizeLabel) {
    pendingSettingToastCommand = "";
    showPlayerToast(settingToastLabel("resize"), { icon: "icon-aspect" });
  } else if (pendingSettingToastCommand === "speed" && (state.playbackSpeedLabel || "") !== previousSpeedLabel) {
    pendingSettingToastCommand = "";
    showPlayerToast(settingToastLabel("speed"), { icon: "icon-speed" });
  }
};


const isControlsSurfaceEvent = event => {
  if (activeModal) return true;
  if (event.target.closest("button, input, textarea, select, a, .action-pill, .volume-control, .modal-layer, .skip-prompt, .next-episode-card")) {
    return true;
  }

  const seekEl = document.getElementById("seek");
  if (seekEl && event.clientY >= seekEl.getBoundingClientRect().top - 6) {
    return true;
  }

  const metaRow = document.querySelector(".meta-row");
  const mediaInfo = [title, episode, metaRow, playerBadges, chapterTitle];

  const infoClick = mediaInfo.some(info => info.checkVisibility() && info.contains(event.target));
  if (infoClick) return true;

  const header = document.querySelector(".header");
  if (header && event.clientY <= header.getBoundingClientRect().bottom + 10) {
    return true;
  }

  return false;
};

let preSpeedBoostRate = null;
let isSpeedBoosting = false;
let speedBoostHoldTimer = null;
let isHoldSpeedActive = false;
let suppressNextRootClick = false;
let suppressClickTimer = null;

const setSuppressNextRootClick = () => {
  suppressNextRootClick = true;
  if (suppressClickTimer) {
    window.clearTimeout(suppressClickTimer);
  }
  suppressClickTimer = window.setTimeout(() => {
    suppressNextRootClick = false;
    suppressClickTimer = null;
  }, 250);
};

const clearSuppressNextRootClick = () => {
  suppressNextRootClick = false;
  if (suppressClickTimer) {
    window.clearTimeout(suppressClickTimer);
    suppressClickTimer = null;
  }
};

window.nuvioNativeViewportChanged = () => {
  root.classList.add("native-resizing");
};

window.nuvioNativeResizeEnded = () => {
  pipPointerDown = false;
  clearSuppressNextRootClick();
  root.classList.remove("native-resizing");
  if (document.body.style.cursor && document.body.style.cursor.includes("resize")) {
    document.body.style.cursor = "";
  }
};

let rootPointerStartX = 0;
let rootPointerStartY = 0;
let pipPointerStartX = 0;
let pipPointerStartY = 0;
let pipPointerDown = false;
let spacePressed = false;
let spaceHoldTimer = null;
let isSpaceBoosting = false;
let pausedBeforeSpeedBoosting = false;

const clearSpeedBoostHoldTimer = () => {
  if (speedBoostHoldTimer) {
    window.clearTimeout(speedBoostHoldTimer);
    speedBoostHoldTimer = null;
  }
}

const clearSpaceHoldTimer = () => {
  if (spaceHoldTimer) {
    window.clearTimeout(spaceHoldTimer);
    spaceHoldTimer = null;
  }
}

const clearSpeedBoostTimers = () => {
  clearSpeedBoostHoldTimer();
  clearSpaceHoldTimer();
}

const preventClickAndStopSpeedBoost = () => {
  if (isHoldSpeedActive) {
    suppressNextRootClick = true;
    isHoldSpeedActive = false;
    stopSpeedBoost();
  }
}

const clearSpaceHoldTimerAndStopSpeedBoost = () => {
  spacePressed = false;
  clearSpaceHoldTimer();
  if (isSpaceBoosting || isSpeedBoosting) {
    isSpaceBoosting = false;
    stopSpeedBoost();
    return true;
  }
  return false;
}

const normalizedSpeedBoost = () => {
  const speedValue = Number(state.holdToSpeedValue);
  return Number.isFinite(speedValue) ? Math.max(1.0, Math.min(4.0, speedValue)) : 2.0;
};

const formatSpeedBoostString = (speedValue) => {
  return Number.isSafeInteger(speedValue) ? speedValue.toPrecision(1) : speedValue;
};

const getCurrentPlaybackSpeed = () => {
  const currentSpeedStr = String(state.playbackSpeedLabel || "1x");
  return parseFloat(currentSpeedStr.replace("x", "")) || 1.0;
};

const canSpeedBoostStart = () => {
  return state.holdToSpeedEnabled && (getCurrentPlaybackSpeed() !== normalizedSpeedBoost());
};

const startSpeedBoost = () => {
  if (isSpeedBoosting) return;
  isSpeedBoosting = true;
  if (preSpeedBoostRate == null) preSpeedBoostRate = getCurrentPlaybackSpeed();
  if (!state.isPlaying) {
    pausedBeforeSpeedBoosting = true;
    requestPlaybackState("setPlaybackStateQuiet", false);
  }
  const speedBoostValue = normalizedSpeedBoost();
  showPlayerToast(`${formatSpeedBoostString(speedBoostValue)}x`, { icon: "icon-speed", persistent: true });
  send("setPlaybackSpeed", speedBoostValue);
};

const stopSpeedBoost = () => {
  clearSpeedBoostTimers();
  if (!isSpeedBoosting) return;
  isSpeedBoosting = false;
  isHoldSpeedActive = false;
  isSpaceBoosting = false;
  const restoreSpeed = preSpeedBoostRate != null ? preSpeedBoostRate : 1.0;
  preSpeedBoostRate = null;
  if (pausedBeforeSpeedBoosting) {
    pausedBeforeSpeedBoosting = false;
    requestPlaybackState("setPlaybackStateQuiet", false);
  }
  send("setPlaybackSpeed", restoreSpeed);
  hidePlayerToast();
};

root.addEventListener("contextmenu", event => {
  event.preventDefault();
});

root.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch" && !state.controlsVisible && !isPipLocked &&
      !activeModal && !playbackErrorText() && !isChromeInteractionTarget(event.target)) {
    revealChrome();
    suppressNextRootClick = true;
    return;
  }
  if (!canSpeedBoostStart() || state.isInPip || playbackErrorText() || isControlsSurfaceEvent(event)) return;
  if (event.button !== 0) return;

  rootPointerStartX = event.clientX;
  rootPointerStartY = event.clientY;
  isHoldSpeedActive = false;
  suppressNextRootClick = false;

  clearSpeedBoostHoldTimer();
  speedBoostHoldTimer = window.setTimeout(() => {
    isHoldSpeedActive = true;
    suppressNextRootClick = true;
    startSpeedBoost();
  }, 220);
});

const PIP_RESIZE_BORDER = 8;

const getPipEdgeHit = (clientX, clientY) => {
  if (!state.isInPip || isPipLocked) return null;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= 0 || h <= 0) return null;
  const left = clientX < PIP_RESIZE_BORDER;
  const right = clientX >= w - PIP_RESIZE_BORDER;
  const top = clientY < PIP_RESIZE_BORDER;
  const bottom = clientY >= h - PIP_RESIZE_BORDER;

  if (top && left) return { hit: 13, cursor: "nwse-resize" };
  if (top && right) return { hit: 14, cursor: "nesw-resize" };
  if (bottom && left) return { hit: 16, cursor: "nesw-resize" };
  if (bottom && right) return { hit: 17, cursor: "nwse-resize" };
  if (left) return { hit: 10, cursor: "ew-resize" };
  if (right) return { hit: 11, cursor: "ew-resize" };
  if (top) return { hit: 12, cursor: "ns-resize" };
  if (bottom) return { hit: 15, cursor: "ns-resize" };
  return null;
};

window.addEventListener("pointermove", event => {
  if (speedBoostHoldTimer && !isHoldSpeedActive) {
    const dx = Math.abs(event.clientX - rootPointerStartX);
    const dy = Math.abs(event.clientY - rootPointerStartY);
    if (dx > 12 || dy > 12) clearSpeedBoostHoldTimer();
  }
  if (state.isInPip && !isPipLocked) {
    if (event.target && event.target.closest && event.target.closest("button, input, select, textarea, [data-command], a, #seek, .volume-control, .pip-lock-badge, .modal")) {
      if (document.body.style.cursor && document.body.style.cursor.includes("resize")) {
        document.body.style.cursor = "";
      }
    } else {
      const edge = getPipEdgeHit(event.clientX, event.clientY);
      if (edge) {
        document.body.style.cursor = edge.cursor;
      } else if (document.body.style.cursor && document.body.style.cursor.includes("resize")) {
        document.body.style.cursor = "";
      }
    }
  }
  if (pipPointerDown && state.isInPip) {
    const dx = Math.abs(event.clientX - pipPointerStartX);
    const dy = Math.abs(event.clientY - pipPointerStartY);
    if (dx > 6 || dy > 6) {
      pipPointerDown = false;
      setSuppressNextRootClick();
      if (event.target && event.target.releasePointerCapture) {
        try { event.target.releasePointerCapture(event.pointerId); } catch (_) {}
      }
      send("dragWindow", 0);
    }
  }
});

window.addEventListener("pointerup", () => {
  pipPointerDown = false;
  clearSpeedBoostHoldTimer();
  preventClickAndStopSpeedBoost();
});

window.addEventListener("pointercancel", () => {
  pipPointerDown = false;
  clearSuppressNextRootClick();
  clearSpeedBoostHoldTimer();
  preventClickAndStopSpeedBoost();
});

window.addEventListener("blur", () => {
  pipPointerDown = false;
  clearSuppressNextRootClick();
  if (document.body.style.cursor && document.body.style.cursor.includes("resize")) {
    document.body.style.cursor = "";
  }
});

root.addEventListener("click", event => {
  if (event.button !== 0) return;
  if (isPipLocked) return;
  if (suppressNextRootClick) {
    clearSuppressNextRootClick();
    window.clearTimeout(tapTimer);
    event.stopPropagation();
    event.preventDefault();
    return;
  }
  if (playbackErrorText() || isControlsSurfaceEvent(event)) return;
  window.clearTimeout(tapTimer);
  tapTimer = window.setTimeout(() => {
    requestPlaybackState("setPlaybackStateQuiet", false);
  }, 220);
});

root.addEventListener("pointerdown", event => {
  if (!state.isInPip || event.button !== 0) return;
  if (activeModal) return;

  if (event.target.closest("button, input, select, textarea, [data-command], a, #seek, .volume-control, .pip-lock-badge, .modal")) return;

  if (!isPipLocked) {
    const edge = getPipEdgeHit(event.clientX, event.clientY);
    if (edge) {
      event.preventDefault();
      event.stopPropagation();
      setSuppressNextRootClick();
      pipPointerDown = false;
      root.classList.add("native-resizing");
      if (event.target && event.target.releasePointerCapture) {
        try { event.target.releasePointerCapture(event.pointerId); } catch (_) {}
      }
      send("resizeWindow", edge.hit);
      return;
    }
  }

  pipPointerStartX = event.clientX;
  pipPointerStartY = event.clientY;
  pipPointerDown = true;
});

if (pipLockButton) {
  pipLockButton.addEventListener("click", () => {
    setPipLocked(!isPipLocked);
  });
}

if (pipLockBadge) {
  pipLockBadge.addEventListener("click", event => {
    event.stopPropagation();
    setPipLocked(false);
  });
}


root.addEventListener("dblclick", event => {
  if (event.button !== 0) return;
  if (isPipLocked) return;
  if (playbackErrorText() || isControlsSurfaceEvent(event)) return;
  event.preventDefault();
  window.clearTimeout(tapTimer);
  if (state.isInPip) {
    send("pictureInPicture", 0);
    return;
  }
  togglePlayerFullscreen();
});

root.addEventListener("wheel", event => {
  if (playbackErrorText() || activeModal || isPipLocked || event.ctrlKey || event.metaKey) return;
  const isProgressTarget = Boolean(event.target.closest("#seek, .time-row, .time-pill, .scrub"));
  if (!isProgressTarget && !event.shiftKey && Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const delta = event.deltaY !== 0 ? Math.sign(event.deltaY) * -1 : Math.sign(event.deltaX);
  if (delta === 0) return;
  event.preventDefault();
  noteChromeActivity();
  if (isProgressTarget || event.shiftKey) {
    fineSeek(delta > 0, 5000);
    return;
  }
  sendKeyboardVolume(delta);
}, { passive: false });

document.addEventListener("keyup", event => {
  if (event.key === "Alt" || event.key === "Control" || event.key === "Meta" || event.metaKey || event.ctrlKey || event.altKey) {
    clearSpaceHoldTimerAndStopSpeedBoost();
    return;
  }
  if (event.code === "Space") {
    if (!spacePressed || clearSpaceHoldTimerAndStopSpeedBoost()) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (activeModal || isTextEntryTarget(event.target)) return;
    event.preventDefault();
    focusShortcutRoot();
    noteChromeActivity();
    requestPlaybackState("setPlaybackStateQuiet", false);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && isPartyConfirmOpen()) {
    event.preventDefault();
    closePartyConfirm();
    return;
  }
  if (event.key === "Escape" && activeModal) {
    clearSpaceHoldTimerAndStopSpeedBoost();
    event.preventDefault();
    closePlayerModal(true);
    focusShortcutRoot();
    return;
  }
  if (event.key === "Escape") {
    clearSpaceHoldTimerAndStopSpeedBoost();
    event.preventDefault();
    if (state.isInPip) {
      send("pictureInPicture", 0);
    } else if (state.isFullscreen) {
      togglePlayerFullscreen(true);
    } else {
      send("back", 0);
    }
    return;
  }
  if (playbackErrorText()) return;
  if (activeModal === "syncCarousel" && !event.metaKey && !event.ctrlKey && !event.altKey &&
      !isTextEntryTarget(event.target) && !(event.target.matches && event.target.matches('input[type="range"]')) &&
      (carouselKeysActive ? handleCarouselKey(event) : handlePlayerKeyWhileCarousel(event))) {
    return;
  }
  const isMacFullscreenShortcut = event.code === "KeyF" && event.metaKey && event.ctrlKey && !event.altKey;
  const isPlainKeyF = event.code === "KeyF" && !event.metaKey && !event.ctrlKey && !event.altKey;
  if (event.code === "F11" || isMacFullscreenShortcut || (isPlainKeyF && !isTextEntryTarget(event.target))) {
    clearSpaceHoldTimerAndStopSpeedBoost();
    event.preventDefault();
    focusShortcutRoot();
    togglePlayerFullscreen();
    return;
  }
  if (event.metaKey || event.ctrlKey || event.altKey || event.key === "Alt" || event.key === "Control" || event.key === "Meta") {
    clearSpaceHoldTimerAndStopSpeedBoost();
    return;
  }
  if (isTextEntryTarget(event.target)) {
    return;
  }
  if (event.code === "Tab") revealChrome();
  if (event.code.startsWith("Arrow") && event.target.matches?.('input[type="range"]')) return;

  if ((activeModal === "episodes" || activeModal === "sources") && (event.code === "ArrowLeft" || event.code === "ArrowRight")) {
    const chips = Array.from(document.querySelectorAll('.filter-chip:not([hidden])')).filter(el => el.offsetWidth > 0 || el.offsetHeight > 0);
    if (chips.length > 0) {
      let selectedIndex = chips.findIndex(el => el.classList.contains('selected'));
      if (selectedIndex === -1) selectedIndex = 0;
      let nextIndex = selectedIndex;
      if (event.code === "ArrowRight") {
        nextIndex = selectedIndex < chips.length - 1 ? selectedIndex + 1 : 0;
      } else {
        nextIndex = selectedIndex > 0 ? selectedIndex - 1 : chips.length - 1;
      }
      if (nextIndex !== selectedIndex) {
        event.preventDefault();
        chips[nextIndex].click();
      }
      return;
    }
  }

  if (activeModal === "audio" && (event.code === "ArrowUp" || event.code === "ArrowDown")) {
    event.preventDefault();
    if (state.audioTracks && state.audioTracks.length > 0) {
      const currentIndex = state.audioTracks.findIndex(t => t.selected);
      let nextIndex = currentIndex;
      if (event.code === "ArrowUp") {
        nextIndex = currentIndex > 0 ? currentIndex - 1 : state.audioTracks.length - 1;
      } else {
        nextIndex = currentIndex >= 0 && currentIndex < state.audioTracks.length - 1 ? currentIndex + 1 : 0;
      }
      if (nextIndex !== currentIndex && nextIndex >= 0) {
        send("selectAudioTrack", trackIdValue(state.audioTracks[nextIndex]));
      }
    }
    return;
  }

  if (activeModal === "speed" && (event.code === "ArrowUp" || event.code === "ArrowDown")) {
    event.preventDefault();
    const currentSpeedStr = String(state.playbackSpeedLabel || "1x");
    let currentIndex = pendingSpeedIndex !== null ? pendingSpeedIndex : speedOptions.findIndex(o => currentSpeedStr.startsWith(o.label.split(" ")[0]));
    if (currentIndex >= 0) {
      if (event.code === "ArrowUp") {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : speedOptions.length - 1;
      } else {
        currentIndex = currentIndex < speedOptions.length - 1 ? currentIndex + 1 : 0;
      }
      pendingSpeedIndex = currentIndex;
      window.clearTimeout(pendingSpeedTimer);
      pendingSpeedTimer = window.setTimeout(() => pendingSpeedIndex = null, 1000);
      queueSettingToast("speed");
      send("setPlaybackSpeed", speedOptions[currentIndex].value);
    }
    return;
  }

  if (activeModal && event.code.startsWith("Arrow") && (!document.activeElement || document.activeElement.tagName === "BODY" || document.activeElement === root)) {
    let items;
    if (activeModal === "subtitles") {
      items = Array.from(document.querySelectorAll('.subtitle-language-row:not([disabled]):not([hidden])'))
        .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0);
    } else {
      items = Array.from(document.querySelectorAll('.track-row:not([disabled]):not([hidden])'))
        .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0);
    }
    if (items.length) {
      let selectedIndex = items.findIndex(el => el.classList.contains('selected'));
      if (selectedIndex === -1) selectedIndex = 0;
      let nextIndex = selectedIndex;
      if (event.code === 'ArrowDown' || event.code === 'ArrowRight') {
        nextIndex = selectedIndex < items.length - 1 ? selectedIndex + 1 : 0;
      } else if (event.code === 'ArrowUp' || event.code === 'ArrowLeft') {
        nextIndex = selectedIndex > 0 ? selectedIndex - 1 : items.length - 1;
      }
      event.preventDefault();
      items[nextIndex].focus();
      return;
    }
  }

  if (activeModal && event.code.startsWith("Arrow") && document.activeElement && document.activeElement.tagName !== "BODY" && document.activeElement !== root) {
    const modalEl = isPartyConfirmOpen() ? partyConfirm : modalByName[activeModal];
    if (!modalEl) return;
    const focusable = Array.from(modalEl.querySelectorAll('button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0);
    if (focusable.length) {
      const currentIndex = focusable.indexOf(document.activeElement);
      if (currentIndex >= 0) {
        if (event.code === 'ArrowRight' || event.code === 'ArrowDown') {
          event.preventDefault();
          const next = (currentIndex + 1) % focusable.length;
          focusable[next].focus();
          return;
        }
        if (event.code === 'ArrowLeft' || event.code === 'ArrowUp') {
          event.preventDefault();
          const next = currentIndex > 0 ? currentIndex - 1 : focusable.length - 1;
          focusable[next].focus();
          return;
        }
      }
    }
  }

  if (event.code === "Backquote") {
    event.preventDefault();
    if (activeModal === "speed") closePlayerModal(true);
    else openPlayerModal("speed");
    return;
  }

  if (event.code === "KeyA") {
    event.preventDefault();
    if (activeModal === "audio") closePlayerModal(true);
    else openPlayerModal("audio");
    return;
  }
  if (event.code === "KeyS") {
    event.preventDefault();
    if (activeModal === "subtitles") closePlayerModal(true);
    else openPlayerModal("subtitles");
    return;
  }
  if (event.code === "KeyE") {
    event.preventDefault();
    if (activeModal === "episodes") {
      closePlayerModal(true);
    } else {
      episodeStreamFilterId = "";
      openPlayerModal("episodes");
      send("episodes", 0);
    }
    return;
  }
  if (event.code === "KeyQ") {
    event.preventDefault();
    if (activeModal === "sources") {
      closePlayerModal(true);
    } else {
      sourceFilterId = "";
      openPlayerModal("sources");
      send("sources", 0);
    }
    return;
  }

  if (activeModal) {
    return;
  }

  if (event.code === "Enter" && state.skipPromptVisible) {
    const activeEl = document.activeElement;
    if (!activeEl || activeEl.tagName === "BODY" || activeEl === root) {
      event.preventDefault();
      send("skipInterval", 0);
      return;
    }
  }
  if (event.shiftKey && event.code === "KeyN") {
    event.preventDefault();
    send("playNextEpisode", 0);
    return;
  }
  if (event.code === "KeyB") {
    event.preventDefault();
    if (state.audioTracks && state.audioTracks.length > 0) {
      const currentIndex = state.audioTracks.findIndex(t => t.selected);
      const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % state.audioTracks.length : 0;
      send("selectAudioTrack", trackIdValue(state.audioTracks[nextIndex]));
    }
    return;
  }
  if (event.code === "KeyV") {
    event.preventDefault();
    const isOff = !normalizeTracks(state.subtitleTracks).some(t => t.selected);
    if (subtitlesHidden && !isOff) {
      showHiddenSubtitles();
    } else if (isOff) {
      if (window.lastActiveSubtitle) {
        if (window.lastActiveSubtitle.kind === "builtIn") send("selectBuiltInSubtitleTrack", window.lastActiveSubtitle.index);
        else send("selectAddonSubtitle", window.lastActiveSubtitle.index);
      } else {
        const options = subtitleSelectionOptions();
        if (options.length > 0) {
          if (options[0].kind === "builtIn") send("selectBuiltInSubtitleTrack", options[0].index);
          else send("selectAddonSubtitle", options[0].index);
        } else if (state.subtitleTracks && state.subtitleTracks.length > 0) {
          send("selectBuiltInSubtitleTrack", state.subtitleTracks[0].index);
        }
      }
    } else {
      subtitlesHidden = true;
      send("subtitleVisibility", 0);
    }
    return;
  }
  if (event.code === "KeyG") {
    event.preventDefault();
    send("subtitleDelayDelta", -100);
    return;
  }
  if (event.code === "KeyH") {
    event.preventDefault();
    send("subtitleDelayDelta", 100);
    return;
  }
  if (event.code === "KeyM") {
    event.preventDefault();
    if (state.volumeLevel > 0) {
      preMuteVolumeLevel = state.volumeLevel;
      state.volumeLevel = 0;
    } else {
      state.volumeLevel = preMuteVolumeLevel > 0 ? preMuteVolumeLevel : 1.0;
    }
    syncVolumeControl();
    send("volumeChangeTemporary", state.volumeLevel);
    showPlayerToast(volumeToastLabel(0), { icon: state.volumeLevel > 0 ? "icon-volume" : "icon-volume-muted" });
    return;
  }
  if (event.code === "KeyO") {
    event.preventDefault();
    const style = state.subtitleStyle || {};
    const currentOpacity = Math.round((parseArgb(style.textColor).alpha / 255) * 100);
    if (currentOpacity > 50) {
      window.lastSubtitleOpacity = currentOpacity;
      send("subtitleTextOpacity", 50);
    } else {
      send("subtitleTextOpacity", window.lastSubtitleOpacity && window.lastSubtitleOpacity > 50 ? window.lastSubtitleOpacity : 100);
    }
    return;
  }
  if (event.code === "KeyP") {
    event.preventDefault();
    send("pictureInPicture", 0);
    return;
  }
  if (event.code === "KeyI") {
    event.preventDefault();
    const style = state.subtitleStyle || {};
    const currentOpacity = Math.round((parseArgb(style.textColor).alpha / 255) * 100);
    send("subtitleTextOpacity", Math.max(0, currentOpacity - 10));
    return;
  }
  if (event.shiftKey && event.code === "Comma") {
    event.preventDefault();
    const currentSpeedStr = String(state.playbackSpeedLabel || "1x");
    let currentIndex = pendingSpeedIndex !== null ? pendingSpeedIndex : speedOptions.findIndex(o => currentSpeedStr.startsWith(o.label.split(" ")[0]));
    if (currentIndex > 0) {
      pendingSpeedIndex = currentIndex - 1;
      window.clearTimeout(pendingSpeedTimer);
      pendingSpeedTimer = window.setTimeout(() => pendingSpeedIndex = null, 1000);
      queueSettingToast("speed");
      send("setPlaybackSpeed", speedOptions[pendingSpeedIndex].value);
    }
    return;
  }
  if (event.shiftKey && event.code === "Period") {
    event.preventDefault();
    const currentSpeedStr = String(state.playbackSpeedLabel || "1x");
    let currentIndex = pendingSpeedIndex !== null ? pendingSpeedIndex : speedOptions.findIndex(o => currentSpeedStr.startsWith(o.label.split(" ")[0]));
    if (currentIndex >= 0 && currentIndex < speedOptions.length - 1) {
      pendingSpeedIndex = currentIndex + 1;
      window.clearTimeout(pendingSpeedTimer);
      pendingSpeedTimer = window.setTimeout(() => pendingSpeedIndex = null, 1000);
      queueSettingToast("speed");
      send("setPlaybackSpeed", speedOptions[pendingSpeedIndex].value);
    }
    return;
  }
  if (event.code === "Slash") {
    event.preventDefault();
    pendingSpeedIndex = speedOptions.findIndex(o => o.value === 1.0);
    window.clearTimeout(pendingSpeedTimer);
    pendingSpeedTimer = window.setTimeout(() => pendingSpeedIndex = null, 1000);
    queueSettingToast("speed");
    send("setPlaybackSpeed", 1.0);
    return;
  }

  if (event.code === "Space") {
    if (isInteractiveControlTarget(event.target)) return;
    event.preventDefault();
    if (event.repeat) return;
    spacePressed = true;
    if (!canSpeedBoostStart()) return;
    clearSpaceHoldTimer();
    isSpaceBoosting = false;
    spaceHoldTimer = window.setTimeout(() => {
      isSpaceBoosting = true;
      startSpeedBoost();
    }, 220);
    return;
  }
  const command = shortcutCommandForEvent(event);
  if (!command) {
    return;
  }
  event.preventDefault();
  focusShortcutRoot();
  noteChromeActivity();
  if (command === "keyboardVolumeUp") {
    sendKeyboardVolume(1);
    return;
  }
  if (command === "keyboardVolumeDown") {
    sendKeyboardVolume(-1);
    return;
  }
  if (command === "keyboardToggle") {
    requestPlaybackState("setPlaybackStateQuiet", false);
    return;
  }
  if (command === "keyboardFineSeekForward") {
    fineSeek(true);
    return;
  }
  if (command === "keyboardFineSeekBack") {
    fineSeek(false);
    return;
  }
  showCommandToast(command);
  send(command, 0);
});

// Arrastrar y soltar subtitulos sobre el reproductor.
// WebView2 no le da la ruta del archivo a la pagina, asi que se manda el
// contenido (base64); el puente nativo lo escribe en un archivo temporal y lo
// carga en mpv con "sub-add".
const droppedSubtitleExtensions = new Set(["ass", "ssa", "srt", "vtt", "sub"]);
const droppedSubtitleMaxBytes = 16 * 1024 * 1024;

const droppedSubtitleExtension = name => {
  const clean = String(name || "");
  const dot = clean.lastIndexOf(".");
  return dot < 0 ? "" : clean.slice(dot + 1).toLowerCase();
};

const isDroppedSubtitleFile = file =>
  !!file && droppedSubtitleExtensions.has(droppedSubtitleExtension(file.name));

const readDroppedSubtitleBase64 = file => new Promise(resolve => {
  const reader = new FileReader();
  reader.onerror = () => resolve("");
  reader.onload = () => {
    const bytes = new Uint8Array(reader.result || new ArrayBuffer(0));
    let binary = "";
    const chunkSize = 0x8000;
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + chunkSize));
    }
    try {
      resolve(window.btoa(binary));
    } catch (error) {
      resolve("");
    }
  };
  reader.readAsArrayBuffer(file);
});

const postDroppedSubtitle = (name, data) => {
  const webkitBridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.player;
  // WebKitGTK (Linux) uses the legacy WebKit message handler and implements
  // the native side; WKWebView on macOS shares the handler but does not.
  if (webkitBridge && /\bLinux\b/.test(navigator.userAgent || "")) {
    webkitBridge.postMessage({ type: "dropSubtitle", name, data });
    return true;
  }
  const webViewBridge = window.chrome && window.chrome.webview;
  if (!webViewBridge) return false;
  webViewBridge.postMessage({ type: "dropSubtitle", name, data });
  return true;
};

const handleDroppedFiles = async dataTransfer => {
  if (state.subtitleDragDropEnabled === false) return;
  const files = Array.from((dataTransfer && dataTransfer.files) || []);
  if (!files.length) return;
  const subtitle = files.find(isDroppedSubtitleFile);
  if (!subtitle) {
    showPlayerToast("Suelta un subtitulo (.srt, .ass, .ssa, .vtt, .sub)", { icon: "icon-subs" });
    return;
  }
  if (subtitle.size > droppedSubtitleMaxBytes) {
    showPlayerToast("Subtitulo demasiado grande", { icon: "icon-subs" });
    return;
  }
  const data = await readDroppedSubtitleBase64(subtitle);
  if (!data) {
    showPlayerToast("No se pudo leer el subtitulo", { icon: "icon-subs" });
    return;
  }
  if (postDroppedSubtitle(subtitle.name, data)) {
    showPlayerToast(`Subtitulo: ${subtitle.name}`, { icon: "icon-subs" });
  }
};

const hasDroppedFiles = dataTransfer =>
  !!dataTransfer && Array.from(dataTransfer.types || []).includes("Files");

document.addEventListener("dragenter", event => {
  if (state.subtitleDragDropEnabled === false) return;
  if (!hasDroppedFiles(event.dataTransfer)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
}, true);

document.addEventListener("dragover", event => {
  if (state.subtitleDragDropEnabled === false) return;
  if (!hasDroppedFiles(event.dataTransfer)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
}, true);

document.addEventListener("drop", event => {
  if (state.subtitleDragDropEnabled === false) return;
  if (!hasDroppedFiles(event.dataTransfer)) return;
  event.preventDefault();
  event.stopPropagation();
  void handleDroppedFiles(event.dataTransfer);
}, true);

// MacOS reporta la capa de controles cuando cambia para que el puente nativo la
// vuelva a subir; en Windows no existe y el bloque queda inactivo.
const overlayDirtyBridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.overlayDirty;
if (overlayDirtyBridge) {
  let overlayDirtyQueued = false;
  const markOverlayDirty = () => {
    if (overlayDirtyQueued) return;
    overlayDirtyQueued = true;
    window.setTimeout(() => {
      overlayDirtyQueued = false;
      overlayDirtyBridge.postMessage(0);
    }, 0);
  };
  const isOverlayMutationVisible = record => {
    if (record.type === "attributes" &&
        record.oldValue === record.target.getAttribute(record.attributeName)) {
      return false;
    }
    if (record.type === "childList" &&
        record.addedNodes.length === 1 &&
        record.removedNodes.length === 1 &&
        record.addedNodes[0].nodeType === Node.TEXT_NODE &&
        record.removedNodes[0].nodeType === Node.TEXT_NODE &&
        record.addedNodes[0].data === record.removedNodes[0].data) {
      return false;
    }
    const node = record.type === "childList" ? record.target : record.target.parentElement;
    if (!node || typeof node.checkVisibility !== "function") return true;
    return node.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  new MutationObserver(records => {
    if (records.some(isOverlayMutationVisible)) markOverlayDirty();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeOldValue: true,
    characterData: true,
  });
  [
    "transitionrun",
    "transitionend",
    "transitioncancel",
    "animationstart",
    "animationiteration",
    "animationend",
    "animationcancel",
    "load",
    "error",
    "scroll",
    "input",
    "focusin",
    "focusout",
    "pointerover",
    "pointerout",
    "pointerdown",
    "pointerup",
  ].forEach(type => document.addEventListener(type, markOverlayDirty, true));
  if (document.fonts) document.fonts.addEventListener("loadingdone", markOverlayDirty);
}

setProgress(0, 0, 0);
focusShortcutRoot();
render();
send("controlsReady", 0);
