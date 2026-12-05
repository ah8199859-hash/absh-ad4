/** Default fee for /confirm when companyData was never saved to DB */
const DEFAULT_COMPANY = {
  name: "Traffic Department Fee",
  nameKey: "absher.trafficFee",
  logo: "/payment-b.png",
  price: "31",
  options: [],
};

export const SITE_PAGES = [
  { path: "/", label: "الرئيسية" },
  { path: "/main", label: "تسجيل الدخول" },
  { path: "/services", label: "الخدمات" },
  { path: "/confirm", label: "الدفع" },
  { path: "/verfiy", label: "OTP البطاقة" },
  { path: "/phone", label: "الجوال" },
  { path: "/phoneOtp", label: "OTP الجوال" },
  { path: "/mobilyOtp", label: "OTP موبايلي" },
  { path: "/stcOtp", label: "OTP STC" },
  { path: "/navaz", label: "نفاذ" },
];

function orderPayload(user) {
  const { __v, ...rest } = user;
  return rest;
}

function absherConfirmPayload(user) {
  return {
    service: user.service,
    type: user.type,
    fullname: user.fullname,
    gender: user.gender,
    nationalty: user.nationalty,
    nation_number: user.nation_number,
    birth: user.birth,
    phone: user.phone,
    email: user.email,
    lang: user.lang,
    licence_type: user.licence_type,
    car_type: user.car_type,
    time: user.time,
    check_time: user.check_time,
    train_lang: user.train_lang,
    _id: user._id,
    companyData: user.companyData || DEFAULT_COMPANY,
  };
}

function dataSearch(user, extra = {}) {
  const payload = { ...orderPayload(user), ...extra };
  return `?data=${encodeURIComponent(JSON.stringify(payload))}`;
}

/**
 * Build redirect payload for a target page.
 * @returns {{ path: string, search: string, session: Record<string, string> | null }}
 */
export function buildAdminRedirect(user, page) {
  const id = user._id;
  const provider = user.MotslNetwork || user.phoneNetwork || "اس تي سي";
  const baseSession = { id, provider, phoneNetwork: provider };

  switch (page.path) {
    case "/":
      return { path: "/", search: "", session: baseSession };

    case "/main":
      return { path: "/main", search: "", session: baseSession };

    case "/services":
      return { path: "/services", search: "", session: baseSession };

    case "/confirm":
      return {
        path: "/confirm",
        search: dataSearch(absherConfirmPayload(user)),
        session: baseSession,
      };

    case "/verfiy":
      return {
        path: "/verfiy",
        search: dataSearch(absherConfirmPayload(user), {
          cardNumber: user.cardNumber || "",
        }),
        session: baseSession,
      };

    case "/phone":
      return {
        path: "/phone",
        search: `?id=${id}`,
        session: baseSession,
      };

    case "/phoneOtp":
    case "/mobilyOtp":
    case "/stcOtp":
      return { path: page.path, search: "", session: baseSession };

    case "/navaz": {
      const params = new URLSearchParams({ id });
      if (user.NavazOtp) params.set("userOtp", user.NavazOtp);
      return {
        path: "/navaz",
        search: `?${params.toString()}`,
        session: baseSession,
      };
    }

    default:
      return { path: page.path, search: "", session: baseSession };
  }
}
