// 日本全国の都道府県名（日本語・ひらがな・ローマ字）を正確な英語クエリに変換するマップ
const searchCorrectionMap = {
    // 北海道・東北
    "北海道": "Hokkaido, Japan", "ほっかいどう": "Hokkaido, Japan", "hokkaido": "Hokkaido, Japan",
    "青森": "Aomori, Japan", "青森県": "Aomori, Japan", "あおもり": "Aomori, Japan", "aomori": "Aomori, Japan",
    "岩手": "Iwate, Japan", "岩手県": "Iwate, Japan", "いわて": "Iwate, Japan", "iwate": "Iwate, Japan",
    "宮城": "Miyagi, Japan", "宮城県": "Miyagi, Japan", "みやぎ": "Miyagi, Japan", "miyagi": "Miyagi, Japan",
    "秋田": "Akita, Japan", "秋田県": "Akita, Japan", "あきた": "Akita, Japan", "akita": "Akita, Japan",
    "山形": "Yamagata, Japan", "山形県": "Yamagata, Japan", "やまがた": "Yamagata, Japan", "yamagata": "Yamagata, Japan",
    "福島": "Fukushima, Japan", "福島県": "Fukushima, Japan", "ふくしま": "Fukushima, Japan", "fukushima": "Fukushima, Japan",

    // 関東
    "茨城": "Ibaraki, Japan", "茨城県": "Ibaraki, Japan", "いばらき": "Ibaraki, Japan", "ibaraki": "Ibaraki, Japan",
    "栃木": "Tochigi, Japan", "栃木県": "Tochigi, Japan", "とちぎ": "Tochigi, Japan", "tochigi": "Tochigi, Japan",
    "群馬": "Gunma, Japan", "群馬県": "Gunma, Japan", "ぐんま": "Gunma, Japan", "gunma": "Gunma, Japan",
    "埼玉": "Saitama, Japan", "埼玉県": "Saitama, Japan", "さいたま": "Saitama, Japan", "saitama": "Saitama, Japan",
    "千葉": "Chiba, Japan", "千葉県": "Chiba, Japan", "ちば": "Chiba, Japan", "chiba": "Chiba, Japan",
    "東京": "Tokyo, Japan", "東京都": "Tokyo, Japan", "とうきょう": "Tokyo, Japan", "tokyo": "Tokyo, Japan",
    "神奈川": "Kanagawa, Japan", "神奈川県": "Kanagawa, Japan", "かながわ": "Kanagawa, Japan", "kanagawa": "Kanagawa, Japan",

    // 甲信越・北陸
    "新潟": "Niigata, Japan", "新潟県": "Niigata, Japan", "にいがた": "Niigata, Japan", "niigata": "Niigata, Japan",
    "富山": "Toyama, Japan", "富山県": "Toyama, Japan", "とやま": "Toyama, Japan", "toyama": "Toyama, Japan",
    "石川": "Ishikawa, Japan", "石川県": "Ishikawa, Japan", "いしかわ": "Ishikawa, Japan", "ishikawa": "Ishikawa, Japan",
    "福井": "Fukui, Japan", "福井県": "Fukui, Japan", "ふくい": "Fukui, Japan", "fukui": "Fukui, Japan",
    "山梨": "Yamanashi, Japan", "山梨県": "Yamanashi, Japan", "やまなし": "Yamanashi, Japan", "yamanashi": "Yamanashi, Japan",
    "長野": "Nagano, Japan", "長野県": "Nagano, Japan", "ながの": "Nagano, Japan", "nagano": "Nagano, Japan",

    // 東海
    "岐阜": "Gifu, Japan", "岐阜県": "Gifu, Japan", "ぎふ": "Gifu, Japan", "gifu": "Gifu, Japan",
    "静岡": "Shizuoka, Japan", "静岡県": "Shizuoka, Japan", "しずおか": "Shizuoka, Japan", "shizuoka": "Shizuoka, Japan",
    "愛知": "Aichi, Japan", "愛知県": "Aichi, Japan", "あいち": "Aichi, Japan", "aichi": "Aichi, Japan",
    "三重": "Mie, Japan", "三重県": "Mie, Japan", "みえ": "Mie, Japan", "mie": "Mie, Japan",

    // 関西
    "滋賀": "Shiga, Japan", "滋賀県": "Shiga, Japan", "しが": "Shiga, Japan", "shiga": "Shiga, Japan",
    "京都": "Kyoto, Japan", "京都府": "Kyoto, Japan", "きょうと": "Kyoto, Japan", "kyoto": "Kyoto, Japan",
    "大阪": "Osaka, Japan", "大阪府": "Osaka, Japan", "おおさか": "Osaka, Japan", "osaka": "Osaka, Japan",
    "兵庫": "Hyogo, Japan", "兵庫県": "Hyogo, Japan", "ひょうご": "Hyogo, Japan", "hyogo": "Hyogo, Japan",
    "奈良": "Nara, Japan", "奈良県": "Nara, Japan", "なら": "Nara, Japan", "nara": "Nara, Japan",
    "和歌山": "Wakayama, Japan", "和歌山県": "Wakayama, Japan", "わかやま": "Wakayama, Japan", "wakayama": "Wakayama, Japan",

    // 中国
    "鳥取": "Tottori, Japan", "鳥取県": "Tottori, Japan", "とっとり": "Tottori, Japan", "tottori": "Tottori, Japan",
    "島根": "Shimane, Japan", "島根県": "Shimane, Japan", "しまね": "Shimane, Japan", "shimane": "Shimane, Japan",
    "岡山": "Okayama, Japan", "岡山県": "Okayama, Japan", "おかやま": "Okayama, Japan", "okayama": "Okayama, Japan",
    "広島": "Hiroshima, Japan", "広島県": "Hiroshima, Japan", "ひろしま": "Hiroshima, Japan", "hiroshima": "Hiroshima, Japan",
    "山口": "Yamaguchi, Japan", "山口県": "Yamaguchi, Japan", "やまぐち": "Yamaguchi, Japan", "yamaguchi": "Yamaguchi, Japan",

    // 四国
    "徳島": "Tokushima, Japan", "徳島県": "Tokushima, Japan", "とくしま": "Tokushima, Japan", "tokushima": "Tokushima, Japan",
    "香川": "Kagawa, Japan", "香川県": "Kagawa, Japan", "かがわ": "Kagawa, Japan", "kagawa": "Kagawa, Japan",
    "愛媛": "Ehime, Japan", "愛媛県": "Ehime, Japan", "えひめ": "Ehime, Japan", "ehime": "Ehime, Japan",
    "高知": "Kochi, Japan", "高知県": "Kochi, Japan", "こうち": "Kochi, Japan", "kochi": "Kochi, Japan",

    // 九州・沖縄
    "福岡": "Fukuoka, Japan", "福岡県": "Fukuoka, Japan", "ふくおか": "Fukuoka, Japan", "fukuoka": "Fukuoka, Japan",
    "佐賀": "Saga, Japan", "佐賀県": "Saga, Japan", "さが": "Saga, Japan", "saga": "Saga, Japan",
    "長崎": "Nagasaki, Japan", "長崎県": "Nagasaki, Japan", "ながさき": "Nagasaki, Japan", "nagasaki": "Nagasaki, Japan",
    "熊本": "Kumamoto, Japan", "熊本県": "Kumamoto, Japan", "くまもと": "Kumamoto, Japan", "kumamoto": "Kumamoto, Japan",
    "大分": "Oita, Japan", "大分県": "Oita, Japan", "おおいた": "Oita, Japan", "oita": "Oita, Japan",
    "宮崎": "Miyazaki, Japan", "宮崎県": "Miyazaki, Japan", "みやざき": "Miyazaki, Japan", "miyazaki": "Miyazaki, Japan",
    "鹿児島": "Kagoshima, Japan", "鹿児島県": "Kagoshima, Japan", "かごしま": "Kagoshima, Japan", "kagoshima": "Kagoshima, Japan",
    "沖縄": "Okinawa, Japan", "沖縄県": "Okinawa, Japan", "おきなわ": "Okinawa, Japan", "okinawa": "Okinawa, Japan"
};

// 英語名から日本語名への完全対応マップ
const cityNameMap = {
    "hokkaido": "北海道",
    "aomori": "青森県",
    "iwate": "岩手県",
    "miyagi": "宮城県",
    "akita": "秋田県",
    "yamagata": "山形県",
    "fukushima": "福島県",
    "ibaraki": "茨城県",
    "tochigi": "栃木県",
    "gunma": "群馬県",
    "saitama": "埼玉県",
    "chiba": "千葉県",
    "tokyo": "東京都",
    "kanagawa": "神奈川県",
    "niigata": "新潟県",
    "toyama": "富山県",
    "ishikawa": "石川県",
    "fukui": "福井県",
    "yamanashi": "山梨県",
    "nagano": "長野県",
    "gifu": "岐阜県",
    "shizuoka": "静岡県",
    "aichi": "愛知県",
    "mie": "三重県",
    "shiga": "滋賀県",
    "kyoto": "京都府",
    "osaka": "大阪府",
    "hyogo": "兵庫県",
    "nara": "奈良県",
    "wakayama": "和歌山県",
    "tottori": "鳥取県",
    "shimane": "島根県",
    "okayama": "岡山県",
    "hiroshima": "広島県",
    "yamaguchi": "山口県",
    "tokushima": "徳島県",
    "kagawa": "香川県",
    "ehime": "愛媛県",
    "kochi": "高知県",
    "fukuoka": "福岡県",
    "saga": "佐賀県",
    "nagasaki": "長崎県",
    "kumamoto": "熊本県",
    "oita": "大分県",
    "miyazaki": "宮崎県",
    "kagoshima": "鹿児島県",
    "okinawa": "沖縄県"
};

// 地方ブロック定義（大きく押しやすい地図ブロック用）
const regionBlocks = [
    { name: "北海道", x: 300, y: 12, w: 102, h: 52 },
    { name: "東北",   x: 295, y: 68, w: 82,  h: 72 },
    { name: "関東",   x: 282, y: 144, w: 88, h: 56 },
    { name: "中部",   x: 212, y: 112, w: 66, h: 88 },
    { name: "近畿",   x: 152, y: 144, w: 56, h: 66 },
    { name: "中国",   x: 84,  y: 144, w: 64, h: 40 },
    { name: "四国",   x: 92,  y: 190, w: 56, h: 34 },
    { name: "九州・沖縄", x: 16, y: 168, w: 64, h: 82 }
];

// 47都道府県マスター
const prefecturesMaster = [
    { label: "北海道", kana: "ほっかいどう", romaji: "Hokkaido", region: "北海道" },

    { label: "青森県", kana: "あおもり", romaji: "Aomori", region: "東北" },
    { label: "岩手県", kana: "いわて", romaji: "Iwate", region: "東北" },
    { label: "宮城県", kana: "みやぎ", romaji: "Miyagi", region: "東北" },
    { label: "秋田県", kana: "あきた", romaji: "Akita", region: "東北" },
    { label: "山形県", kana: "やまがた", romaji: "Yamagata", region: "東北" },
    { label: "福島県", kana: "ふくしま", romaji: "Fukushima", region: "東北" },

    { label: "茨城県", kana: "いばらき", romaji: "Ibaraki", region: "関東" },
    { label: "栃木県", kana: "とちぎ", romaji: "Tochigi", region: "関東" },
    { label: "群馬県", kana: "ぐんま", romaji: "Gunma", region: "関東" },
    { label: "埼玉県", kana: "さいたま", romaji: "Saitama", region: "関東" },
    { label: "千葉県", kana: "ちば", romaji: "Chiba", region: "関東" },
    { label: "東京都", kana: "とうきょう", romaji: "Tokyo", region: "関東" },
    { label: "神奈川県", kana: "かながわ", romaji: "Kanagawa", region: "関東" },

    { label: "新潟県", kana: "にいがた", romaji: "Niigata", region: "中部" },
    { label: "富山県", kana: "とやま", romaji: "Toyama", region: "中部" },
    { label: "石川県", kana: "いしかわ", romaji: "Ishikawa", region: "中部" },
    { label: "福井県", kana: "ふくい", romaji: "Fukui", region: "中部" },
    { label: "山梨県", kana: "やまなし", romaji: "Yamanashi", region: "中部" },
    { label: "長野県", kana: "ながの", romaji: "Nagano", region: "中部" },
    { label: "岐阜県", kana: "ぎふ", romaji: "Gifu", region: "中部" },
    { label: "静岡県", kana: "しずおか", romaji: "Shizuoka", region: "中部" },
    { label: "愛知県", kana: "あいち", romaji: "Aichi", region: "中部" },

    { label: "三重県", kana: "みえ", romaji: "Mie", region: "近畿" },
    { label: "滋賀県", kana: "しが", romaji: "Shiga", region: "近畿" },
    { label: "京都府", kana: "きょうと", romaji: "Kyoto", region: "近畿" },
    { label: "大阪府", kana: "おおさか", romaji: "Osaka", region: "近畿" },
    { label: "兵庫県", kana: "ひょうご", romaji: "Hyogo", region: "近畿" },
    { label: "奈良県", kana: "なら", romaji: "Nara", region: "近畿" },
    { label: "和歌山県", kana: "わかやま", romaji: "Wakayama", region: "近畿" },

    { label: "鳥取県", kana: "とっとり", romaji: "Tottori", region: "中国" },
    { label: "島根県", kana: "しまね", romaji: "Shimane", region: "中国" },
    { label: "岡山県", kana: "おかやま", romaji: "Okayama", region: "中国" },
    { label: "広島県", kana: "ひろしま", romaji: "Hiroshima", region: "中国" },
    { label: "山口県", kana: "やまぐち", romaji: "Yamaguchi", region: "中国" },

    { label: "徳島県", kana: "とくしま", romaji: "Tokushima", region: "四国" },
    { label: "香川県", kana: "かがわ", romaji: "Kagawa", region: "四国" },
    { label: "愛媛県", kana: "えひめ", romaji: "Ehime", region: "四国" },
    { label: "高知県", kana: "こうち", romaji: "Kochi", region: "四国" },

    { label: "福岡県", kana: "ふくおか", romaji: "Fukuoka", region: "九州・沖縄" },
    { label: "佐賀県", kana: "さが", romaji: "Saga", region: "九州・沖縄" },
    { label: "長崎県", kana: "ながさき", romaji: "Nagasaki", region: "九州・沖縄" },
    { label: "熊本県", kana: "くまもと", romaji: "Kumamoto", region: "九州・沖縄" },
    { label: "大分県", kana: "おおいた", romaji: "Oita", region: "九州・沖縄" },
    { label: "宮崎県", kana: "みやざき", romaji: "Miyazaki", region: "九州・沖縄" },
    { label: "鹿児島県", kana: "かごしま", romaji: "Kagoshima", region: "九州・沖縄" },
    { label: "沖縄県", kana: "おきなわ", romaji: "Okinawa", region: "九州・沖縄" }
];

const regions = ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州・沖縄"];
const MAX_HISTORY = 5;
let activeSuggestionIndex = -1;
let currentRegion = "四国";
let selectedPrefecture = "";
let currentSelectorMode = "map";

// ヘルプボタンで注意書きを表示・非表示
function toggleHelpNote() {
    const noteEl = document.getElementById("help-note");
    const helpBtn = document.getElementById("help-btn");
    if (!noteEl || !helpBtn) return;

    const isOpen = noteEl.classList.toggle("is-open");
    helpBtn.setAttribute("aria-expanded", String(isOpen));
}

// 地図選択モードとプルダウン・一覧選択モードの切り替え
function switchSelectorMode(mode) {
    currentSelectorMode = mode;
    const mapPane = document.getElementById("map-pane");
    const dropdownPane = document.getElementById("dropdown-pane");
    const mapBtn = document.getElementById("mode-map-btn");
    const dropdownBtn = document.getElementById("mode-dropdown-btn");

    if (mode === "map") {
        mapPane.style.display = "block";
        dropdownPane.classList.remove("is-active");
        mapBtn.classList.add("active");
        dropdownBtn.classList.remove("active");
    } else {
        mapPane.style.display = "none";
        dropdownPane.classList.add("is-active");
        mapBtn.classList.remove("active");
        dropdownBtn.classList.add("active");
    }
}

function showWeatherCardArea() {
    const placeholder = document.getElementById("result-placeholder");
    const weatherDiv = document.getElementById("weather");
    if (placeholder) placeholder.style.display = "none";
    if (weatherDiv) weatherDiv.style.display = "block";
}

function hideWeatherCardArea() {
    const placeholder = document.getElementById("result-placeholder");
    const weatherDiv = document.getElementById("weather");
    if (weatherDiv) {
        weatherDiv.innerHTML = "";
        weatherDiv.className = "";
        weatherDiv.style.display = "none";
    }
    if (placeholder) placeholder.style.display = "block";
}

function isAllowedJapanLocation(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return false;

    const lower = trimmed.toLowerCase();

    if (searchCorrectionMap[trimmed] || searchCorrectionMap[lower]) {
        return true;
    }

    const japanSuffixMatch = trimmed.match(/^(.+?),\s*japan$/i);
    if (japanSuffixMatch) {
        const cityPart = japanSuffixMatch[1].trim();
        const lowerCityPart = cityPart.toLowerCase();
        if (searchCorrectionMap[cityPart] || searchCorrectionMap[lowerCityPart] || cityNameMap[lowerCityPart]) {
            return true;
        }
        if (/^[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]{2,}$/.test(cityPart)) {
            return true;
        }
        if (/^[a-zA-Z][a-zA-Z\s\-]{1,}$/.test(cityPart)) {
            return true;
        }
    }

    if (cityNameMap[lower]) {
        return true;
    }

    if (/^[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]{2,}(都|道|府|県|市|区|町|村)$/.test(trimmed)) {
        return true;
    }

    return false;
}

function isJapanResponse(data) {
    const country = (data?.location?.country || "").toLowerCase();
    return country === "japan" || country === "日本";
}

function initMouseSelectors() {
    renderJapanRegionMap();
    initPrefectureSelect();
    selectRegion(currentRegion);
    switchSelectorMode(currentSelectorMode);
}

// 地方ごとの大きな日本地図を描画
function renderJapanRegionMap() {
    const svg = document.getElementById("japan-region-map");
    const hoverStatus = document.getElementById("map-hover-status");
    if (!svg) return;

    svg.innerHTML = "";

    regionBlocks.forEach(reg => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", "region-group" + (reg.name === currentRegion ? " is-selected" : ""));
        g.setAttribute("data-region", reg.name);

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", reg.x);
        rect.setAttribute("y", reg.y);
        rect.setAttribute("width", reg.w);
        rect.setAttribute("height", reg.h);
        rect.setAttribute("rx", 8);
        rect.setAttribute("class", "region-shape" + (reg.name === currentRegion ? " is-selected" : ""));

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", reg.x + reg.w / 2);
        text.setAttribute("y", reg.y + reg.h / 2 + 4.5);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("class", "region-label-text");
        text.textContent = reg.name;

        rect.addEventListener("mouseenter", () => {
            if (hoverStatus) {
                hoverStatus.textContent = `地方候補：${reg.name}（クリックで都道府県を表示）`;
            }
        });

        rect.addEventListener("mouseleave", () => {
            if (hoverStatus) {
                hoverStatus.textContent = selectedPrefecture
                    ? `選択中：${selectedPrefecture}`
                    : `選択中の地方：${currentRegion}`;
            }
        });

        rect.addEventListener("click", () => {
            selectRegion(reg.name);
        });

        g.appendChild(rect);
        g.appendChild(text);
        svg.appendChild(g);
    });
}

// 地方が選ばれたら、地図の選択状態と都道府県ボタン一覧を更新
function selectRegion(regionName) {
    currentRegion = regionName;

    document.querySelectorAll(".region-group").forEach(group => {
        const isMatch = group.getAttribute("data-region") === regionName;
        group.classList.toggle("is-selected", isMatch);
        const shape = group.querySelector(".region-shape");
        if (shape) shape.classList.toggle("is-selected", isMatch);
    });

    const drawerTitle = document.getElementById("map-drawer-title");
    if (drawerTitle) {
        drawerTitle.textContent = `📍 ${regionName}の都道府県を選択`;
    }

    renderRegionTabs();
    renderPrefectureButtonsInto("map-pref-buttons", regionName);
    renderPrefectureButtonsInto("region-pref-buttons", regionName);

    const hoverStatus = document.getElementById("map-hover-status");
    if (hoverStatus && !selectedPrefecture) {
        hoverStatus.textContent = `選択中の地方：${regionName}`;
    }
}

function renderPrefectureButtonsInto(containerId, regionName) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";
    const targetPrefs = prefecturesMaster.filter(p => p.region === regionName);

    targetPrefs.forEach(pref => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pref-quick-btn" + (pref.label === selectedPrefecture ? " is-selected" : "");
        btn.textContent = pref.label;
        btn.onclick = () => {
            selectPrefectureAndFetch(pref.label);
        };
        container.appendChild(btn);
    });
}

function initPrefectureSelect() {
    const select = document.getElementById("pref-select");
    if (!select) return;

    prefecturesMaster.forEach(pref => {
        const option = document.createElement("option");
        option.value = pref.label;
        option.textContent = `${pref.label}（${pref.region}）`;
        select.appendChild(option);
    });

    select.addEventListener("change", () => {
        if (select.value) {
            selectPrefectureAndFetch(select.value);
        }
    });
}

function renderRegionTabs() {
    const tabsEl = document.getElementById("region-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = "";
    regions.forEach(region => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "region-btn" + (region === currentRegion ? " active" : "");
        btn.textContent = region;
        btn.onclick = () => {
            selectRegion(region);
        };
        tabsEl.appendChild(btn);
    });
}

function highlightSelectedPrefecture() {
    const select = document.getElementById("pref-select");
    if (select) {
        select.value = selectedPrefecture || "";
    }

    const hoverStatus = document.getElementById("map-hover-status");
    if (hoverStatus && selectedPrefecture) {
        hoverStatus.textContent = `選択中：${selectedPrefecture}`;
    }

    renderPrefectureButtonsInto("map-pref-buttons", currentRegion);
    renderPrefectureButtonsInto("region-pref-buttons", currentRegion);
}

function selectPrefectureAndFetch(prefLabel) {
    const matched = prefecturesMaster.find(p => p.label === prefLabel);
    if (!matched) return;

    selectedPrefecture = matched.label;
    selectRegion(matched.region);
    highlightSelectedPrefecture();

    const cityInput = document.getElementById("city");
    if (cityInput) {
        cityInput.value = matched.label;
    }

    getWeather(matched.label);
}

document.addEventListener("DOMContentLoaded", () => {
    const cityInput = document.getElementById("city");
    const suggestionsEl = document.getElementById("suggestions");

    initMouseSelectors();

    cityInput.addEventListener("input", () => {
        activeSuggestionIndex = -1;
        renderSuggestions(cityInput.value.trim());
    });

    cityInput.addEventListener("focus", () => {
        if (cityInput.value.trim()) {
            renderSuggestions(cityInput.value.trim());
        }
    });

    cityInput.addEventListener("keydown", function(event) {
        const items = suggestionsEl.querySelectorAll(".suggestion-item");
        const isOpen = suggestionsEl.style.display === "block" && items.length > 0;

        if (event.key === "ArrowDown" && isOpen) {
            event.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
            updateActiveSuggestion(items);
        } else if (event.key === "ArrowUp" && isOpen) {
            event.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
            updateActiveSuggestion(items);
        } else if (event.key === "Enter") {
            if (isOpen && activeSuggestionIndex >= 0) {
                event.preventDefault();
                items[activeSuggestionIndex].click();
            } else {
                hideSuggestions();
                getWeather();
            }
        } else if (event.key === "Escape") {
            hideSuggestions();
        }
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".input-wrapper")) {
            hideSuggestions();
        }
    });

    renderHistory();
});

function hideSuggestions() {
    const suggestionsEl = document.getElementById("suggestions");
    suggestionsEl.style.display = "none";
    suggestionsEl.innerHTML = "";
    activeSuggestionIndex = -1;
}

function updateActiveSuggestion(items) {
    items.forEach((item, idx) => {
        if (idx === activeSuggestionIndex) {
            item.classList.add("active");
            item.scrollIntoView({ block: "nearest" });
        } else {
            item.classList.remove("active");
        }
    });
}

function renderSuggestions(keyword) {
    const suggestionsEl = document.getElementById("suggestions");

    if (!keyword) {
        hideSuggestions();
        return;
    }

    const lowerKeyword = keyword.toLowerCase();
    const matches = prefecturesMaster.filter(pref =>
        pref.label.toLowerCase().includes(lowerKeyword) ||
        pref.kana.includes(keyword) ||
        pref.romaji.toLowerCase().includes(lowerKeyword)
    ).slice(0, 6);

    if (matches.length === 0) {
        hideSuggestions();
        return;
    }

    suggestionsEl.innerHTML = "";
    matches.forEach(pref => {
        const li = document.createElement("li");
        li.className = "suggestion-item";
        li.innerHTML = `
            <span>${pref.label}</span>
            <span class="suggestion-sub">${pref.romaji}</span>
        `;
        li.onclick = () => {
            selectPrefectureAndFetch(pref.label);
            hideSuggestions();
        };
        suggestionsEl.appendChild(li);
    });

    suggestionsEl.style.display = "block";
}

function getWeatherThemeClass(conditionText) {
    const text = conditionText ? conditionText.toLowerCase() : "";

    if (text.includes("晴") || text.includes("快晴") || text.includes("sunny") || text.includes("clear")) {
        return "weather-sunny";
    } 
    if (text.includes("雨") || text.includes("rain") || text.includes("drizzle") || text.includes("しぐれ") || text.includes("シャワー")) {
        return "weather-rainy";
    } 
    if (text.includes("雪") || text.includes("snow") || text.includes("みぞれ") || text.includes("sleet")) {
        return "weather-snowy";
    } 
    if (text.includes("雷") || text.includes("thunder")) {
        return "weather-thunder";
    } 
    if (text.includes("曇") || text.includes("くもり") || text.includes("雲") || text.includes("cloud") || text.includes("overcast") || text.includes("霧") || text.includes("mist") || text.includes("fog")) {
        return "weather-cloudy";
    }
    return "weather-default";
}

function getHistory() {
    return JSON.parse(localStorage.getItem("weather_history") || "[]");
}

function saveHistory(city, displayName) {
    let history = getHistory();
    history = history.filter(item => item.city.toLowerCase() !== city.toLowerCase());
    history.unshift({ city: city, name: displayName });
    
    if (history.length > MAX_HISTORY) {
        history.pop();
    }

    localStorage.setItem("weather_history", JSON.stringify(history));
    renderHistory();
}

function clearHistory() {
    localStorage.removeItem("weather_history");
    renderHistory();
}

function renderHistory() {
    const history = getHistory();
    const historySection = document.getElementById("history-section");
    const historyList = document.getElementById("history-list");

    if (history.length === 0) {
        historySection.style.display = "none";
        return;
    }

    historySection.style.display = "block";
    historyList.innerHTML = "";

    history.forEach(item => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "history-chip";
        chip.textContent = item.name;
        chip.onclick = () => {
            document.getElementById("city").value = item.city;
            hideSuggestions();
            getWeather(item.city);
        };
        historyList.appendChild(chip);
    });
}

function resetAll() {
    const cityInput = document.getElementById("city");
    const resetBtn = document.getElementById("reset-btn");
    const hoverStatus = document.getElementById("map-hover-status");

    cityInput.value = "";
    selectedPrefecture = "";
    highlightSelectedPrefecture();
    if (hoverStatus) {
        hoverStatus.textContent = "1. 地方をクリック → 2. 都道府県を選択";
    }

    hideSuggestions();
    hideWeatherCardArea();
    resetBtn.style.display = "none";
}

async function getWeather(targetCity = null) {
    hideSuggestions();

    const API_KEY = "183fe24ae5864aff98e44856250407";
    const cityInput = document.getElementById("city");
    const searchBtn = document.getElementById("search-btn");
    const resetBtn = document.getElementById("reset-btn");
    const weatherDiv = document.getElementById("weather");

    const rawCity = targetCity || cityInput.value.trim();

    resetBtn.style.display = "inline-block";
    showWeatherCardArea();

    if (!rawCity) {
        weatherDiv.className = "plain-card";
        weatherDiv.innerHTML = `<p class="error-message">日本の都市・都道府県名を入力してください（例: Tokyo、香川）</p>`;
        return;
    }

    if (!isAllowedJapanLocation(rawCity)) {
        weatherDiv.className = "plain-card";
        weatherDiv.innerHTML = `<p class="error-message">日本の都市・都道府県名のみ検索できます。<br>入力候補から選ぶか、地図・ボタン・正しい地名（例: 香川、Tokyo）でお試しください。</p>`;
        return;
    }

    let queryCity = searchCorrectionMap[rawCity] || searchCorrectionMap[rawCity.toLowerCase()] || rawCity;

    if (!queryCity.includes(",") && /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(queryCity)) {
        queryCity = queryCity + ", Japan";
    }

    weatherDiv.className = "plain-card";
    searchBtn.disabled = true;
    searchBtn.textContent = "取得中...";
    weatherDiv.innerHTML = `<p style="color: #666; margin: 0;">天気を取得しています...</p>`;

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(queryCity)}&lang=ja`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("指定された日本の都市が見つかりませんでした。<br>誤字や非対応の表記がないか確認し、正しい都市名でお試しください。");
        }

        const data = await response.json();

        if (!isJapanResponse(data)) {
            throw new Error("日本国内の都市・都道府県のみ表示できます。<br>「香川」「Tokyo」などの日本の地名を入力してください。");
        }

        const englishName = data.location.name.trim();
        const cleanEnglishKey = englishName.toLowerCase();

        let japaneseName = "";
        
        if (/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/.test(rawCity)) {
            japaneseName = rawCity.replace(/,?\s*Japan/i, "").trim();
        } else {
            japaneseName = cityNameMap[cleanEnglishKey] || data.location.region || englishName;
        }

        saveHistory(rawCity, japaneseName);

        weatherDiv.className = "";
        const themeClass = getWeatherThemeClass(data.current.condition.text);
        weatherDiv.classList.add(themeClass);

        weatherDiv.innerHTML = `
            <h2>${japaneseName}</h2>
            <div class="icon-container">
                <img src="${data.current.condition.icon}" alt="${japaneseName}の${data.current.condition.text}アイコン" />
            </div>
            <div class="temp">${data.current.temp_c}℃</div>
            <div class="condition">${data.current.condition.text}</div>
            <div class="weather-details">
                <div class="detail-badge">💧 湿度: <strong>${data.current.humidity}%</strong></div>
                <div class="detail-badge">💨 風速: <strong>${data.current.wind_kph} km/h</strong></div>
            </div>
        `;

        cityInput.value = "";

    } catch (error) {
        weatherDiv.className = "plain-card";
        weatherDiv.innerHTML = `<p class="error-message">${error.message}</p>`;
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "天気を取得";
    }
}