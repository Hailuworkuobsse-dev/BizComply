export type Language = "en" | "am";

export const messages = {
  en: {
    language: "Language", backHome: "Back to home", welcomeBack: "Welcome back",
    signInTitle: "Sign in to BizComply",
    signInDescription: "Access your business workspace and compliance activities.",
    email: "Email address", emailPlaceholder: "you@company.com",
    password: "Password", passwordPlaceholder: "Enter your password",
    showPassword: "Show password", hidePassword: "Hide password",
    signingIn: "Signing in…", signIn: "Sign in",
    signInFailed: "Sign-in failed. Please try again.",
    apiUnavailable: "Unable to connect to the BizComply API.",
    recoveryUnavailable: "Password recovery will be enabled when the authentication API is implemented.",
    authenticationNote: "Your account is authenticated by the BizComply API. No password is stored in this browser.",
    loginPanelTitle: "Keep important business responsibilities in view.",
    loginPanelDescription: "A clearer way to organize business information, obligations, evidence, and follow-up.",
    secureAccess: "Secure access · Clear sources · Practical workflows",
    english: "English", amharic: "አማርኛ",
  },
  am: {
    language: "ቋንቋ", backHome: "ወደ መነሻ ገጽ", welcomeBack: "እንኳን ደህና መጡ",
    signInTitle: "ወደ BizComply ይግቡ",
    signInDescription: "የንግድ ሥራ ቦታዎንና የተገዢነት እንቅስቃሴዎችዎን ይድረሱ።",
    email: "የኢሜይል አድራሻ", emailPlaceholder: "you@company.com",
    password: "የይለፍ ቃል", passwordPlaceholder: "የይለፍ ቃልዎን ያስገቡ",
    showPassword: "የይለፍ ቃልን አሳይ", hidePassword: "የይለፍ ቃልን ደብቅ",
    signingIn: "በመግባት ላይ…", signIn: "ግባ",
    signInFailed: "መግባት አልተሳካም። እንደገና ይሞክሩ።",
    apiUnavailable: "ከBizComply API ጋር መገናኘት አልተቻለም።",
    recoveryUnavailable: "የይለፍ ቃል መመለሻ አገልግሎት የማረጋገጫ API ሲተገበር ይነቃል።",
    authenticationNote: "መለያዎ በBizComply API ይረጋገጣል። የይለፍ ቃልዎ በዚህ አሳሽ ውስጥ አይቀመጥም።",
    loginPanelTitle: "የንግድ ሥራዎን አስፈላጊ ግዴታዎች በእይታ ያቆዩ።",
    loginPanelDescription: "የንግድ መረጃን፣ ግዴታዎችን፣ ማስረጃዎችንና ክትትልን በተደራጀ መንገድ ያስተዳድሩ።",
    secureAccess: "ደህንነቱ የተጠበቀ መግቢያ · ግልጽ ምንጮች · ተግባራዊ ሂደቶች",
    english: "English", amharic: "አማርኛ",
  },
} as const;

export type MessageKey = keyof typeof messages.en;
