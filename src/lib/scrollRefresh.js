// PageWrapper بيحتاج يعيد حساب حركات السكرول، بس GSAP بينحمّل مع الصفحة الرئيسية بس
// فـ lib/gsap.js بيسجّل الدالة هون لما ينحمّل، وقبل هيك ما في حركات سكرول لنعيد حسابها
let refresh = null;

export const registerScrollRefresh = (fn) => {
  refresh = fn;
};

export const refreshScroll = () => refresh?.();
