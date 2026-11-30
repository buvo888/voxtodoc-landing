// VoxToDoc landing test: the only file to edit before publishing.
window.VOX_CONFIG = {
  // Stripe Payment Link for the USD 1 refundable reservation. One link serves all four variants:
  // the page appends ?client_reference_id=voxtodoc_a|b|c|d so Stripe shows which variant sold.
  // While empty, the Reserve button is disabled and reads "Reservations open soon".
  stripeLink: "",

  // Optional GoatCounter site code (free, cookie-less), e.g. "voxtodoc" for voxtodoc.goatcounter.com.
  // Page views are counted as /voxtodoc/a ... /d; clicks, tries and shares as events.
  goatcounter: "",

  // Free try-it tool. Base URL of the VoxToDoc API (the Codex backend). While empty, the tool is hidden.
  apiBase: "",
  // Only for a closed beta: this value is visible to anyone who opens the page source.
  apiToken: "",
  // Free documents per browser before the page asks for a reservation.
  freeTries: 3,

  // Operator shown in the footer and on the privacy page. Must match the Stripe merchant (Algorisma).
  operator: "ALGORISMA - FZCO (IFZA, Dubai; trade licence 32189)",
  contactEmail: "office@algorisma.ae"
};
