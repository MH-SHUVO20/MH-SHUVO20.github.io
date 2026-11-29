/* Click-to-load resume PDF viewer with explicit loading and fallback UI */

document.addEventListener('DOMContentLoaded', () => {
  const pdfPath = window.PORTFOLIO_DATA?.personal?.resumePDF;
  const embed = document.querySelector('.resume-pdf-embed');
  if (!pdfPath || !embed) return;

  const openTargets = [
    document.getElementById('resumeNoticeLink'),
    document.querySelector('.resume-actions-bar .btn-view'),
  ];
  const downloadTargets = [
    document.querySelector('.resume-actions-bar .btn-dl'),
  ];

  openTargets.forEach(link => {
    if (!link) return;
    link.href = pdfPath;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  downloadTargets.forEach(link => {
    if (!link) return;
    link.href = pdfPath;
    link.setAttribute('download', '');
  });

  embed.innerHTML = `
    <div class="resume-preview-shell" id="resumePreviewShell">
      <div class="resume-fallback-icon" aria-hidden="true"><i class="fas fa-file-lines"></i></div>
      <h4>Inline PDF preview</h4>
      <p>Load the embedded PDF viewer inside this frame, or use the buttons below to open or download directly.</p>
      <div class="resume-fallback-actions">
        <button type="button" class="btn-view" id="loadResumePreviewBtn">
          <i class="fas fa-eye" aria-hidden="true"></i> Load PDF Preview
        </button>
      </div>
    </div>
  `;

  const loadPreviewBtn = document.getElementById('loadResumePreviewBtn');
  if (!loadPreviewBtn) return;

  loadPreviewBtn.addEventListener('click', () => {
    loadPreviewBtn.disabled = true;
    loadPreviewBtn.textContent = 'Loading preview...';
    embed.classList.add('is-loaded');
    embed.innerHTML = `
      <object
        id="resumePdfObject"
        data="${pdfPath}#view=FitH"
        type="application/pdf"
        width="1000"
        height="720"
        class="resume-pdf-object">
        <iframe
          id="resumePdfFrame"
          width="1000"
          height="720"
          src="${pdfPath}#view=FitH"
          title="Md. Mehedi Hasan Shuvo Resume"
          loading="lazy">
        </iframe>
        <div class="resume-pdf-fallback" id="resumePdfFallback">
          <div class="resume-fallback-icon" aria-hidden="true"><i class="fas fa-file-pdf"></i></div>
          <h3>Inline PDF preview is unavailable</h3>
          <p>Your browser blocks embedded PDFs. Use the buttons below to open or download the resume.</p>
          <div class="resume-fallback-actions">
            <a href="${pdfPath}" target="_blank" rel="noopener noreferrer" class="btn-view">
              <i class="fas fa-external-link-alt" aria-hidden="true"></i> Open PDF
            </a>
            <a href="${pdfPath}" download class="btn-dl">
              <i class="fas fa-download" aria-hidden="true"></i> Download PDF
            </a>
          </div>
        </div>
      </object>
    `;
  }, { once: true });
});
