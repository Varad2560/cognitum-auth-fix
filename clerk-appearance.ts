// Drop-in for authPageAppearance in src/components/auth/AuthPageFrame.tsx.
// Matches the Cognitum sign-up design (cognitum-site repo, signup.html + auth.css).
// No extra package needed: uses Clerk's `variables` + `elements` appearance API.

export const authPageAppearance = {
  layout: {
    logoImageUrl: "/cognitum-mark.png", // copy assets/cognitum-mark.png to /public
    socialButtonsVariant: "blockButton",
  },
  variables: {
    colorBackground: "#1b161b",      // card
    colorText: "#f3e9de",            // cream headings
    colorTextSecondary: "#a99aa3",   // body / sub copy
    colorPrimary: "#f3e9de",         // primary button (cream)
    colorTextOnPrimaryBackground: "#201820",
    colorInputBackground: "#171419",
    colorInputText: "#ffffff",
    colorNeutral: "#f3e9de",
    colorDanger: "#ff8a8a",
    borderRadius: "14px",
    fontFamily: 'Geist, "Segoe UI", system-ui, sans-serif',
  },
  elements: {
    rootBox: { width: "100%" },
    card: { background: "#1b161b", border: "1px solid #2e262d", borderRadius: "24px", boxShadow: "none" },
    headerTitle: { color: "#f3e9de", fontWeight: 500, letterSpacing: "-0.03em" },
    headerSubtitle: { color: "#a99aa3" },
    socialButtonsBlockButton: { background: "#1b171d", border: "1px solid #60515d", color: "#ffffff", borderRadius: "99px", minHeight: "52px" },
    formButtonPrimary: { background: "#f3e9de", color: "#201820", borderRadius: "99px", minHeight: "52px", "&:hover": { background: "#fffbf6" } },
    formFieldInput: { background: "#171419", border: "1px solid #60515d", color: "#ffffff", minHeight: "52px" },
    otpCodeFieldInput: { background: "#171419", border: "1px solid #60515d", color: "#ffffff" },
    dividerLine: { background: "#2e262d" },
    dividerText: { color: "#6f6369" },
    footer: { background: "transparent" },
    footerActionText: { color: "#a99aa3" },
    footerActionLink: { color: "#e8c1d8" },
  },
} as const;

// Page background behind the card: #0f0c0f
