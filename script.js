const LESSONS = [
  {
    id: "lien-hop-quoc", number: "01", title: "Liên hợp quốc", period: "1945", tag: "Thế giới",
    summary: "Tổ chức quốc tế lớn nhất, giữ vai trò trung tâm trong việc duy trì hòa bình và thúc đẩy hợp tác.",
    image: "images/bai-01-lien-hop-quoc.svg",
    alt: "Biểu tượng Liên hợp quốc với địa cầu và hai cành ô liu",
    context: "Thành lập ngày 24/10/1945 tại Xan Phran-xi-xcô, với vai trò quan trọng của Mỹ, Anh và Liên Xô.",
    milestones: ["24/10/1945: Liên hợp quốc thành lập", "6 cơ quan chính", "5 nguyên tắc hoạt động"],
    keyPoints: "Duy trì hòa bình, phát triển quan hệ hữu nghị, hợp tác quốc tế và điều hòa hoạt động giữa các quốc gia.",
    meaning: "Giữ gìn hòa bình, bảo vệ quyền con người, thúc đẩy hợp tác và phát triển.", tags: "liên hợp quốc nhân quyền hòa bình 1945"
  },
  {
    id: "ianta", number: "02", title: "Trật tự thế giới hai cực Ianta", period: "1945–1991", tag: "Thế giới",
    summary: "Trật tự thế giới hình thành sau Chiến tranh thế giới thứ hai, xoay quanh Mỹ và Liên Xô.",
    image: "images/bai-02-ianta.svg",
    alt: "Ba nhà lãnh đạo tại bàn hội nghị Ianta, phía sau là hai khối ảnh hưởng",
    context: "Hội nghị Ianta tháng 2/1945 gồm Mỹ, Anh và Liên Xô đã quyết định nhiều vấn đề quan trọng sau chiến tranh.",
    milestones: ["2/1945: Hội nghị Ianta", "Mỹ và Liên Xô trở thành hai cực", "12/1991: Trật tự chấm dứt"],
    keyPoints: "Tiêu diệt phát xít, thành lập Liên hợp quốc và phân chia phạm vi ảnh hưởng. Thế giới chia thành hai phe trong thời kì Chiến tranh lạnh.",
    meaning: "Sự sụp đổ gắn với khủng hoảng và tan rã của Liên Xô, sự suy giảm tương đối của Mỹ và sự phát triển của các trung tâm kinh tế mới.", tags: "ianta hai cực mỹ liên xô chiến tranh lạnh"
  },
  {
    id: "sau-chien-tranh-lanh", number: "03", title: "Trật tự thế giới sau Chiến tranh lạnh", period: "Sau 1991", tag: "Thế giới",
    summary: "Bốn xu thế lớn định hình quan hệ quốc tế và tạo ra cả cơ hội lẫn thách thức cho Việt Nam.",
    image: "images/bai-03-sau-chien-tranh-lanh.svg",
    alt: "Mạng lưới nhiều trung tâm quyền lực, biểu đồ kinh tế và toàn cầu hóa",
    context: "Sau khi trật tự hai cực Ianta chấm dứt, quan hệ quốc tế chuyển biến theo nhiều hướng đan xen.",
    milestones: ["Đa cực hóa", "Kinh tế là trung tâm", "Đối thoại và hợp tác", "Toàn cầu hóa"],
    keyPoints: "Các quốc gia liên kết, phụ thuộc lẫn nhau; cạnh tranh vẫn tồn tại bên cạnh hợp tác.",
    meaning: "Việt Nam có cơ hội thu hút đầu tư, tiếp thu công nghệ và mở rộng quan hệ, nhưng phải đối mặt với cạnh tranh, nguy cơ tụt hậu, mất bản sắc và an ninh phi truyền thống.", tags: "toàn cầu hóa đa cực kinh tế hợp tác việt nam"
  },
  {
    id: "asean-ra-doi", number: "04", title: "Sự ra đời và phát triển ASEAN", period: "1967–1999", tag: "ASEAN",
    summary: "Từ 5 nước sáng lập, ASEAN mở rộng thành tổ chức gồm 10 thành viên ở Đông Nam Á.",
    image: "images/bai-04-asean.svg",
    alt: "Năm lá cờ của các nước sáng lập ASEAN tại Băng Cốc năm 1967",
    context: "ASEAN thành lập ngày 8/8/1967 tại Băng Cốc theo Tuyên bố Băng Cốc.",
    milestones: ["8/8/1967: Thành lập", "1995: Việt Nam gia nhập", "1999: Campuchia gia nhập"],
    keyPoints: "Năm nước sáng lập là Indonesia, Malaysia, Philippines, Singapore và Thái Lan. Mục tiêu là hợp tác kinh tế, văn hóa, xã hội và duy trì hòa bình khu vực.",
    meaning: "ASEAN có 10 thành viên, tạo nền tảng hợp tác và ổn định ở Đông Nam Á.", tags: "asean băng cốc đông nam á 1967 1995"
  },
  {
    id: "cong-dong-asean", number: "05", title: "Cộng đồng ASEAN", period: "1997–2015", tag: "ASEAN",
    summary: "Cộng đồng ASEAN hình thành với ba trụ cột: chính trị – an ninh, kinh tế, văn hóa – xã hội.",
    image: "images/bai-05-cong-dong-asean.svg",
    alt: "Ngôi đền ba trụ cột của Cộng đồng ASEAN với vòng sao phía trên",
    context: "Tầm nhìn ASEAN 2020, Tuyên bố Bali II và Hiến chương ASEAN từng bước xây dựng cộng đồng.",
    milestones: ["1997: Tầm nhìn ASEAN 2020", "2007: Hiến chương ASEAN", "31/12/2015: Cộng đồng hình thành"],
    keyPoints: "Ba trụ cột gồm chính trị – an ninh, kinh tế và văn hóa – xã hội.",
    meaning: "Cộng đồng có triển vọng tăng cường hợp tác và nâng cao vị thế quốc tế, nhưng còn thách thức về chênh lệch kinh tế, lãnh thổ, văn hóa và an ninh.", tags: "asean cộng đồng bali hiến chương 2015"
  },
  {
    id: "cach-mang-thang-tam", number: "06", title: "Cách mạng tháng Tám 1945", period: "1945", tag: "Việt Nam",
    summary: "Tổng khởi nghĩa giành chính quyền, mở ra kỉ nguyên độc lập và tự do cho dân tộc Việt Nam.",
    image: "images/bai-06-cach-mang-thang-tam.svg",
    alt: "Cờ đỏ sao vàng tung bay trên nền nhà hát và đám đông biểu tình năm 1945",
    context: "Nhật đầu hàng Đồng minh ngày 15/8/1945, tạo thời cơ cách mạng. Đảng quyết định phát động Tổng khởi nghĩa.",
    milestones: ["19/8: Hà Nội thắng lợi", "23/8: Huế thắng lợi", "25/8: Sài Gòn thắng lợi", "2/9: Tuyên ngôn Độc lập"],
    keyPoints: "Ngày 13/8 thành lập Ủy ban Khởi nghĩa toàn quốc; ngày 30/8 vua Bảo Đại thoái vị.",
    meaning: "Giành độc lập dân tộc, thành lập nước Việt Nam Dân chủ Cộng hòa, chấm dứt chế độ phong kiến và cổ vũ phong trào giải phóng dân tộc thế giới.", tags: "cách mạng tháng tám hồ chí minh tuyên ngôn độc lập 1945"
  },
  {
    id: "khang-chien-chong-phap", number: "07", title: "Kháng chiến chống Pháp", period: "1945–1954", tag: "Việt Nam",
    summary: "Cuộc kháng chiến toàn dân, toàn diện, trường kì kết thúc bằng thắng lợi Điện Biên Phủ.",
    image: "images/bai-07-dien-bien-phu.svg",
    alt: "Thung lũng Điện Biên Phủ với núi đồi, khói lửa và lá cờ chiến thắng trên đồi",
    context: "Pháp quay lại xâm lược Việt Nam và đánh chiếm Nam Bộ ngày 23/9/1945.",
    milestones: ["Việt Bắc 1947", "Biên giới 1950", "Điện Biên Phủ 13/3–7/5/1954"],
    keyPoints: "Đường lối: Toàn dân – Toàn diện – Trường kỳ – Tự lực cánh sinh – Tranh thủ quốc tế.",
    meaning: "Chấm dứt chiến tranh xâm lược của Pháp, giải phóng miền Bắc và cổ vũ phong trào giải phóng dân tộc.", tags: "pháp việt bắc biên giới điện biên phủ 1954"
  },
  {
    id: "khang-chien-chong-my", number: "08", title: "Kháng chiến chống Mỹ", period: "1954–1975", tag: "Việt Nam",
    summary: "Ba mươi năm đấu tranh kết thúc bằng Đại thắng mùa Xuân 1975 và thống nhất đất nước.",
    image: "images/bai-08-giai-phong-mien-nam.svg",
    alt: "Xe tăng tiến qua cổng Dinh Độc Lập ngày 30 tháng 4 năm 1975",
    context: "Đất nước tạm thời chia cắt tại vĩ tuyến 17; miền Bắc xây dựng chủ nghĩa xã hội, miền Nam đấu tranh chống Mỹ và chính quyền Sài Gòn.",
    milestones: ["1959–1960: Đồng khởi", "1968: Tết Mậu Thân", "27/1/1973: Hiệp định Paris", "30/4/1975: Giải phóng miền Nam"],
    keyPoints: "Ba chiến lược: Chiến tranh đặc biệt, Chiến tranh cục bộ, Việt Nam hóa chiến tranh. Ba chiến dịch Xuân 1975: Tây Nguyên, Huế – Đà Nẵng, Hồ Chí Minh.",
    meaning: "Kết thúc chiến tranh, giải phóng miền Nam, thống nhất đất nước và cổ vũ phong trào giải phóng dân tộc.", tags: "chống mỹ đồng khởi mậu thân paris xuân 1975"
  },
  {
    id: "bao-ve-to-quoc", number: "09", title: "Đấu tranh bảo vệ Tổ quốc sau 1975", period: "1975–1988", tag: "Việt Nam",
    summary: "Bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ trong bối cảnh đất nước vừa thống nhất.",
    image: "images/bai-09-bao-ve-to-quoc.svg",
    alt: "Biển đảo, ngọn hải đăng và chiếc khiên bảo vệ chủ quyền Tổ quốc",
    context: "Đất nước thống nhất nhưng phải khắc phục hậu quả chiến tranh, kinh tế yếu kém và tình hình biên giới phức tạp.",
    milestones: ["7/1/1979: Giải phóng Phnôm Pênh", "17/2/1979: Biên giới phía Bắc", "3/1988: Sự kiện Gạc Ma"],
    keyPoints: "Đấu tranh ở biên giới Tây Nam, biên giới phía Bắc và bảo vệ chủ quyền biển đảo Hoàng Sa, Trường Sa.",
    meaning: "Bảo vệ thành quả cách mạng, độc lập, chủ quyền và giữ gìn hòa bình, ổn định đất nước.", tags: "biên giới tây nam phía bắc biển đảo gạc ma 1979 1988"
  },
  {
    id: "doi-moi", number: "10", title: "Công cuộc Đổi mới", period: "Từ 1986", tag: "Việt Nam",
    summary: "Đổi mới toàn diện, trọng tâm là kinh tế, đưa Việt Nam hội nhập và phát triển.",
    image: "images/bai-10-doi-moi.svg",
    alt: "Thành phố hiện đại, cần cẩu xây dựng và đồ thị tăng trưởng thời kì Đổi mới",
    context: "Đại hội VI tháng 12/1986 khởi xướng Đổi mới trong bối cảnh cơ chế bao cấp bộc lộ nhiều hạn chế.",
    milestones: ["1986–1995: Xóa bỏ bao cấp", "1996–2006: Công nghiệp hóa", "2006–nay: Hội nhập quốc tế"],
    keyPoints: "Ba chương trình kinh tế lớn: lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu.",
    meaning: "Kinh tế phát triển, đời sống nhân dân nâng cao, quan hệ quốc tế mở rộng và vị thế Việt Nam được nâng cao.", tags: "đổi mới đại hội vi kinh tế hội nhập 1986"
  }
];

const TIMELINE_EVENTS = [
  { year: "1945", title: "Mở đầu kỉ nguyên mới", text: "Liên hợp quốc ra đời; Cách mạng tháng Tám thành công." },
  { year: "1954", title: "Điện Biên Phủ", text: "Thắng lợi quyết định trong kháng chiến chống Pháp." },
  { year: "1967", title: "ASEAN thành lập", text: "Năm nước Đông Nam Á đặt nền móng hợp tác khu vực." },
  { year: "1975", title: "Non sông liền một dải", text: "Giải phóng miền Nam, thống nhất đất nước." },
  { year: "1986", title: "Bước ngoặt Đổi mới", text: "Đại hội VI mở ra đường phát triển mới." },
  { year: "2015", title: "Cộng đồng ASEAN", text: "Cộng đồng ASEAN chính thức hình thành." }
];

const KEY_DATES = [
  ["1945", "Liên hợp quốc thành lập; Cách mạng tháng Tám", "Năm bản lề của thế giới và Việt Nam"],
  ["1946", "Toàn quốc kháng chiến", "Bắt đầu cuộc kháng chiến chống Pháp"],
  ["1947", "Chiến dịch Việt Bắc", "Đánh bại chiến lược đánh nhanh thắng nhanh"],
  ["1950", "Chiến dịch Biên giới", "Khai thông biên giới, giành quyền chủ động"],
  ["1954", "Chiến thắng Điện Biên Phủ", "Kết thúc thắng lợi kháng chiến chống Pháp"],
  ["1960", "Đồng khởi; Đại hội III", "Cách mạng miền Nam chuyển sang thế tiến công"],
  ["1968", "Tết Mậu Thân", "Bước ngoặt của kháng chiến chống Mỹ"],
  ["1973", "Hiệp định Paris", "Mỹ cam kết rút quân khỏi Việt Nam"],
  ["1975", "Giải phóng miền Nam", "Đất nước thống nhất"],
  ["1979", "Chiến tranh biên giới", "Bảo vệ Tổ quốc sau thống nhất"],
  ["1986", "Đổi mới", "Đại hội VI khởi xướng công cuộc Đổi mới"],
  ["1988", "Sự kiện Gạc Ma", "Bảo vệ chủ quyền biển đảo"],
  ["1995", "Việt Nam gia nhập ASEAN", "Mở rộng hội nhập khu vực"],
  ["2015", "Cộng đồng ASEAN hình thành", "Ba trụ cột cùng vận hành"]
];

const lessonGrid = document.querySelector("#lesson-grid");
const timelineList = document.querySelector("#timeline-list");
const keyDatesBody = document.querySelector("#key-dates-body");
const searchInput = document.querySelector("#lesson-search");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const resetButtons = [document.querySelector("#reset-search"), document.querySelector("#empty-reset")];

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
}

function detailList(items) {
  return `<ul>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function lessonCard(lesson) {
  const detailsId = `details-${lesson.id}`;
  return `<article class="lesson-card" data-lesson-id="${lesson.id}">
    <div class="card-image">
      <span class="card-index">${lesson.number}</span>
      <img src="${lesson.image}" alt="${escapeHtml(lesson.alt)}" loading="lazy">
      <span class="image-fallback" aria-hidden="true">${lesson.number}</span>
      <span class="card-period">${escapeHtml(lesson.period)}</span>
    </div>
    <div class="card-body">
      <h3>${escapeHtml(lesson.title)}</h3>
      <p class="card-summary">${escapeHtml(lesson.summary)}</p>
      <div class="card-footer"><span class="card-tag">${escapeHtml(lesson.tag)}</span><button class="expand-button" type="button" aria-expanded="false" aria-controls="${detailsId}">Xem chi tiết <span aria-hidden="true">＋</span></button></div>
    </div>
    <div class="lesson-details" id="${detailsId}" hidden>
      <div class="detail-group"><h4>Bối cảnh</h4><p>${escapeHtml(lesson.context)}</p></div>
      <div class="detail-group"><h4>Mốc chính</h4>${detailList(lesson.milestones)}</div>
      <div class="detail-group"><h4>Nội dung cần nhớ</h4><p>${escapeHtml(lesson.keyPoints)}</p></div>
      <div class="detail-group"><h4>Ý nghĩa</h4><p>${escapeHtml(lesson.meaning)}</p></div>
    </div>
  </article>`;
}

function renderTimeline() {
  timelineList.innerHTML = TIMELINE_EVENTS.map(event => `<li class="timeline-event"><time>${event.year}</time><h3>${escapeHtml(event.title)}</h3><p>${escapeHtml(event.text)}</p></li>`).join("");
}

function renderKeyDates() {
  keyDatesBody.innerHTML = KEY_DATES.map(([year, event, note]) => `<tr><td>${year}</td><td>${escapeHtml(event)}</td><td>${escapeHtml(note)}</td></tr>`).join("");
}

function normalizeSearch(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLocaleLowerCase("vi");
}

function normalizedSearchText(lesson) {
  return normalizeSearch([lesson.title, lesson.period, lesson.summary, lesson.context, lesson.keyPoints, lesson.meaning, lesson.tags, ...lesson.milestones].join(" "));
}

function updateResults(count, query) {
  resultCount.textContent = query ? `${count} kết quả cho “${query}”` : `${count} bài học trong đề cương`;
  emptyState.hidden = count !== 0;
}

function renderLessons(query = "") {
  const cleanQuery = normalizeSearch(query.trim());
  const visibleLessons = LESSONS.filter(lesson => !cleanQuery || normalizedSearchText(lesson).includes(cleanQuery));
  lessonGrid.innerHTML = visibleLessons.map(lessonCard).join("");
  updateResults(visibleLessons.length, query.trim());
  attachCardEvents();
}

function attachCardEvents() {
  lessonGrid.querySelectorAll(".expand-button").forEach(button => {
    button.addEventListener("click", () => {
      const details = button.closest(".lesson-card").querySelector(".lesson-details");
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.innerHTML = expanded ? "Xem chi tiết <span aria-hidden=\"true\">＋</span>" : "Thu gọn <span aria-hidden=\"true\">−</span>";
      details.hidden = expanded;
    });
  });
  lessonGrid.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".card-image").classList.add("has-fallback");
    }, { once: true });
  });
}

function resetSearch() {
  searchInput.value = "";
  renderLessons();
  searchInput.focus();
}

searchInput.addEventListener("input", event => renderLessons(event.target.value));
resetButtons.forEach(button => button.addEventListener("click", resetSearch));
renderTimeline();
renderKeyDates();
renderLessons();
