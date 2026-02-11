const contentSelections = [
  "#contents > ytd-reel-shelf-renderer",
  "#items > ytd-guide-entry-renderer:nth-child(2)",
  "#items > ytd-reel-shelf-renderer",
  "#panel-button",
  "#flexible-item-buttons > yt-button-view-model:nth-child(1)",
  "#items > yt-video-description-youchat-section-view-model",
  "#video-summary",
  "#panels",
  "#items > ytd-video-description-transcript-section-renderer",
  "#app > panel-container > ytm-engagement-panel > ytm-engagement-panel-section-list-renderer > div > div > div.engagement-panel-content-wrapper > ytm-structured-description-content-renderer > ytm-expandable-metadata-renderer",
  "#app > panel-container > ytm-engagement-panel > ytm-engagement-panel-section-list-renderer > div > div > div.engagement-panel-content-wrapper > ytm-structured-description-content-renderer > yt-video-description-youchat-section-view-model",
  "#app > div.page-container > ytm-watch > div.watch-below-the-player > ytm-single-column-watch-next-results-renderer > div > ytm-slim-video-metadata-section-renderer > ytm-slim-video-action-bar-renderer > div > button-view-model:nth-child(3)",
  "#sections > ytd-guide-section-renderer:nth-child(4)",
  "#sections > ytd-guide-section-renderer:nth-child(5)",
];

const removeSections = () => {
  document
    .querySelectorAll(
      "ytd-rich-section-renderer.style-scope.ytd-rich-grid-renderer:not([items-per-row])",
    )
    .forEach((element) => element.remove());

  contentSelections.forEach((element) => {
    let content = document.querySelector(element);

    if (content) content.remove();
  });
};

removeSections();

const observer = new MutationObserver(removeSections);

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
