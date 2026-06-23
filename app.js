document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- DOM Elements ---
  // Inputs
  const inputFullname = document.getElementById('input-fullname');
  const inputTitle = document.getElementById('input-title');
  const inputDepartment = document.getElementById('input-department');
  const inputPhone1 = document.getElementById('input-phone1');
  const inputPhone2 = document.getElementById('input-phone2');
  const inputEmail = document.getElementById('input-email');
  const inputWebsite = document.getElementById('input-website');
  const inputAddress = document.getElementById('input-address');
  const toggleCardBg = document.getElementById('toggle-card-bg');

  // Signature Preview Elements
  const sigFullname = document.getElementById('sig-fullname');
  const sigTitle = document.getElementById('sig-title');
  const sigDepartment = document.getElementById('sig-department');
  const sigPhone1 = document.getElementById('sig-phone1');
  const sigPhone2 = document.getElementById('sig-phone2');
  const sigEmailLink = document.getElementById('sig-email-link');
  const sigWebsiteLink = document.getElementById('sig-website-link');
  const sigAddress = document.getElementById('sig-address');
  const sigContactBox = document.getElementById('sig-contact-box');
  const sigRowPhones = document.getElementById('sig-row-phones');

  // Action Buttons
  const btnCopyHtml = document.getElementById('btn-copy-html');
  const btnDownloadHtml = document.getElementById('btn-download-html');
  const btnExportPng = document.getElementById('btn-export-png');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  // --- Base64 Assets Cache ---
  const assetBase64 = {
    logo: '',
    portable: '',
    phoneFix: '',
    website: '',
    email: '',
    location: ''
  };

  // Convert an image URL to Base64
  async function toBase64(url) {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("Base64 fetch error for: " + url, e);
      return url; // fallback to original path
    }
  }

  // Load all assets into base64 cache and update DOM image src attributes
  async function loadAssets() {
    assetBase64.logo = await toBase64('/LOGO.png');
    assetBase64.portable = await toBase64('/portable.png');
    assetBase64.phoneFix = await toBase64('/phone-fix.png');
    assetBase64.website = await toBase64('/website.png');
    assetBase64.email = await toBase64('/email.png');
    assetBase64.location = await toBase64('/location.png');

    // Update DOM images immediately
    document.getElementById('sig-logo-img').src = assetBase64.logo || '/LOGO.png';
    document.getElementById('sig-icon-portable').src = assetBase64.portable || '/portable.png';
    document.getElementById('sig-icon-phone-fix').src = assetBase64.phoneFix || '/phone-fix.png';
    document.getElementById('sig-icon-website').src = assetBase64.website || '/website.png';
    document.getElementById('sig-icon-email').src = assetBase64.email || '/email.png';
    document.getElementById('sig-icon-location').src = assetBase64.location || '/location.png';

    // Refresh signature
    updateSignature();
  }

  // --- Real-Time Update Logic ---
  function updateSignature() {
    // 1. Text & Basic info
    sigFullname.textContent = inputFullname.value.trim() || 'Votre Nom';
    sigTitle.textContent = inputTitle.value.trim() || 'Votre Poste';
    
    // Department (Hide parent line if empty)
    const deptValue = inputDepartment.value.trim();
    if (deptValue) {
      sigDepartment.textContent = deptValue;
      sigDepartment.style.display = 'block';
    } else {
      sigDepartment.style.display = 'none';
    }

    // Phones
    const phone1Val = inputPhone1.value.trim();
    const phone2Val = inputPhone2.value.trim();
    
    const textStyle = toggleCardBg.checked ? 'color: #ffffff;' : 'color: #243141;';
    
    let phoneHtml = '';
    if (phone1Val) {
      phoneHtml += `
        <img id="sig-icon-portable" src="${assetBase64.portable || '/portable.png'}" alt="Mobile" style="vertical-align: middle; margin-right: 6px; border: 0; height: 13px; width: auto; display: inline-block;">
        <span id="sig-phone1" style="vertical-align: middle; ${textStyle}">${phone1Val}</span>
      `;
    }
    if (phone2Val) {
      if (phone1Val) phoneHtml += '&nbsp;&nbsp;&nbsp;&nbsp;'; // spacing
      phoneHtml += `
        <img id="sig-icon-phone-fix" src="${assetBase64.phoneFix || '/phone-fix.png'}" alt="Tél" style="vertical-align: middle; margin-right: 6px; border: 0; height: 13px; width: auto; display: inline-block;">
        <span id="sig-phone2" style="vertical-align: middle; ${textStyle}">${phone2Val}</span>
      `;
    }

    // If both empty, hide the phone row entirely
    if (!phone1Val && !phone2Val) {
      sigRowPhones.style.display = 'none';
    } else {
      sigRowPhones.style.display = 'table-row';
      sigRowPhones.innerHTML = `<td valign="top" style="padding-bottom: 8px; white-space: nowrap;">${phoneHtml}</td>`;
    }

    // Website Link
    const websiteVal = inputWebsite.value.trim();
    if (websiteVal) {
      sigWebsiteLink.textContent = websiteVal;
      // Ensure it starts with http/https for href
      const webHref = websiteVal.startsWith('http') ? websiteVal : `https://${websiteVal}`;
      sigWebsiteLink.setAttribute('href', webHref);
      sigWebsiteLink.parentElement.parentElement.style.display = 'table-row';
    } else {
      sigWebsiteLink.parentElement.parentElement.style.display = 'none';
    }

    // Email Link
    const emailVal = inputEmail.value.trim();
    if (emailVal) {
      sigEmailLink.textContent = emailVal;
      sigEmailLink.setAttribute('href', `mailto:${emailVal}`);
      sigEmailLink.parentElement.parentElement.style.display = 'table-row';
    } else {
      sigEmailLink.parentElement.parentElement.style.display = 'none';
    }

    // Address
    const addressVal = inputAddress.value.trim();
    if (addressVal) {
      sigAddress.textContent = addressVal;
      sigAddress.parentElement.parentElement.style.display = 'table-row';
    } else {
      sigAddress.parentElement.parentElement.style.display = 'none';
    }

    // Background color Toggle
    if (toggleCardBg.checked) {
      sigContactBox.style.backgroundColor = '#243141';
      sigContactBox.style.padding = '15px 20px';
      
      // Make text elements inside white
      sigWebsiteLink.style.color = '#ffffff';
      sigEmailLink.style.color = '#ffffff';
      if (document.getElementById('sig-phone1')) document.getElementById('sig-phone1').style.color = '#ffffff';
      if (document.getElementById('sig-phone2')) document.getElementById('sig-phone2').style.color = '#ffffff';
      sigAddress.style.color = '#ffffff';
    } else {
      sigContactBox.style.backgroundColor = 'transparent';
      sigContactBox.style.padding = '15px 0';
      
      // Make text elements inside dark slate (match the brand color)
      sigWebsiteLink.style.color = '#243141';
      sigEmailLink.style.color = '#243141';
      if (document.getElementById('sig-phone1')) document.getElementById('sig-phone1').style.color = '#243141';
      if (document.getElementById('sig-phone2')) document.getElementById('sig-phone2').style.color = '#243141';
      sigAddress.style.color = '#243141';
    }
  }

  // Bind input events
  const inputs = [
    inputFullname, inputTitle, inputDepartment, 
    inputPhone1, inputPhone2, inputEmail, 
    inputWebsite, inputAddress
  ];
  inputs.forEach(input => {
    input.addEventListener('input', updateSignature);
  });
  toggleCardBg.addEventListener('change', updateSignature);

  // Trigger asset loading
  loadAssets();

  // --- Toast helper ---
  function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    if (type === 'error') {
      toast.style.background = '#ef4444';
      toast.querySelector('.toast-icon').setAttribute('data-lucide', 'alert-circle');
    } else {
      toast.style.background = '#10b981';
      toast.querySelector('.toast-icon').setAttribute('data-lucide', 'check-circle');
    }
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
    toast.classList.remove('hidden');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }

  // --- Clean Signature HTML Generator for Copy/Download ---
  function getCleanSignatureHTML() {
    // Clone signature-capture-target to clean and prepare for copy
    const captureArea = document.getElementById('signature-capture-target');
    
    // Create clean clone
    const clone = captureArea.cloneNode(true);
    
    // Strip standard class lists to prevent collisions
    clone.removeAttribute('class');
    clone.removeAttribute('id');
    
    const table = clone.querySelector('table');
    
    // Ensure table matches perfectly
    return table.outerHTML;
  }

  // --- Copy HTML to Clipboard ---
  btnCopyHtml.addEventListener('click', async () => {
    const htmlString = getCleanSignatureHTML();
    try {
      // Use modern clipboard api
      await navigator.clipboard.writeText(htmlString);
      showToast('Code HTML copié dans le presse-papiers !');
    } catch (err) {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = htmlString;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Code HTML copié dans le presse-papiers !');
      } catch (err2) {
        showToast('Échec de la copie. Veuillez copier manuellement.', 'error');
      }
      document.body.removeChild(textarea);
    }
  });

  // --- Download HTML File ---
  btnDownloadHtml.addEventListener('click', () => {
    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Signature Bénin Manutentions</title>
</head>
<body style="margin: 0; padding: 20px; background-color: #f1f5f9;">
  ${getCleanSignatureHTML()}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Format filename based on full name
    const rawName = inputFullname.value.trim() || 'signature';
    const formattedName = rawName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    link.download = `signature_${formattedName}.html`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Signature HTML téléchargée !');
  });

  // --- Export PNG Image ---
  btnExportPng.addEventListener('click', () => {
    const captureArea = document.getElementById('signature-capture-target');
    
    // Add loading state style
    btnExportPng.style.opacity = '0.7';
    btnExportPng.querySelector('span').textContent = 'Génération...';

    // We render the element with high resolution (scale 2) for retina screens
    html2canvas(captureArea, {
      backgroundColor: null, // Transparent background
      scale: 2,
      useCORS: true,
      logging: false
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imgData;
      
      const rawName = inputFullname.value.trim() || 'signature';
      const formattedName = rawName.toLowerCase().replace(/[^a-z0-9]/g, '_');
      link.download = `signature_${formattedName}.png`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Reset button state
      btnExportPng.style.opacity = '1';
      btnExportPng.querySelector('span').textContent = 'Exporter en PNG';
      showToast('Image PNG téléchargée !');
    }).catch(err => {
      console.error(err);
      btnExportPng.style.opacity = '1';
      btnExportPng.querySelector('span').textContent = 'Exporter en PNG';
      showToast('Erreur lors de la capture PNG.', 'error');
    });
  });

  // Run initial update on load
  updateSignature();
});
