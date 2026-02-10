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
    const ctaTextElement = ctaButton.querySelector('.cta-text');
    
    if (ctaButton) {
        ctaButton.href = CTA_LINK;
    }
    
    if (ctaTextElement) {
        ctaTextElement.textContent = CTA_TEXT;
    }
});
