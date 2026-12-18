// Cấu hình hệ thống GLOBAL SUCCESS 8 - FROM THNLX
const SYSTEM_DATA = {
    units: [
        { id: 1, title: "Unit 1", topic: "Leisure Time", desc: "Từ vựng hoạt động giải trí, phát âm /ʊ/ & /uː/, động từ chỉ sự yêu thích (V-ing / to-V) & bài tập luyện tập.", path: "units/unit1.html", ready: true },
        { id: 2, title: "Unit 2", topic: "Life in the Countryside", desc: "Cuộc sống nông thôn, tính từ miêu tả và dạng so sánh hơn của trạng từ.", path: "units/unit2.html", ready: true },
        { id: 3, title: "Unit 3", topic: "Teenagers", desc: "Áp lực tuổi teen, câu đơn và câu ghép trong tiếng Anh.", path: "units/unit3.html", ready: true },
        { id: 4, title: "Unit 4", topic: "Ethnic Groups of Viet Nam", desc: "Văn hóa các dân tộc Việt Nam, câu hỏi Yes/No, Wh-questions và danh từ đếm được/không đếm được.", path: "units/unit4.html", ready: true },
        { id: 5, title: "Unit 5", topic: "Our Customs and Traditions", desc: "Phong tục và truyền thống, mạo từ a/an/the và mạo từ rỗng.", path: "units/unit5.html", ready: true },
        { id: 6, title: "Unit 6", topic: "Lifestyles", desc: "Lối sống hiện đại & truyền thống, thì tương lai đơn và câu điều kiện loại 1.", path: "units/unit6.html", ready: true }
    ],
    extras: [
        { id: 1, title: "Extra Unit 1", topic: "Practice: Leisure Time", desc: "Bài tập mở rộng củng cố từ vựng, ngữ pháp và kỹ năng đọc viết Unit 1.", path: "extra/extra1.html", ready: true },
        { id: 2, title: "Extra Unit 2", topic: "Practice: Countryside", desc: "Luyện tập nâng cao chủ đề Life in the Countryside.", path: "extra/extra2.html", ready: true },
        { id: 3, title: "Extra Unit 3", topic: "Practice: Teenagers", desc: "Luyện tập nâng cao chủ đề Teenagers.", path: "extra/extra3.html", ready: true },
        { id: 4, title: "Extra Unit 4", topic: "Practice: Ethnic Groups", desc: "Luyện tập nâng cao chủ đề Ethnic Groups of Viet Nam.", path: "extra/extra4.html", ready: true },
        { id: 5, title: "Extra Unit 5", topic: "Practice: Customs", desc: "Luyện tập nâng cao chủ đề Our Customs and Traditions.", path: "extra/extra5.html", ready: true },
        { id: 6, title: "Extra Unit 6", topic: "Practice: Lifestyles", desc: "Luyện tập nâng cao chủ đề Lifestyles.", path: "extra/extra6.html", ready: true }
    ],
    tests: [
        { id: 1, title: "Test 1", topic: "Mid-term Review (Units 1 – 3)", desc: "Đề kiểm tra tổng hợp kiến thức trọng tâm Unit 1, Unit 2 và Unit 3.", path: "tests/test1.html", ready: true },
        { id: 2, title: "Test 2", topic: "End-of-term Review (Units 4 – 6)", desc: "Đề kiểm tra tổng hợp kiến thức trọng tâm Unit 4, Unit 5 và Unit 6.", path: "tests/test2.html", ready: true }
    ]
};

function renderSharedSidebar(activeId, rootPrefix) {
    rootPrefix = rootPrefix || "";
    const sidebarContainer = document.getElementById("sidebar-nav-container");
    if (!sidebarContainer) return;

    const createLink = (item, type) => {
        const key = type + "-" + item.id;
        const isActive = activeId === key;
        const href = item.ready ? (rootPrefix + item.path) : "javascript:void(0)";
        const clickAttr = item.ready ? "" : 'onclick="showComingSoonModal(\'' + item.title + '\')"';
        const activeClasses = isActive
            ? "bg-purple-600 text-white shadow-md shadow-purple-200 font-semibold"
            : "text-slate-600 hover:bg-purple-50 hover:text-purple-700";
        const badge = item.ready
            ? '<span class="ml-auto w-2 h-2 rounded-full ' + (isActive ? 'bg-white' : 'bg-emerald-500') + '"></span>'
            : '<span class="ml-auto text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-400">Soon</span>';
        const code = (type === 'unit' ? 'U' : type === 'extra' ? 'E' : 'T') + item.id;

        return '<a href="' + href + '" ' + clickAttr + ' class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ' + activeClasses + '">' +
               '<span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ' + (isActive ? 'bg-white/20 text-white' : 'bg-purple-100/70 text-purple-700') + '">' + code + '</span>' +
               '<span class="sidebar-label truncate">' + item.title + '</span>' +
               '<span class="sidebar-label ml-auto flex items-center">' + badge + '</span>' +
               '</a>';
    };

    sidebarContainer.innerHTML =
        '<div class="mb-4">' +
            '<a href="' + rootPrefix + 'index.html" class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ' + (activeId === 'home' ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md' : 'text-slate-700 hover:bg-purple-50 hover:text-purple-700') + '">' +
                '<i class="fa-solid fa-house w-6 text-center text-base shrink-0"></i>' +
                '<span class="sidebar-label">Trang chủ (Home)</span>' +
            '</a>' +
        '</div>' +
        '<div class="mb-5">' +
            '<div class="sidebar-label px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-purple-600 flex items-center gap-2"><i class="fa-solid fa-book-open"></i> UNITS (1 – 6)</div>' +
            '<div class="space-y-1">' + SYSTEM_DATA.units.map(u => createLink(u, 'unit')).join('') + '</div>' +
        '</div>' +
        '<div class="mb-5">' +
            '<div class="sidebar-label px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-600 flex items-center gap-2"><i class="fa-solid fa-layer-group"></i> EXTRA PRACTICE</div>' +
            '<div class="space-y-1">' + SYSTEM_DATA.extras.map(e => createLink(e, 'extra')).join('') + '</div>' +
        '</div>' +
        '<div class="mb-4">' +
            '<div class="sidebar-label px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-2"><i class="fa-solid fa-file-pen"></i> TESTS</div>' +
            '<div class="space-y-1">' + SYSTEM_DATA.tests.map(t => createLink(t, 'test')).join('') + '</div>' +
        '</div>';
}

function toggleSidebarCollapse() {
    const sidebar = document.getElementById("app-sidebar");
    const mainWrapper = document.getElementById("main-wrapper");
    const labels = document.querySelectorAll(".sidebar-label");
    const isCollapsed = sidebar.classList.toggle("w-20");
    sidebar.classList.toggle("w-72", !isCollapsed);
    if (mainWrapper) {
        mainWrapper.classList.toggle("lg:pl-20", isCollapsed);
        mainWrapper.classList.toggle("lg:pl-72", !isCollapsed);
    }
    labels.forEach(el => el.classList.toggle("hidden", isCollapsed));
}

function toggleMobileSidebar(open) {
    const sidebar = document.getElementById("app-sidebar");
    const overlay = document.getElementById("mobile-overlay");
    if (open) {
        sidebar.classList.remove("-translate-x-full");
        overlay.classList.remove("hidden");
    } else {
        sidebar.classList.add("-translate-x-full");
        overlay.classList.add("hidden");
    }
}

function showComingSoonModal(title) {
    let modal = document.getElementById("coming-soon-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "coming-soon-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4";
        modal.innerHTML =
            '<div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-purple-100 text-center">' +
                '<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 text-purple-600 flex items-center justify-center mx-auto mb-4 text-2xl"><i class="fa-solid fa-hourglass-half"></i></div>' +
                '<h3 id="modal-lesson-title" class="text-xl font-bold text-slate-800 mb-2">Nội dung đang cập nhật</h3>' +
                '<p class="text-slate-600 text-sm mb-6 leading-relaxed">Bài học này đang được biên soạn dữ liệu chi tiết và bài tập tương tác. Vui lòng quay lại sau nhé!</p>' +
                '<button onclick="document.getElementById(\'coming-soon-modal\').classList.add(\'hidden\')" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-sm hover:opacity-95 transition shadow-md">Đã hiểu</button>' +
            '</div>';
        document.body.appendChild(modal);
    }
    document.getElementById("modal-lesson-title").textContent = title + " – Coming Soon";
    modal.classList.remove("hidden");
}