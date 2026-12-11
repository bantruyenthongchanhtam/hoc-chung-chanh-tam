const Constant = (() => {
    const TAB_LIMITS = {
        MOBILE: 3,
        DESKTOP: 5,
    };

    const MESSAGE = {
        ERROR: {
            MSG_001: 'Vui lòng nhập nội dung',
            MSG_002: 'Gửi tin nhắn thất bại. Vui lòng thử lại.',
        },
        WARNING: {},
        SUCCESS: {
            MSG_001: "Gửi tin nhắn thành công!"
        },
    };

    const CONFIG = {
        GOOGLE_FORM : {
            ENTRY_ID: 'entry.1611862614',
            FORM_ID: '1FAIpQLSflwYMViQ1H06TmKg-LdaBDdEoqA57Js2fefctUBVrMlXNabg',
        },
        DATABASE: {
            // JSON converted from public/data.xlsx by scripts/convert-data.js
            // JSON được chuyển từ public/data.xlsx bởi scripts/convert-data.js
            DATA_JSON_URL: "./public/data.json",
            CACHE_TIME_MS: 5 * 60 * 1000, // Member data cache TTL (5 minutes) / Thời gian cache dữ liệu thành viên (5 phút)
        }
    };

    const FORM_IDS = {
        MODAL: 'formModal',
        INPUT: 'messageInput',
        FORM: 'confessionForm',
        HIDDEN_IFRAME: 'hidden_iframe',
    };

    const FORM_LIMITS = {
        MESSAGE_MIN_LENGTH: 1,
        MESSAGE_MAX_LENGTH: 500, // Google Forms input limit / Giới hạn input Google Forms
    };

    const MEMBER = {
        // Member field indices in Excel rows (0-based) / Chỉ số trường member trong hàng Excel (dựa trên 0)
        FIELDS: {
            ID: 0,              // id / Mã định danh
            FULL_NAME: 1,       // fullName / Tên đầy đủ
            NICK_NAME: 2,       // nickName / Biệt danh
            NAME: 3,            // name / Tên
            POSITION: 4,        // position / Vị trí
            GROUP: 5,           // group / Nhóm
            YEAR: 6,            // year / Năm kết nạp
            NOTE: 7,            // note / Ghi chú
            IMAGE: 8,           // image / Hình ảnh
            SORT_ORDER: 9,      // sort_order / Thứ tự sắp xếp
        },
        
        // Row validation / Xác thực hàng
        ROW_MIN_LENGTH: 10, // Minimum number of fields required / Số lượng trường tối thiểu yêu cầu
    };

    // Class events (lunar calendar) / Các sự kiện lớp (âm lịch)
    const CLASS_EVENTS = [
        { date: "01/01", name: "Tết Nguyên Đán" },
        { date: "02/01", name: "Pháp thoại và phiên chợ đầu xuân" },
        { date: "05/01", name: "Chu niên Học Chúng Chánh Tâm" },
        { date: "10/01", name: "Lễ Húy Nhật Tổ Sư Khai Sơn" },
        { date: "25/03", name: "Lễ Húy Nhật Ôn Viện Chủ" },
        { date: "15/04", name: "Phật Đản" },
        { date: "23/06", name: "Lễ Húy Nhật Thầy Thanh Tuệ" },
        { date: "13/07", name: "Lễ tri ân phụ mẫu" },
        { date: "15/07", name: "Lễ Tự Tứ" },
    ];

    // Group tag colors on member cards (key = exact group name in data, value = CSS variant)
    // Màu nhãn nhóm trên thẻ thành viên (key = tên nhóm đúng trong dữ liệu, value = biến thể CSS)
    const GROUP_COLORS = {
        "Chánh Tâm Nhỏ": "blue",
        "Thích Yêu Thương": "pink",
        "Nắng Yêu Thương": "yellow",
        "Tương Sinh": "purple",
        "Tâm An": "red",
        "Hít Thở Mỉm Cười": "brown",
        "Bô lão": "green",
        // "Chưa có nhóm" and unknown groups keep the default orange tag
        // "Chưa có nhóm" và nhóm lạ giữ nhãn cam mặc định
    };

    return Object.freeze({
        EMPTY: "",
        NONE: "none",
        NAME_ASC: "name-asc",
        NAME_DESC: "name-desc",
        ITEMS_PER_PAGE: 20,
        SHOW_ALL_PAGES: "all", // Option value showing every member on one page / Giá trị option hiển thị tất cả thành viên trong một trang
        GROUP_COLORS: GROUP_COLORS,
        DEFAULT_AVATAR: "./assets/images/avatars/user.webp", // Updated path / Đã cập nhật đường dẫn
        TAB_LIMITS: TAB_LIMITS,
        MESSAGE: MESSAGE,
        CONFIG: CONFIG,
        CLASS_EVENTS: CLASS_EVENTS,
        FORM_IDS: FORM_IDS,
        FORM_LIMITS: FORM_LIMITS,
        MEMBER: MEMBER,
        ALL: "Tất cả",
        UNKNOWN_YEAR: "Không rõ", // Label for members without a valid year / Nhãn cho thành viên không có năm hợp lệ
        MEMBER_IMAGE_PATH: "./public/member-images/",
    });
})();
