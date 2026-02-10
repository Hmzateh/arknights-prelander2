// ============================================
// CONFIGURATION VARIABLES
// ============================================

const CTA_TEXT = "Access Official PC Version";
const CTA_LINK = "https://www.gamazi.com/cmp/559HM1H/2CXDQH8/?sub1=22457";

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.getElementById('cta-button');
    
    if (ctaButton) {
        ctaButton.textContent = CTA_TEXT;
        ctaButton.href = CTA_LINK;
    }
});
