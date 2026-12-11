/**
 * Lunar Calendar / Âm Lịch
 * Converts Vietnamese lunar dates to solar (Gregorian) dates
 * Quy đổi ngày âm lịch Việt Nam sang ngày dương lịch
 *
 * Based on the algorithm by Hồ Ngọc Đức ("Thuật tính ngày âm lịch Việt Nam"),
 * accurate for the Vietnam timezone (GMT+7)
 * Dựa trên thuật toán của Hồ Ngọc Đức ("Thuật tính ngày âm lịch Việt Nam"),
 * chính xác cho múi giờ Việt Nam (GMT+7)
 */
const LunarCalendar = (() => {
    // Vietnam timezone / Múi giờ Việt Nam
    const TIMEZONE = 7;

    const INT = (d) => Math.floor(d);

    /**
     * Julian day number from a solar date / Số ngày Julius từ ngày dương lịch
     */
    const jdn = (dd, mm, yy) => {
        const a = INT((14 - mm) / 12);
        const y = yy + 4800 - a;
        const m = mm + 12 * a - 3;
        let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
        if (jd < 2299161) {
            jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
        }
        return jd;
    };

    /**
     * Solar date from a Julian day number / Ngày dương lịch từ số ngày Julius
     */
    const jdn2date = (jd) => {
        let a, b, c, d, e, m;
        if (jd > 2299160) {
            a = jd + 32044;
            b = INT((4 * a + 3) / 146097);
            c = a - INT((b * 146097) / 4);
        } else {
            b = 0;
            c = jd + 32082;
        }
        d = INT((4 * c + 3) / 1461);
        e = c - INT((1461 * d) / 4);
        m = INT((5 * e + 2) / 153);
        const day = e - INT((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * INT(m / 10);
        const year = b * 100 + d - 4800 + INT(m / 10);
        return [day, month, year];
    };

    /**
     * Sun longitude in degrees / Kinh độ mặt trời
     */
    const SunLongitude = (jdnValue) => {
        const T = (jdnValue - 2451545.0) / 36525;
        const T2 = T * T;
        const dr = Math.PI / 180;
        const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
        let L = L0 + DL;
        L = L * dr;
        L = L - Math.PI * 2 * (INT(L / (Math.PI * 2)));
        return (L / Math.PI) * 6;
    };

    /**
     * New moon moment (Julian day) / Thời điểm sóc (ngày Julius)
     */
    const NewMoon = (k) => {
        const T = k / 1236.85;
        const T2 = T * T;
        const T3 = T2 * T;
        const dr = Math.PI / 180;
        let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        let deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        return Jd1 + C1 - deltat;
    };

    /**
     * Julian day of the new moon k, in the given timezone / Ngày Julius của tháng sóc k theo múi giờ
     */
    const getNewMoonDay = (k, timeZone) => {
        return INT(NewMoon(k) + 0.5 + timeZone / 24);
    };

    /**
     * Sun longitude index at a given day (0-11, each = 30 degrees)
     * Chỉ số kinh độ mặt trời tại một ngày (0-11, mỗi đơn vị = 30 độ)
     */
    const getSunLongitude = (dayNumber, timeZone) => {
        return INT(SunLongitude(dayNumber - 0.5 - timeZone / 24));
    };

    /**
     * Julian day of the 11th lunar month start / Ngày Julius đầu tháng 11 âm lịch
     */
    const getLunarMonth11 = (yy, timeZone) => {
        const off = jdn(31, 12, yy) - 2415021;
        const k = INT(off / 29.530588853);
        let nm = getNewMoonDay(k, timeZone);
        const sunLong = getSunLongitude(nm, timeZone);
        if (sunLong >= 9) {
            nm = getNewMoonDay(k - 1, timeZone);
        }
        return nm;
    };

    /**
     * Recover the new moon index k from its local Julian day
     * Khôi phục chỉ mục k của tháng sóc từ ngày Julius địa phương
     */
    const kFromJd = (jd) => Math.round((jd - 2415021.076998695) / 29.530588853);

    /**
     * The next new moon after the given one / Tháng sóc kế tiếp sau sóc đã cho
     */
    const nextNewMoon = (nm, timeZone) => getNewMoonDay(kFromJd(nm) + 1, timeZone);

    /**
     * New moon starting lunar month 1 (Tet) of a lunar year
     * Ngày sóc bắt đầu tháng Giêng (Tết) của một năm âm lịch
     * Walks from month 11 of the previous year, skipping leap twins
     * Đi từ tháng 11 năm trước, bỏ qua tháng nhuận trùng chỉ số
     */
    const getTetNewMoon = (lunarYear, timeZone) => {
        let nm = getLunarMonth11(lunarYear - 1, timeZone);
        let idx = getSunLongitude(nm, timeZone);
        for (let step = 0; step < 2; step++) {
            let nextNm = nextNewMoon(nm, timeZone);
            let nextIdx = getSunLongitude(nextNm, timeZone);
            if (nextIdx === idx) {
                // Leap twin of the same month, take one more lunation / Tháng nhuận trùng chỉ số, lấy thêm một tháng
                nextNm = nextNewMoon(nextNm, timeZone);
                nextIdx = getSunLongitude(nextNm, timeZone);
            }
            nm = nextNm;
            idx = nextIdx;
        }
        return nm;
    };

    /**
     * New moon starting a REGULAR lunar month (leap months are skipped)
     * Ngày sóc bắt đầu một tháng âm lịch THƯỜNG (bỏ qua tháng nhuận)
     */
    const getLunarMonthStart = (lunarMonth, lunarYear, timeZone) => {
        let nm = getTetNewMoon(lunarYear, timeZone);
        let idx = getSunLongitude(nm, timeZone);
        let month = 1;
        while (month < lunarMonth) {
            const nextNm = nextNewMoon(nm, timeZone);
            const nextIdx = getSunLongitude(nextNm, timeZone);
            nm = nextNm;
            if (nextIdx !== idx) {
                // New index = a new regular month begins / Chỉ số mới = một tháng thường mới bắt đầu
                month += 1;
            }
            // Equal index = leap twin of the same month, month number unchanged / Trùng chỉ số = tháng nhuận, số tháng không đổi
            idx = nextIdx;
        }
        return nm;
    };

    /**
     * Convert lunar date to solar date / Quy đổi ngày âm lịch sang ngày dương lịch
     * Uses the regular (non-leap) month when the target month has a leap twin
     * Dùng tháng thường (không nhuận) khi tháng cần tìm có tháng nhuận kèm theo
     *
     * @param {number} lunarDay - Lunar day (1-30) / Ngày âm lịch
     * @param {number} lunarMonth - Lunar month (1-12) / Tháng âm lịch
     * @param {number} lunarYear - Lunar year / Năm âm lịch
     * @param {number} [timeZone=7] - Timezone / Múi giờ
     * @returns {{day: number, month: number, year: number}} Solar date / Ngày dương lịch
     */
    const lunarToSolar = (lunarDay, lunarMonth, lunarYear, timeZone = TIMEZONE) => {
        const monthStart = getLunarMonthStart(lunarMonth, lunarYear, timeZone);
        const [day, month, year] = jdn2date(monthStart + lunarDay - 1);
        return { day, month, year };
    };

    return Object.freeze({
        lunarToSolar,
    });
})();
