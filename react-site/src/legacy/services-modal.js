// Original inline script from services.html, unchanged. Runs once after React has put the page markup on screen.
export function initServicesModal() {
  const modal = document.getElementById('svcModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const hiddenServiceInput = document.getElementById('selectedService');
  const form = document.getElementById('svcInquiryForm');
  
  // Open Modal with Animations when any card/image is clicked
  document.querySelectorAll('.img-card, .svc-img-wrap').forEach(card => {
    card.addEventListener('click', function() {
      let serviceName = '';
      
      // Find service name
      const h4 = this.querySelector('h4');
      if (h4) {
        serviceName = h4.innerText;
      } else {
        const wrapper = this.closest('.svc-block-inner');
        if (wrapper) {
          const h2 = wrapper.querySelector('h2');
          if (h2) serviceName = h2.innerText.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]/g, '').trim();
        }
      }
      
      if (!serviceName) serviceName = "your services";
      
      // Populate modal data
      modalBadge.innerText = `Selected: ${serviceName}`;
      hiddenServiceInput.value = serviceName;
      
      // Show Modal
      modal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Prevent body scroll
      
      // Focus first field after animation completes
      setTimeout(() => {
        document.getElementById('clientName').focus();
      }, 100);
    });
  });
  
  // Close Modal functions
  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Restore body scroll
    form.reset();
  };
  
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
  
  // Handle Form submission -> WhatsApp redirect
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const serviceName = hiddenServiceInput.value;
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const msg = document.getElementById('clientMsg').value.trim();
    
    // Build simple and professional plain-text message
    const text = [
      `Hi Creative Craft Media,`,
      ``,
      `I am interested in your ${serviceName} service.`,
      ``,
      `My Details:`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      msg ? `Message: ${msg}` : '',
      ``,
      `I am looking forward to collaborating with you!`
    ].filter(Boolean).join('\n');
    
    const encodedText = encodeURIComponent(text);
    
    // Open WhatsApp in a new tab
    window.open(`https://wa.me/919700505046?text=${encodedText}`, '_blank');
    
    // Close modal
    closeModal();
  });
}
