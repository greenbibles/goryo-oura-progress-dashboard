(() => {
  "use strict";

  const data = window.PROGRESS_DATA;
  if (!data || !data.project) {
    document.body.textContent = "Dashboard data could not be loaded.";
    throw new Error("window.PROGRESS_DATA is required");
  }

  const UI_TEXT = {
    en: {
      calendarTitleLabel: "Work calendar",
      compareSites: "Site overview", plannedStart: "Site work began", plannedStartNote: "Goryo scaffolding", allSites: "All sites", nextPlan: "Next", noUpcomingPlan: "No upcoming plan", siteScope: "View by site", workItem: "Work item", noVerifiedRecords: "No verified records", reviewItems: "Pending confirmation", dayLabel: "Check a day", noCalendarEvents: "No entries for this date.", skipToContent: "Skip to main content",
      asOfLabel: "As of", checking: "Checking", weatherInfo: "Rain radar\u00a0↗", languageSelector: "Language",
      statusCopy: "See each site for details.",
      projectSummaryLabel: "Project summary", contractPeriod: "Contract period",
      recordStart: "Verified record start", recordStartNote: "First confirmed work date", latestActual: "Latest activity",
      siteMaps: "Google Maps", openSiteMap: "Open {site} in Google Maps (new tab)", workStream: "Work stream", statusLegendLabel: "Status legend",
      completed: "Completed", inProgress: "In progress", paused: "Paused", planned: "Planned", scheduleLabel: "Work schedule, scrollable",
      calendarNavigationLabel: "Change displayed month", previousMonth: "Previous month", nextMonth: "Next month",
      mon: "Mo", tue: "Tu", wed: "We", thu: "Th", fri: "Fr", sat: "Sa", sun: "Su",
      latestLog: "Site activity", verifiedHistoryLabel: "Verified activity history", upcomingPlan: "Upcoming plan",
      fieldMaterials: "Material references",
      materialsCaption: "Check the current catalog, SDS and approved conditions before use.", nearbyFacilities: "Nearby stores and supplies", homeCenter: "Home centers", convenienceStore: "Convenience stores", googleDirections: "Directions", storeInfo: "Store details", directionsToFacility: "Open Google Maps driving directions from {site} to {facility}", photoJournal: "Site photos",
      noGalleryPhotos: "No construction photos have been added yet.", noSiteGalleryPhotos: "No construction photos have been added for {site} yet.",
      galleryScope: "Switch site from photos", galleryLabel: "Construction photo gallery", openSelectedPhoto: "Open selected photo", zoom: "Zoom",
      previousPhoto: "Previous photo", nextPhoto: "Next photo", choosePhoto: "Choose a construction photo", closePhoto: "Close enlarged photo",
      dashboardName: "Construction Progress Dashboard", previewOnly: "Preview", lastUpdated: "Last updated:",
      pageTitleSuffix: "Construction Progress", waitingForConfirmation: "Awaiting confirmation", verifiedProgress: "Verified progress",
      currentMilestone: "Next milestone", latestActualWithDate: "Latest record: {date}",
      phaseDateRange: "{status} · {start} – {end}", noPhases: "No work phases are available.",
      calendarTitle: "{month} Work Calendar", plannedWeather: "Planned: {planned} / Recorded weather: {weather}", noRecord: "No record",
      noRecentActuals: "No verified activity has been recorded yet.", plannedFallback: "Planned", reviewed: "Reference registered", needsReview: "Needs review",
      summaryState: "{state}", purpose: "Purpose", fieldUse: "How it is used on site", checksBeforeUse: "Checks before use",
      viewCatalog: "View catalog", viewSds: "View SDS",
      openPhotoNamed: "Open a larger view of {title}", photoTabLabel: "{date} {title}"
    },
    ja: {
      calendarTitleLabel: "工程カレンダー",
      compareSites: "現場別の状況", plannedStart: "現地作業開始", plannedStartNote: "御領港・足場仮設", allSites: "全体", nextPlan: "次の予定", noUpcomingPlan: "予定の記録なし", siteScope: "現場の切り替え", workItem: "工程", noVerifiedRecords: "確認済み記録なし", reviewItems: "確認待ち", dayLabel: "日付を選ぶ", noCalendarEvents: "この日の記録はありません。", skipToContent: "本文へ移動",
      asOfLabel: "基準日", checking: "確認中", weatherInfo: "雨雲レーダー\u00a0↗", languageSelector: "言語",
      statusCopy: "現場ごとの状況をご確認ください。",
      projectSummaryLabel: "工事概要", contractPeriod: "契約工期",
      recordStart: "実績記録開始", recordStartNote: "最初の確認済み実施日", latestActual: "最新の記録",
      siteMaps: "Google マップ", openSiteMap: "{site}をGoogle マップで開く（新しいタブ）", workStream: "工程の流れ", statusLegendLabel: "状態の凡例",
      completed: "実施済み", inProgress: "進行中", paused: "中断・休工", planned: "予定", scheduleLabel: "横にスクロールできる工程表",
      calendarNavigationLabel: "表示月の切り替え", previousMonth: "前月", nextMonth: "次月",
      mon: "月", tue: "火", wed: "水", thu: "木", fri: "金", sat: "土", sun: "日",
      latestLog: "現場の記録", verifiedHistoryLabel: "確認済みの作業・調査・準備の履歴", upcomingPlan: "今後の予定",
      fieldMaterials: "材料の参考資料",
      materialsCaption: "使用前に最新のカタログ・SDS・承諾条件をご確認ください。", nearbyFacilities: "周辺のお店・資材調達", homeCenter: "ホームセンター", convenienceStore: "コンビニ", googleDirections: "車での経路", storeInfo: "店舗情報", directionsToFacility: "{site}から{facility}までの運転経路をGoogleマップで開く", photoJournal: "工事写真",
      noGalleryPhotos: "掲載写真はまだありません。", noSiteGalleryPhotos: "{site}の掲載写真はまだありません。",
      galleryScope: "工事写真から現場を切り替え", galleryLabel: "工事写真ギャラリー", openSelectedPhoto: "選択中の写真を拡大表示", zoom: "拡大",
      previousPhoto: "前の写真", nextPhoto: "次の写真", choosePhoto: "表示する工事写真を選択", closePhoto: "拡大写真を閉じる",
      dashboardName: "工事進捗ダッシュボード", previewOnly: "確認版", lastUpdated: "最終更新：",
      pageTitleSuffix: "工事進捗", waitingForConfirmation: "確認待ち", verifiedProgress: "確認済み進捗",
      currentMilestone: "次の節目", latestActualWithDate: "最新記録 {date}",
      phaseDateRange: "{status} ・ {start} - {end}", noPhases: "表示できる工程がありません。",
      calendarTitle: "{month}月の工程カレンダー", plannedWeather: "予定　{planned}　／　記録天候　{weather}", noRecord: "記録なし",
      noRecentActuals: "確認済みの記録はまだありません。", plannedFallback: "予定", reviewed: "資料登録済み", needsReview: "要確認",
      summaryState: "{state}", purpose: "使い道", fieldUse: "現場での使い方", checksBeforeUse: "使用前の確認",
      viewCatalog: "カタログを見る", viewSds: "SDSを見る",
      openPhotoNamed: "{title}の写真を拡大表示", photoTabLabel: "{date} {title}"
    }
  };

  const pageUrl = new URL(window.location.href);
  const language = pageUrl.searchParams.get("lang") === "en" ? "en" : "ja";
  const locale = language === "ja" ? "ja-JP" : "en-US";
  document.documentElement.lang = language;
  const DAY = 86400000;
  const project = data.project;
  const sites = Array.isArray(data.sites) ? data.sites : [];
  const scope = sites.find(site => site.id === pageUrl.searchParams.get("site"))?.id || "all";
  const isVisible = item => scope === "all" || (!item.overallOnly &&
    (!item.siteId || item.siteId === "common" || item.siteId === scope));
  const list = key => Array.isArray(data[key]) ? data[key].filter(isVisible) : [];
  const phases = list("phases");
  const recent = list("recent");
  const upcomingItems = list("upcoming");
  const facilityItems = list("nearbyFacilities");
  const materialItems = list("materials");
  const calendarRanges = list("calendarRanges");
  const photos = Array.isArray(data.gallery) ? data.gallery : [];
  const galleryItems = scope === "all" ? photos : photos.filter(item => item.siteId === scope);
  const translations = data.translations?.[language] || {};

  const element = id => document.getElementById(id);
  const ui = (key, values = {}) => Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    UI_TEXT[language][key] || UI_TEXT.en[key] || key,
  );
  const localize = value => typeof value === "string" ? (translations[value] || value) : value;
  const setText = (id, value) => {
    const target = element(id);
    if (target) target.textContent = localize(value) ?? "";
  };
  document.querySelectorAll("[data-i18n]").forEach(target => { target.textContent = ui(target.dataset.i18n); });
  if (project.publicationReady === false) {
    setText("draft-flag",ui("previewOnly"));
    element("draft-flag").hidden = false;
  }
  document.querySelectorAll("[data-i18n-aria-label]").forEach(target => { target.setAttribute("aria-label", ui(target.dataset.i18nAriaLabel)); });
  document.querySelectorAll("[data-language]").forEach(button => {
    const active = button.dataset.language === language;
    button.setAttribute("aria-pressed", String(active));
    button.addEventListener("click", () => {
      if (button.dataset.language === language) return;
      const url = new URL(pageUrl);
      if (button.dataset.language === "en") url.searchParams.set("lang","en");
      else url.searchParams.delete("lang");
      window.location.assign(url.href);
    });
  });
  const parseDate = iso => new Date(`${iso}T00:00:00Z`);
  const formatDate = (iso, month = "long") => iso
    ? new Intl.DateTimeFormat(locale, { year: "numeric", month, day: "numeric", timeZone: "Asia/Tokyo" }).format(parseDate(iso))
    : ui("waitingForConfirmation");
  const formatShort = iso => new Intl.DateTimeFormat(locale, {
    month: "short", day: "numeric", weekday: "short", timeZone: "Asia/Tokyo",
  }).format(parseDate(iso));
  const formatUpdatedAt = value => new Intl.DateTimeFormat(locale, {
    year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
    timeZone: "Asia/Tokyo", timeZoneName: "short",
  }).format(new Date(value));
  const appendText = (parent, tagName, text, className) => {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    node.textContent = localize(text);
    parent.appendChild(node);
    return node;
  };

  document.title = `${localize(project.name)} | ${ui("pageTitleSuffix")}`;
  setText("project-mark", project.shortMark || (language === "ja" ? "工" : "W"));
  setText("project-name", project.name);
  if (language === "ja" && project.name.includes("ほか")) {
    const heading = element("project-name");
    const split = project.name.indexOf("ほか");
    heading.replaceChildren(project.name.slice(0,split), document.createElement("wbr"), project.name.slice(split));
  }
  setText("as-of", formatDate(project.asOf, "short"));
  setText("project-status", project.status);
  setText("current-phase", project.currentPhase);
  if (project.statusCopy) setText("status-copy", project.statusCopy);
  const period = element("contract-period");
  const compactDate = new Intl.DateTimeFormat(locale, {year:"numeric",month:"numeric",day:"numeric",timeZone:"Asia/Tokyo"});
  const summaryDate = date => date ? compactDate.format(parseDate(date)) : ui("waitingForConfirmation");
  const rangeText = (start, end) => {
    if (!end || start === end) return formatShort(start);
    const a = parseDate(start);
    const b = parseDate(end);
    if (language === "ja") {
      const weekday = new Intl.DateTimeFormat("ja-JP", { weekday: "short", timeZone: "UTC" });
      const left = (a.getUTCMonth() + 1) + "/" + a.getUTCDate() + "(" + weekday.format(a) + ")";
      const right = (start.slice(0, 7) === end.slice(0, 7) ? "" : (b.getUTCMonth() + 1) + "/")
        + b.getUTCDate() + "(" + weekday.format(b) + ")";
      return left + "〜" + right;
    }
    return new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }).formatRange(a,b);
  };
  for (const [index, date] of [project.contractStart,project.contractEnd].entries()) {
    if (index) period.appendChild(document.createTextNode(" – "));
    appendText(period,"span",summaryDate(date),"contract-date");
  }
  const siteMapLinks = element("site-map-links");
  for (const site of sites) {
    if (!site.mapUrl) continue;
    const link = document.createElement("a");
    link.href = site.mapUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const label = ui("openSiteMap", {site: localize(site.name)});
    link.setAttribute("aria-label", label);
    link.title = label;
    appendText(link, "span", site.shortName || site.name);
    const arrow = appendText(link, "span", "↗");
    arrow.setAttribute("aria-hidden", "true");
    siteMapLinks.appendChild(link);
  }
  setText("updated-at", formatUpdatedAt(project.updatedAt));

  if (typeof project.overallProgress === "number") {
    setText("milestone-label", ui("verifiedProgress"));
    setText("milestone-value", `${project.overallProgress}%`);
  } else {
    setText("milestone-label", ui("currentMilestone"));
    setText("milestone-value", project.currentMilestone || project.currentPhase);
  }
  setText("milestone-note", project.milestoneNote ?? (project.plannedStart ? ui("plannedStartNote") : ""));

  const weatherLink = element("weather-link");
  if (project.weatherUrl && weatherLink) {
    weatherLink.href = sites.find(site=>site.id===scope)?.weatherUrl || project.weatherUrl;
    weatherLink.title = language === "ja" ? "気象庁のナウキャストを開く" : "Open JMA Nowcast";
    weatherLink.hidden = false;
  }


  const siteName = id => sites.find(site => site.id === id)?.shortName || "共通";
  const siteMark = id => sites.find(site => site.id === id)?.mark || "共";
  const statusName = status => ui({
    completed: "completed", "in-progress": "inProgress", paused: "paused",
    planned: "planned", "not-started": "waitingForConfirmation",
  }[status] || "waitingForConfirmation");
  const scopeBar = element("site-filters");
  const galleryFilters = element("gallery-filters");
  const showPhotoFilters = galleryFilters && sites.length > 1 && photos.length > 0;
  if (showPhotoFilters) galleryFilters.hidden = false;
  for (const item of [{id:"all", shortName:ui("allSites")}, ...sites]) {
    const link = appendText(scopeBar, "a", item.shortName, "scope-link");
    const url = new URL(pageUrl);
    if (item.id === "all") url.searchParams.delete("site");
    else url.searchParams.set("site", item.id);
    url.hash = "site-scope";
    link.href = url.href;
    if (scope === item.id) link.setAttribute("aria-current", "page");
    if (showPhotoFilters) {
      const count = item.id === "all" ? photos.length : photos.filter(p => p.siteId === item.id).length;
      const photoLink = link.cloneNode(true);
      photoLink.hash = "gallery-section";
      appendText(photoLink, "span", String(count), "gallery-count");
      const unit = language === "ja" ? count + "枚" : count + (count === 1 ? " photo" : " photos");
      photoLink.setAttribute("aria-label", localize(item.shortName) + " · " + unit);
      galleryFilters.appendChild(photoLink);
    }
  }
  const focusSite = sites.find(site=>site.id===scope);
  setText("planned-start", summaryDate(focusSite ? focusSite.workStart : project.recordStart));
  if(focusSite) {
    const target=document.querySelector('[data-i18n="plannedStartNote"]');
    target.textContent=localize(focusSite.startNote);
    target.hidden = !target.textContent || focusSite.startNote === focusSite.shortName;
    for (const [dom,prop] of [["project-status","status"],["current-phase","currentPhase"],["status-copy","statusCopy"],
      ["milestone-value","currentMilestone"],["milestone-note","milestoneNote"]]) {
      if(focusSite[prop]) setText(dom,focusSite[prop]);
    }
  }
  const scopedLatest = recent.filter(item=>scope==="all"||item.siteId===scope).map(item => item.date).sort().at(-1);
  setText("last-activity", scopedLatest ? summaryDate(scopedLatest) : ui("noVerifiedRecords"));
  const overview = element("site-overview");
  for (const site of focusSite ? [focusSite] : sites) {
    const card = document.createElement("article");
    card.className = `site-card panel ${site.id}`;
    const meta = document.createElement("div");
    meta.className = "site-card-meta";
    appendText(meta, "span", site.mark, `site-token ${site.id}`);
    appendText(meta, "span", site.place);
    card.appendChild(meta);
    appendText(card, "h3", site.name);
    const latest = (data.recent || []).filter(event => event.siteId === site.id)
      .sort((a,b) => b.date.localeCompare(a.date))[0];
    appendText(card, "p", latest ? `${formatShort(latest.date)} · ${localize(latest.actual)}` : ui("noVerifiedRecords"), "site-status");
    const next = (data.upcoming || []).filter(event => event.siteId === site.id && event.date >= project.asOf)
      .sort((a,b) => a.date.localeCompare(b.date));
    const nextDate = next[0]?.date;
    const nextLabel = nextDate
      ? `${next.filter(event => event.date === nextDate).map(event => rangeText(nextDate,event.end) + " · " + localize(event.work)).join(" / ")}`
      : ui("noUpcomingPlan");
    appendText(card, "p", `${ui("nextPlan")}: ${nextLabel}`, "site-next");
    overview.appendChild(card);
  }
  const notes = list("notes");
  const notices = element("site-notes");
  notices.hidden = notes.length === 0;
  for (const item of notes) appendText(element("site-note-list"), "li", item.text);

  const facilitiesDisclosure = element("facilities-disclosure");
  const facilitiesStorageKey = `promoni.facilities.open:${window.location.pathname}`;
  if (facilitiesDisclosure) {
    try { facilitiesDisclosure.open = window.sessionStorage.getItem(facilitiesStorageKey) === "true"; } catch {}
    facilitiesDisclosure.addEventListener("toggle", () => {
      try { window.sessionStorage.setItem(facilitiesStorageKey, String(facilitiesDisclosure.open)); } catch {}
    });
  }

  const facilitiesList = element("facilities-list");
  const facilityText = (item, key) => language === "en" ? (item[`${key}En`] || item[key]) : item[key];
  const categoryLabels = {
    "home-center": ui("homeCenter"),
    "convenience-store": ui("convenienceStore"),
  };
  const makeDirectionsUrl = (site, item) => {
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("origin", site.routeOrigin || site.name);
    url.searchParams.set("destination", `${item.name} ${item.address}`);
    url.searchParams.set("travelmode", "driving");
    return url.href;
  };
  for (const site of sites) {
    const siteFacilities = facilityItems.filter(item => item.siteId === site.id);
    if (!siteFacilities.length) continue;

    const group = document.createElement("section");
    group.className = `facility-site-group panel ${site.id}`;
    const groupHead = document.createElement("header");
    const groupTitle = document.createElement("div");
    appendText(groupTitle, "span", site.mark, `site-token ${site.id}`);
    appendText(groupTitle, "h3", site.name);
    groupHead.prepend(groupTitle);

    const columns = document.createElement("div");
    columns.className = "facility-columns";
    for (const category of ["home-center", "convenience-store"]) {
      const items = siteFacilities.filter(item => item.category === category);
      if (!items.length) continue;
      const categorySection = document.createElement("section");
      categorySection.className = "facility-category";
      appendText(categorySection, "h4", categoryLabels[category]);
      const cards = document.createElement("div");
      cards.className = "facility-list";
      for (const item of items) {
        const card = document.createElement("article");
        card.className = "facility-card";
        const meta = document.createElement("div");
        meta.className = "facility-meta";
        appendText(meta, "span", facilityText(item, "direction"), "facility-direction");
        appendText(card, "h5", facilityText(item, "name"));
        appendText(card, "p", facilityText(item, "address"), "facility-address");
        card.prepend(meta);

        const actions = document.createElement("div");
        actions.className = "facility-actions";
        const route = document.createElement("a");
        route.href = makeDirectionsUrl(site, item);
        route.target = "_blank";
        route.rel = "noopener noreferrer";
        route.className = "facility-route";
        route.textContent = ui("googleDirections");
        route.setAttribute("aria-label", ui("directionsToFacility", {
          site: localize(site.shortName || site.name),
          facility: facilityText(item, "name"),
        }));
        actions.appendChild(route);
        if (item.infoUrl) {
          const info = document.createElement("a");
          info.href = item.infoUrl;
          info.target = "_blank";
          info.rel = "noopener noreferrer";
          info.className = "facility-info";
          info.textContent = ui("storeInfo");
          actions.appendChild(info);
        }
        card.appendChild(actions);
        cards.appendChild(card);
      }
      categorySection.appendChild(cards);
      columns.appendChild(categorySection);
    }
    group.append(groupHead, columns);
    facilitiesList.appendChild(group);
  }
  if (!facilityItems.length) element("facilities-section")?.setAttribute("hidden", "");


  const gantt = element("gantt");
  const ganttScale = element("gantt-scale");
  const phaseDates = phases.flatMap(item => [item.start,item.end]).filter(Boolean).sort();
  const startValue = parseDate(project.timelineStart || phaseDates[0] || project.contractStart || project.asOf);
  const endValue = parseDate(project.timelineEnd || phaseDates.at(-1) || project.contractEnd || project.asOf);
  const chartStart = Date.UTC(startValue.getUTCFullYear(),startValue.getUTCMonth(),1);
  const chartEnd = Date.UTC(endValue.getUTCFullYear(),endValue.getUTCMonth()+1,1);
  const chartSpan = Math.max(DAY, chartEnd-chartStart);
  const scaleMonths = [];
  for (let cursor = new Date(chartStart); cursor.getTime() < chartEnd;
    cursor = new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,1))) {
    scaleMonths.push(cursor);
  }
  const chart = element("gantt-content");
  chart.style.setProperty("--gantt-axis-width", `calc(${scaleMonths.length} * clamp(144px, 48vw, 14rem))`);
  const boundaries = scaleMonths.slice(1).map(month => {
    const position = (month.getTime() - chartStart) / chartSpan * 100;
    return `linear-gradient(to right, transparent ${position}%, #e3e9e7 ${position}% calc(${position}% + 1px), transparent 0)`;
  });
  chart.style.setProperty("--month-lines", boundaries.join(", ") || "none");
  const axis = document.createElement("div");
  axis.className = "gantt-axis";
  axis.style.gridTemplateColumns = scaleMonths.map(month =>
    `${new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+1,0)).getUTCDate()}fr`
  ).join(" ");
  const monthFormatter = new Intl.DateTimeFormat(locale,{year:"numeric",month:"short",timeZone:"UTC"});
  for (const month of scaleMonths) appendText(axis,"span",monthFormatter.format(month));
  appendText(ganttScale,"span",ui("workItem"),"gantt-label");
  ganttScale.appendChild(axis);
  const currentMonth = scaleMonths.findIndex(d => d.toISOString().slice(0,7) === project.asOf.slice(0,7));
  if (currentMonth >= 0) {
    axis.children[currentMonth].classList.add("as-of-month");
    const viewport = chart.parentElement;
    let lastPosition = 0;
    const showCurrentMonth = () => {
      if (Math.abs(viewport.scrollLeft - lastPosition) > 1) return;
      viewport.scrollLeft = axis.children[currentMonth].getBoundingClientRect().left - axis.getBoundingClientRect().left;
      lastPosition = viewport.scrollLeft;
    };
    showCurrentMonth();
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(showCurrentMonth);
      observer.observe(viewport);
      observer.observe(axis);
    }
  }
  for (const id of ["common", ...sites.map(site=>site.id)]) {
    const items = phases.filter(phase => (phase.siteId || "common") === id);
    if (!items.length) continue;
    const heading = document.createElement("div");
    heading.className = `gantt-group ${id}`;
    appendText(heading,"strong",siteName(id),"gantt-label");
    gantt.appendChild(heading);
    for (const phase of items) {
      const row = document.createElement("div");
      row.className = "gantt-row";
      const label = document.createElement("div");
      label.className = "gantt-label";
      const phaseTitle = appendText(label,"strong",phase.name);
      if (language === "ja" && phase.name.includes("・")) {
        const split = phase.name.indexOf("・") + 1;
        phaseTitle.replaceChildren(phase.name.slice(0,split), document.createElement("wbr"), phase.name.slice(split));
        phaseTitle.classList.add("phase-pair");
      }
      appendText(label,"small",localize(phase.label));
      row.appendChild(label);
      const track = document.createElement("div");
      track.className = "gantt-track";
      const segments = Array.isArray(phase.segments) && phase.segments.length
        ? phase.segments : [{start:phase.start,end:phase.end}];
      const dateText = segments.map(s => rangeText(s.start,s.end)).join(" / ");
      const dateLabel = appendText(label,"small",dateText,"gantt-date-label");
      dateLabel.title = segments.map(s => s.start === s.end ? formatShort(s.start)
        : formatShort(s.start) + " – " + formatShort(s.end)).join(" / ");
      for (const segment of segments) {
        const left = Math.max(0,(parseDate(segment.start).getTime()-chartStart)/chartSpan*100);
        const right = Math.min(100,(parseDate(segment.end).getTime()+DAY-chartStart)/chartSpan*100);
        if (right <= left) continue;
        const bar = document.createElement("div");
        bar.className = `gantt-bar ${phase.status} ${id}`;
        if (phase.id === "oura-equipment") bar.classList.add("scope-pending");
        bar.style.left = `${left}%`;
        bar.style.width = `${right-left}%`;
        bar.title = `${localize(phase.name)} · ${rangeText(segment.start, segment.end)} · ${localize(phase.summary)}`;
        bar.setAttribute("aria-hidden","true");
        track.appendChild(bar);
      }
      row.appendChild(track);
      gantt.appendChild(row);
    }
  }
  if (!phases.length) appendText(gantt,"p",ui("noPhases"),"empty-state");

  const say = (ja,en) => language === "ja" ? ja : en;
  const tokyoDate = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo"});
  const tokyoDay = () => tokyoDate.format(new Date());
  const forecasts = Array.isArray(data.calendarForecasts) ? data.calendarForecasts.filter(
    r=>Array.isArray(r.siteIds) && (scope==="all" || r.siteIds.includes(scope))) : [];
  const dayNotes = list("calendarMemos");
  const dailyWeather = key => key < tokyoDay() ? [] : forecasts.filter(f=>f.date===key);
  const weatherName = row => say(row.description, row.descriptionEn || row.description);
  const areaName = row => say(row.region, row.regionEn || row.region);
  const noteTitle = say("管理者メモ","Manager’s note");
  const scopeName = row => row.siteIds.length===sites.length && sites.length>1
    ? say("両港共通","Both ports") : row.siteIds.map(id=>localize(siteName(id))).join(" / ");
  const published = row => {
    const time = new Intl.DateTimeFormat(locale, {month:"numeric",day:"numeric",hour:"2-digit",
      minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Tokyo"}).format(new Date(row.issuedAt));
    return say(time+" 発表","Issued "+time+" JST");
  };
  function weatherArt(row) {
    const label = row.short;
    const sun = /晴/.test(label);
    const rain = /雨|みぞれ/.test(label);
    const snow = /雪|みぞれ/.test(label);
    const sky = /曇|霧/.test(label) || rain || snow;
    const icon = document.createElement("span");
    icon.className = "forecast-icon";
    icon.setAttribute("aria-hidden","true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 32 30");
    const shape = (d, fill, line, width=1.8) => {
      const p = document.createElementNS(svg.namespaceURI,"path");
      for (const [k,v] of Object.entries({d,fill,stroke:line,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round"})) p.setAttribute(k,v);
      svg.append(p);
      return p;
    };
    if(sun) {
      const s=shape("M22 15a6 6 0 1 1-12 0a6 6 0 1 1 12 0M16 3v3M16 24v3M4 15h3M25 15h3M7.5 6.5l2 2M22.5 21.5l2 2M7.5 23.5l2-2M22.5 8.5l2-2","#ffcd52","#c77705",2.2);
      if(sky) s.setAttribute("transform","translate(-1 0) scale(.73)");
    }
    if(sky) shape("M8 21a5.5 5.5 0 1 1 1-11a8 8 0 0 1 15 1a5 5 0 1 1 0 10Z",rain||snow?"#b0c7de":"#dae4ea","#516c81").setAttribute("transform",sun?"translate(5 6) scale(.83)":"");
    if(rain) {
      const drops = label.startsWith("雨")?"M10 24l-2 4M17 24l-2 4M24 24l-2 4":
        label.includes("時々")?"M13 24l-2 4M21 24l-2 4":"M17 24l-2 4";
      shape(drops,"none","#166bb1",2.8);
    }
    if(snow) shape("M14 13l5 5m0-5l-5 5M13 15.5h7","none","#17587a");
    if(/雷/.test(label)) shape("M17 10L11 17h5l-1 5 7-8h-5Z","#ffdc5e","#966c10",1.3);
    if(label==="霧") shape("M5 24h18M10 28h17","none","#526979");
    icon.append(svg);
    return icon;
  }
  const renderForecastInfo = (monthKey) => {
    const monthRows = forecasts.filter(r=>r.date.startsWith(monthKey));
    const visible = monthRows.filter(r=>r.date>=tokyoDay());
    const source = element("forecast-source");
    source.hidden = false;
    setText("forecast-jma",say("予報を見る ↗","View forecast ↗"));
    const older = visible.some(r=>Date.now()-Date.parse(r.issuedAt)>DAY);
    const caption = element("forecast-caption");
    caption.classList.toggle("older",older);
    const label = visible.length ? say("気象庁予報を加工","Adapted from JMA") :
      "";
    const period = new Set(visible.map(r=>r.issuedAt)).size===1 ? " · "+published(visible[0]) : "";
    caption.hidden = !visible.length;
    caption.textContent = label+period+(older?say(" · 発表から24時間以上"," · Over 24 hours old"):"");
  };
  const renderDayExtras = key => {
    const weather = element("day-forecasts"), notices = element("day-notices");
    weather.replaceChildren();
    notices.replaceChildren();
    for(const f of dailyWeather(key)) {
      const panel=appendText(weather,"div","","forecast-box");
      const head=appendText(panel,"div","","forecast-heading");
      head.appendChild(weatherArt(f));
      appendText(head,"strong",weatherName(f));
      if(Number.isInteger(f.pop)) appendText(head,"span",say("降水確率 ","Precipitation ")+f.pop+"%","daily-pop");
      if(f.periods?.length) {
        const slots = appendText(panel,"div","","forecast-hours");
        appendText(slots,"span",say("降水確率","Precipitation (JST)"));
        for(const [from,prob] of f.periods) {
          const pair = appendText(slots,"span",from+"–"+(from+6)+say("時 ","h "));
          appendText(pair,"b",prob+"%");
        }
      }
      const labels = [areaName(f)];
      if (f.siteIds.length !== sites.length && scope === "all") labels.unshift(scopeName(f));
      if (forecasts.some(other=>other.date.slice(0,7)===key.slice(0,7) && other.issuedAt!==f.issuedAt)) labels.push(published(f));
      appendText(panel,"small",labels.join(" · "));
    }
    for(const note of dayNotes.filter(n=>n.date===key)) {
      const box=appendText(notices,"div","","notice-box");
      appendText(box,"strong",noteTitle+" · "+localize(siteName(note.siteId)));
      const content=appendText(box,"p","");
      content.textContent=note.text;
    }
    weather.hidden = !weather.childElementCount;
    notices.hidden = !notices.childElementCount;
  };


  const allCalendarDates = [
    ...forecasts.map(r=>r.date), ...dayNotes.map(n=>n.date),
    project.asOf, project.contractEnd,
    ...calendarRanges.flatMap(item=>[item.start,item.end]),
    ...recent.map(item=>item.date), ...upcomingItems.map(item=>item.date),
  ].filter(Boolean).sort();
  const calendarStart = parseDate(allCalendarDates[0]);
  const calendarEnd = parseDate(allCalendarDates.at(-1));
  const months = [];
  for (let cursor = new Date(Date.UTC(calendarStart.getUTCFullYear(),calendarStart.getUTCMonth(),1));
    cursor <= calendarEnd; cursor = new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,1))) months.push(cursor);
  const requestedDate = pageUrl.searchParams.get("day");
  const activeDay = dailyWeather(tokyoDay()).length ? tokyoDay() : project.asOf;
  let selectedDate = /^\d{4}-\d{2}-\d{2}$/.test(requestedDate) && requestedDate>=allCalendarDates[0] &&
    requestedDate<=allCalendarDates.at(-1) && Number.isFinite(+parseDate(requestedDate)) &&
    parseDate(requestedDate).toISOString().startsWith(requestedDate) ? requestedDate : activeDay;
  let selectedMonth = Math.max(0,months.findIndex(month=>month.toISOString().slice(0,7)===selectedDate.slice(0,7)));
  const calendar = element("calendar");
  const calendarPrev = element("calendar-prev");
  const calendarNext = element("calendar-next");
  const daySelect = element("calendar-day-select");
  const agenda = element("calendar-agenda");
  const eventsFor = key => {
    const ranges = calendarRanges.filter(range=>key>=range.start && key<=range.end);
    const actuals = recent.filter(event=>event.date===key).map(event=>({...event,label:event.actual}));
    return [...ranges,...actuals];
  };
  const renderAgenda = () => {
    selectedDate = daySelect.value;
    for(const cell of calendar.querySelectorAll("button[data-date]"))
      cell.setAttribute("aria-pressed",String(cell.dataset.date===selectedDate));
    renderDayExtras(selectedDate);
    agenda.replaceChildren();
    const events = eventsFor(daySelect.value);
    for (const event of events) {
      const row = document.createElement("li");
      const id = event.siteId || "common";
      appendText(row, "span", siteName(id), `site-token ${id}`);
      appendText(row, "span", event.label);
      const state = event.labelStatus ? localize(event.labelStatus) : statusName(event.status);
      if (!(event.status === "planned" && state === ui("planned") && localize(event.label).includes(ui("planned")))) {
        appendText(row, "span", state, "event-state");
      }
      agenda.appendChild(row);
    }
    element("calendar-empty").hidden = events.length>0 || !element("day-forecasts").hidden || !element("day-notices").hidden;
  };
  const renderCalendar = () => {
    const month = months[selectedMonth];
    const year = month.getUTCFullYear();
    const monthIndex = month.getUTCMonth();
    const monthKey = month.toISOString().slice(0,7);
    const days = new Date(Date.UTC(year,monthIndex+1,0)).getUTCDate();
    setText("calendar-month",new Intl.DateTimeFormat(locale,{year:"numeric",month:"long",timeZone:"UTC"}).format(month));
    calendarPrev.disabled = selectedMonth === 0;
    calendarNext.disabled = selectedMonth === months.length-1;
    renderForecastInfo(monthKey);
    calendar.replaceChildren();
    daySelect.replaceChildren();
    const lead = (month.getUTCDay()+6)%7;
    for (let i=0;i<lead;i++) calendar.appendChild(Object.assign(document.createElement("div"),{className:"calendar-day empty"}));
    for (let day=1;day<=days;day++) {
      const key = `${monthKey}-${String(day).padStart(2,"0")}`;
      const cell = document.createElement("button");
      cell.type="button";
      cell.className = "calendar-day";
      cell.dataset.date=key;
      if(key===tokyoDay()) cell.setAttribute("aria-current","date");
      const top=appendText(cell,"span","","day-top");
      appendText(top,"span",String(day),"num");
      const events=eventsFor(key);
      const rows=dailyWeather(key);
      const hasNote=dayNotes.some(n=>n.date===key);
      const descriptions=[formatShort(key)];
      for(const row of rows) {
        const name = scopeName(row)+" "+areaName(row)+" "+weatherName(row);
        descriptions.push(say("予報 ","Forecast ")+name);
        const badge=appendText(top,"span","","day-icon");
        badge.title=name;
        if(rows.length>1) appendText(badge,"small",row.siteIds.map(id=>localize(siteMark(id))).join("/"));
        badge.append(weatherArt(row));
      }
      const marks = appendText(cell,"span","","calendar-marks");
      for (const id of new Set(events.map(event=>event.siteId || "common"))) {
        const badge = appendText(marks,"span",siteMark(id),"site-token "+id);
        badge.title=localize(siteName(id));
        descriptions.push(badge.title);
      }
      if(hasNote) {
        appendText(marks,"span","","day-note").title=noteTitle;
        descriptions.push(noteTitle);
      }
      cell.setAttribute("aria-label",descriptions.join(" · "));
      cell.setAttribute("aria-controls","day-forecasts day-notices calendar-agenda");
      cell.addEventListener("click",()=>{
        daySelect.value=key;
        daySelect.dispatchEvent(new Event("change",{bubbles:true}));
      });
      calendar.appendChild(cell);

      const option = appendText(daySelect,"option",formatShort(key));
      option.value = key;
    }
    for (let i=0;i<(7-(lead+days)%7)%7;i++) calendar.appendChild(Object.assign(document.createElement("div"),{className:"calendar-day empty"}));
    daySelect.value = selectedDate.startsWith(monthKey) ? selectedDate :
      activeDay.startsWith(monthKey) ? activeDay :
      [...daySelect.options].find(option=>eventsFor(option.value).length)?.value || `${monthKey}-01`;
    renderAgenda();
  };
  daySelect.addEventListener("change",()=>{
    renderAgenda();
    if (location.protocol.startsWith("http")) {
      pageUrl.hash = location.hash;
      pageUrl.searchParams.set("day", selectedDate);
      history.replaceState(null,"",pageUrl);
      for(const link of document.querySelectorAll("#site-filters a, #gallery-filters a")) {
        const target = new URL(link.href);
        target.searchParams.set("day",selectedDate);
        link.href=target.href;
      }
    }
  });
  calendarPrev.addEventListener("click",()=>{if(selectedMonth>0){selectedMonth--;renderCalendar();}});
  calendarNext.addEventListener("click",()=>{if(selectedMonth<months.length-1){selectedMonth++;renderCalendar();}});
  renderCalendar();
  let lastTokyoDay = tokyoDay();
  const updateForNewDay = () => {
    if (lastTokyoDay !== tokyoDay()) {
      lastTokyoDay = tokyoDay();
      renderCalendar();
    }
  };
  window.addEventListener("pageshow", updateForNewDay);
  document.addEventListener("visibilitychange",updateForNewDay);
  window.setInterval(updateForNewDay,60000);

  const recentLog = element("recent-log");
  recent.forEach(item => {
    const row = document.createElement("div");
    row.className = "log-item";
    appendText(row, "div", formatShort(item.date), "log-date");
    const pin = document.createElement("div");
    pin.className = `log-pin ${item.status}`;
    pin.setAttribute("role", "img");
    pin.setAttribute("aria-label", statusName(item.status));
    const body = document.createElement("div");
    body.className = "log-body";
    appendText(body, "strong", localize(siteName(item.siteId)) + " · " + localize(item.actual || ui("noRecord")));
    if (item.weather) appendText(body, "small", say("天候　","Weather · ") + localize(item.weather));
    row.append(pin, body);
    recentLog.appendChild(row);
  });
  if (!recent.length) appendText(recentLog, "p", ui("noRecentActuals"), "empty-state");

  const upcomingLog = element("upcoming-log");
  if (upcomingItems.length) {
    upcomingItems.forEach(item => {
      const row = document.createElement("div");
      row.className = "upcoming-item";
      const dates = rangeText(item.date, item.end);
      appendText(row, "div", dates, "upcoming-date");
      const body = document.createElement("div");
      appendText(body, "strong", localize(siteName(item.siteId)) + " · " + localize(item.work));
      if (item.note) appendText(body, "small", item.note);
      row.appendChild(body);
      upcomingLog.appendChild(row);
    });
  } else {
    element("upcoming-section")?.setAttribute("hidden", "");
  }

  const materialsList = element("materials-list");
  if (materialItems.length) {
    materialItems.forEach(item => {
      const card = document.createElement("details");
      card.className = "material-card";

      const summary = document.createElement("summary");
      const heading = document.createElement("span");
      heading.className = "material-heading";
      appendText(heading, "span", item.category, "material-category");
      appendText(heading, "strong", item.name);
      const state = appendText(summary, "span", item.reviewStatus === "reviewed" ? ui("reviewed") : ui("needsReview"), `material-state ${item.reviewStatus}`);
      state.setAttribute("aria-label", ui("summaryState", { state: state.textContent }));
      if (item.reviewStatus === "reviewed") state.remove();
      summary.prepend(heading);

      const body = document.createElement("div");
      body.className = "material-body";

      appendText(body,"p",ui("materialsCaption"),"material-reminder");
      const purpose = document.createElement("section");
      appendText(purpose, "h3", ui("purpose"));
      appendText(purpose, "p", item.purpose);

      const usage = document.createElement("section");
      appendText(usage, "h3", ui("fieldUse"));
      appendText(usage, "p", item.usageSummary);

      const checks = document.createElement("section");
      appendText(checks, "h3", ui("checksBeforeUse"));
      const checkList = document.createElement("ul");
      (Array.isArray(item.keyChecks) ? item.keyChecks : []).forEach(check => appendText(checkList, "li", check));
      checks.appendChild(checkList);

      const source = document.createElement("div");
      source.className = "material-source";
      const sourceCopy = document.createElement("p");
      appendText(sourceCopy, "strong", item.sourceTitle);
      appendText(sourceCopy, "small", localize(item.sourceVersion));
      const links = document.createElement("div");
      links.className = "material-links";
      const appendDocumentLink = (href, label) => {
        if (!href) return;
        const link = document.createElement("a");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = label;
        links.appendChild(link);
      };
      appendDocumentLink(item.catalogPath, ui("viewCatalog"));
      appendDocumentLink(item.safetyPath, ui("viewSds"));
      source.append(sourceCopy, links);
      body.append(purpose, usage, checks, source);
      card.append(summary, body);
      materialsList.appendChild(card);
    });
  } else {
    element("materials-section")?.setAttribute("hidden", "");
  }

  const calendarCard = document.querySelector(".calendar-card");
  const logCard = document.querySelector(".log-card");
  const syncLogHeight = () => {
    if (!calendarCard || !logCard) return;
    if (window.matchMedia("(min-width: 901px)").matches) {
      logCard.style.height = `${Math.round(calendarCard.getBoundingClientRect().height)}px`;
    } else {
      logCard.style.removeProperty("height");
    }
  };
  syncLogHeight();
  if ("ResizeObserver" in window && calendarCard) new ResizeObserver(syncLogHeight).observe(calendarCard);
  window.addEventListener("resize", syncLogHeight);

  const gallery = element("gallery");
  const dialog = element("gallery-dialog");
  if (!galleryItems.length) {
    const empty = element("gallery-empty");
    empty.textContent = scope === "all"
      ? ui("noGalleryPhotos")
      : ui("noSiteGalleryPhotos", { site: localize(siteName(scope)) });
    empty.hidden = false;
    dialog?.remove();
    return;
  }
  gallery.hidden = false;
  const galleryMain = element("gallery-main");
  const mainImage = element("gallery-main-image");
  const galleryTabs = element("gallery-tabs");
  let selectedPhoto = 0;

  const captions = galleryItems.map(item => {
    const photoSite = sites.find(site => site.id === item.siteId);
    const fullTitle = localize(item.title);
    const name = localize(photoSite?.shortName);
    const prefixLength = name && fullTitle.startsWith(name) && /^[・:：·]/.test(fullTitle.slice(name.length).trimStart())
      ? name.length : 0;
    const title = prefixLength ? fullTitle.slice(prefixLength).replace(/^\s*[・:：·]\s*/, "") : fullTitle;
    const phase = localize(item.phase) || "";
    const sameLabel = phase.toLowerCase() === title.toLowerCase();
    return { date: formatDate(item.date), site: name, phase: sameLabel ? "" : phase, title };
  });

  const caption = element("gallery-caption");
  for (const { date, site, phase, title } of captions) {
    const meta = document.createElement("div");
    meta.className = "gallery-meta";
    meta.setAttribute("aria-hidden", "true");
    appendText(meta, "time", date);
    if (site) appendText(meta, "span", site);
    if (phase) appendText(meta, "span", phase);
    caption.appendChild(meta);
    appendText(caption, "h3", title).setAttribute("aria-hidden", "true");
  }

  const fillPhotoText = prefix => {
    const { date, site, phase, title } = captions[selectedPhoto];
    setText(prefix + "-date", date);
    setText(prefix + "-site", site);
    setText(prefix + "-phase", phase);
    setText(prefix + "-title", title);
    element(prefix + "-site").hidden = !site;
    element(prefix + "-phase").hidden = !phase;
  };
  const openPhoto = () => {
    const item = galleryItems[selectedPhoto];
    element("dialog-image").src = item.image;
    element("dialog-image").alt = localize(item.alt);
    fillPhotoText("dialog");
    setText("dialog-description", item.description);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  // Move only the thumbnail viewport, never the document or its calendar.
  const revealPhoto = () => {
    const button = galleryTabs.children[selectedPhoto];
    if (!button) return;
    const viewport = galleryTabs.getBoundingClientRect();
    const tile = button.getBoundingClientRect();
    const shift = (start, end, length) => start < 0 ? Math.floor(start) : Math.max(0, Math.ceil(end - length));
    galleryTabs.scrollBy({
      left: shift(tile.left - viewport.left, tile.right - viewport.left, galleryTabs.clientWidth),
      top: shift(tile.top - viewport.top, tile.bottom - viewport.top, galleryTabs.clientHeight),
      behavior: "instant"
    });
  };
  const selectPhoto = (index, reveal = true) => {
    const previous = galleryTabs.children[selectedPhoto];
    previous.setAttribute("aria-pressed", "false");
    previous.tabIndex = -1;
    selectedPhoto = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[selectedPhoto];
    mainImage.src = item.image;
    mainImage.alt = localize(item.alt);
    setText("gallery-counter", `${String(selectedPhoto + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`);
    fillPhotoText("gallery");
    galleryMain.setAttribute("aria-label", ui("openPhotoNamed", { title: localize(item.title) }));
    const current = galleryTabs.children[selectedPhoto];
    current.setAttribute("aria-pressed", "true");
    current.tabIndex = 0;
    if (reveal) revealPhoto();
  };

  // Fetch only thumbnails near the visible rows, even on long projects.
  const thumbnails = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      image.src = image.dataset.src;
      thumbnails.unobserve(image);
    }
  }, {root:galleryTabs, rootMargin:"160px"}) : null;

  galleryItems.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-tab";
    button.tabIndex = -1;
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "photo-stage");
    button.setAttribute("aria-label", ui("photoTabLabel", { date: formatDate(item.date), title: localize(item.title) }));
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    if (thumbnails) {
      image.dataset.src = item.image;
      thumbnails.observe(image);
    } else {
      image.src = item.image;
    }
    image.decoding = "async";
    const copy = document.createElement("span");
    appendText(copy, "time", item.date.slice(5).replace("-", "/"));
    appendText(copy, "strong", siteName(item.siteId));
    button.append(image, copy);
    button.addEventListener("click", () => selectPhoto(index));
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      button.addEventListener("pointermove", event => {
        if (event.pointerType === "mouse" && (event.movementX || event.movementY) &&
            index !== selectedPhoto && !galleryTabs.contains(document.activeElement)) selectPhoto(index, false);
      });
    }
    galleryTabs.appendChild(button);
  });

  selectPhoto(0);
  const syncPhotoStrip = () => {
    const hint = element("gallery-hint");
    if (hint) {
      const horizontal = galleryTabs.scrollWidth > galleryTabs.clientWidth + 1;
      hint.hidden = !horizontal && galleryTabs.scrollHeight <= galleryTabs.clientHeight + 1;
      hint.textContent = horizontal ? say("左右にスクロール ↔", "Scroll sideways ↔")
                                    : say("上下にスクロール ↕", "Scroll vertically ↕");
    }
    revealPhoto();
  };
  syncPhotoStrip();
  if ("ResizeObserver" in window) new ResizeObserver(syncPhotoStrip).observe(galleryTabs);
  else window.addEventListener("resize", syncPhotoStrip);
  for (const id of ["gallery-prev", "gallery-next"]) element(id).disabled = galleryItems.length === 1;
  galleryMain.addEventListener("click", openPhoto);
  element("photo-zoom").addEventListener("click", openPhoto);
  element("gallery-prev").addEventListener("click", () => selectPhoto(selectedPhoto - 1));
  element("gallery-next").addEventListener("click", () => selectPhoto(selectedPhoto + 1));
  gallery.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    selectPhoto(selectedPhoto + (event.key === "ArrowLeft" ? -1 : 1));
    if (galleryTabs.contains(event.target)) galleryTabs.children[selectedPhoto].focus({preventScroll:true});
  });
  element("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
})();
