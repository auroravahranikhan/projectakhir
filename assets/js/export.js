/**
 * VINIX SKILL RADAR - Export Functionality
 * PDF generation and data export features
 */

// ==================== PDF EXPORT ====================

/**
 * Generate and download PDF report
 * Uses jsPDF and html2canvas libraries
 */
async function generatePDFReport() {
  // Check if jsPDF is loaded
  if (typeof window.jspdf === 'undefined') {
    showToast('PDF library not loaded. Please refresh the page.', 'error');
    return;
  }
  
  showLoading('Generating PDF...');
  
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    
    // Get assessment data
    const completedAssessments = getFromStorage('completedAssessments') || [];
    if (completedAssessments.length === 0) {
      throw new Error('No assessment data found');
    }
    
    const assessment = completedAssessments[completedAssessments.length - 1];
    const categoryInfo = getCategoryInfo(assessment.categoryId);
    const skills = getSkillsByCategory(assessment.categoryId);
    
    // PDF Configuration
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPos = margin;
    
    // ===== HEADER =====
    doc.setFillColor(59, 130, 246);
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('VINIX SKILL RADAR', pageWidth / 2, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Skill Assessment Report', pageWidth / 2, 30, { align: 'center' });
    
    yPos = 50;
    
    // ===== ASSESSMENT INFO =====
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`${categoryInfo.name} Assessment`, margin, yPos);
    
    yPos += 10;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Completed: ${formatDate(assessment.completedAt)}`, margin, yPos);
    yPos += 6;
    doc.text(`Duration: ${assessment.duration || 'N/A'}`, margin, yPos);
    yPos += 6;
    doc.text(`Skills Assessed: ${assessment.answers.length}`, margin, yPos);
    
    yPos += 15;
    
    // ===== SUMMARY SECTION =====
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('📊 Assessment Summary', margin, yPos);
    
    yPos += 10;
    
    // Calculate summary stats
    const gapAnalysis = assessment.answers.map(answer => {
      const skill = skills.find(s => s.id === answer.skillId);
      if (!skill) return null;
      return calculateSkillGap(answer.rating, skill.industryStandard);
    }).filter(Boolean);
    
    const onPar = gapAnalysis.filter(g => g.status === 'on-par').length;
    const needsWork = gapAnalysis.filter(g => g.status !== 'on-par').length;
    const avgScore = Math.round(assessment.answers.reduce((sum, a) => sum + a.rating, 0) / assessment.answers.length);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`✅ Skills meeting industry standard: ${onPar}`, margin + 5, yPos);
    yPos += 6;
    doc.text(`⚠️  Skills needing improvement: ${needsWork}`, margin + 5, yPos);
    yPos += 6;
    doc.text(`📈 Average skill level: ${avgScore}/10`, margin + 5, yPos);
    
    yPos += 15;
    
    // ===== DETAILED RESULTS TABLE =====
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('📋 Detailed Results', margin, yPos);
    
    yPos += 10;
    
    // Table header
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, yPos - 5, pageWidth - (2 * margin), 8, 'F');
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Skill', margin + 2, yPos);
    doc.text('Your Score', pageWidth - margin - 50, yPos);
    doc.text('Industry Std', pageWidth - margin - 25, yPos);
    doc.text('Gap', pageWidth - margin - 5, yPos, { align: 'right' });
    
    yPos += 8;
    
    // Table rows
    doc.setFont('helvetica', 'normal');
    
    assessment.answers.forEach((answer, index) => {
      const skill = skills.find(s => s.id === answer.skillId);
      if (!skill) return;
      
      const gap = answer.rating - skill.industryStandard;
      const gapText = gap >= 0 ? `+${gap}` : gap.toString();
      
      // Alternate row colors
      if (index % 2 === 0) {
        doc.setFillColor(250, 250, 250);
        doc.rect(margin, yPos - 5, pageWidth - (2 * margin), 7, 'F');
      }
      
      doc.setTextColor(0, 0, 0);
      doc.text(answer.skillName, margin + 2, yPos);
      doc.text(answer.rating.toString(), pageWidth - margin - 50, yPos);
      doc.text(skill.industryStandard.toString(), pageWidth - margin - 25, yPos);
      
      // Color code the gap
      if (gap >= 0) {
        doc.setTextColor(16, 185, 129); // Green
      } else if (gap >= -2) {
        doc.setTextColor(234, 179, 8); // Yellow
      } else {
        doc.setTextColor(239, 68, 68); // Red
      }
      doc.text(gapText, pageWidth - margin - 5, yPos, { align: 'right' });
      doc.setTextColor(0, 0, 0);
      
      yPos += 7;
      
      // Check if we need a new page
      if (yPos > pageHeight - 40) {
        doc.addPage();
        yPos = margin;
      }
    });
    
    yPos += 10;
    
    // ===== RECOMMENDATIONS =====
    if (yPos > pageHeight - 60) {
      doc.addPage();
      yPos = margin;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('🎯 Top Recommendations', margin, yPos);
    
    yPos += 10;
    
    const recommendations = getRecommendations(assessment.answers, assessment.categoryId);
    const topRecs = recommendations.slice(0, 5);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    topRecs.forEach((rec, index) => {
      if (yPos > pageHeight - 30) {
        doc.addPage();
        yPos = margin;
      }
      
      doc.setFont('helvetica', 'bold');
      doc.text(`${index + 1}. ${rec.skill}`, margin + 2, yPos);
      yPos += 6;
      
      doc.setFont('helvetica', 'normal');
      doc.text(`   Gap: ${Math.abs(rec.gap)} points | Priority: ${rec.priority.toUpperCase()}`, margin + 2, yPos);
      yPos += 6;
      
      // Resources (first 2)
      if (rec.resources && rec.resources.length > 0) {
        doc.setFontSize(9);
        doc.text(`   Resources:`, margin + 2, yPos);
        yPos += 5;
        
        rec.resources.slice(0, 2).forEach(resource => {
          const shortUrl = resource.url.length > 60 ? resource.url.substring(0, 60) + '...' : resource.url;
          doc.text(`   • ${resource.title}`, margin + 4, yPos);
          yPos += 4;
          doc.setTextColor(59, 130, 246);
          doc.text(`     ${shortUrl}`, margin + 6, yPos);
          doc.setTextColor(0, 0, 0);
          yPos += 5;
        });
        
        doc.setFontSize(10);
      }
      
      yPos += 3;
    });
    
    // ===== FOOTER =====
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text(
        `Generated by Vinix Skill Radar | ${formatDate(new Date())}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
      doc.text(
        `Page ${i} of ${pageCount}`,
        pageWidth - margin,
        pageHeight - 10,
        { align: 'right' }
      );
    }
    
    // Save the PDF
    const fileName = `Vinix-Skill-Radar-${categoryInfo.name.replace(/\s+/g, '-')}-${new Date().getTime()}.pdf`;
    doc.save(fileName);
    
    hideLoading();
    showToast('PDF downloaded successfully!', 'success');
    
  } catch (error) {
    console.error('Error generating PDF:', error);
    hideLoading();
    showToast('Failed to generate PDF: ' + error.message, 'error');
  }
}

/**
 * Alternative: Generate PDF from HTML (using html2canvas)
 */
async function generatePDFFromHTML() {
  if (typeof html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
    showToast('Required libraries not loaded', 'error');
    return;
  }
  
  showLoading('Generating PDF from page...');
  
  try {
    const { jsPDF } = window.jspdf;
    
    // Get the results container
    const element = document.getElementById('resultsContainer');
    if (!element) {
      throw new Error('Results container not found');
    }
    
    // Convert HTML to canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });
    
    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    const fileName = `Vinix-Skill-Radar-Results-${new Date().getTime()}.pdf`;
    pdf.save(fileName);
    
    hideLoading();
    showToast('PDF downloaded successfully!', 'success');
    
  } catch (error) {
    console.error('Error generating PDF from HTML:', error);
    hideLoading();
    showToast('Failed to generate PDF', 'error');
  }
}

// ==================== JSON EXPORT ====================

/**
 * Export assessment data as JSON
 */
function exportAsJSON() {
  const completedAssessments = getFromStorage('completedAssessments') || [];
  
  if (completedAssessments.length === 0) {
    showToast('No assessment data to export', 'warning');
    return;
  }
  
  const assessment = completedAssessments[completedAssessments.length - 1];
  
  const exportData = {
    assessment: assessment,
    exportedAt: new Date().toISOString(),
    version: '1.0.0'
  };
  
  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `vinix-skill-radar-data-${Date.now()}.json`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
  
  showToast('Data exported successfully!', 'success');
}

// ==================== CSV EXPORT ====================

/**
 * Export results as CSV
 */
function exportAsCSV() {
  const completedAssessments = getFromStorage('completedAssessments') || [];
  
  if (completedAssessments.length === 0) {
    showToast('No assessment data to export', 'warning');
    return;
  }
  
  const assessment = completedAssessments[completedAssessments.length - 1];
  const skills = getSkillsByCategory(assessment.categoryId);
  
  // CSV Header
  let csv = 'Skill Name,Category,Your Rating,Industry Standard,Gap,Status\n';
  
  // CSV Rows
  assessment.answers.forEach(answer => {
    const skill = skills.find(s => s.id === answer.skillId);
    if (!skill) return;
    
    const gap = answer.rating - skill.industryStandard;
    const gapAnalysis = calculateSkillGap(answer.rating, skill.industryStandard);
    
    csv += `"${answer.skillName}","${skill.category}",${answer.rating},${skill.industryStandard},${gap},"${gapAnalysis.status}"\n`;
  });
  
  // Download CSV
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `vinix-skill-radar-results-${Date.now()}.csv`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
  
  showToast('CSV exported successfully!', 'success');
}

// ==================== IMAGE EXPORT ====================

/**
 * Export radar chart as image
 */
async function exportChartAsImage() {
  const canvas = document.getElementById('radarChart');
  
  if (!canvas) {
    showToast('Chart not found', 'error');
    return;
  }
  
  try {
    // Convert canvas to blob
    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `vinix-skill-radar-chart-${Date.now()}.png`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
      
      showToast('Chart image downloaded!', 'success');
    });
    
  } catch (error) {
    console.error('Error exporting chart:', error);
    showToast('Failed to export chart', 'error');
  }
}

// ==================== IMPORT DATA ====================

/**
 * Import assessment data from JSON file
 */
function importFromJSON() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json';
  
  input.onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      if (!data.assessment) {
        throw new Error('Invalid data format');
      }
      
      confirmDialog(
        'Import assessment data? This will add to your existing assessments.',
        () => {
          let completedAssessments = getFromStorage('completedAssessments') || [];
          completedAssessments.push(data.assessment);
          saveToStorage('completedAssessments', completedAssessments);
          
          showToast('Data imported successfully!', 'success');
          setTimeout(() => location.reload(), 1500);
        }
      );
      
    } catch (error) {
      console.error('Error importing data:', error);
      showToast('Failed to import data: Invalid file format', 'error');
    }
  };
  
  input.click();
}

// ==================== EXPORT OPTIONS MODAL ====================

/**
 * Show export options modal
 */
function showExportOptions() {
  showModal(
    'Export Options',
    `
      <div class="export-options">
        <p>Choose how you want to export your assessment results:</p>
        <div class="export-buttons">
          <button onclick="generatePDFReport()" class="export-btn pdf">
            <span class="export-icon">📄</span>
            <div>
              <strong>PDF Report</strong>
              <small>Complete assessment report</small>
            </div>
          </button>
          
          <button onclick="exportAsCSV()" class="export-btn csv">
            <span class="export-icon">📊</span>
            <div>
              <strong>CSV File</strong>
              <small>Data for spreadsheets</small>
            </div>
          </button>
          
          <button onclick="exportChartAsImage()" class="export-btn image">
            <span class="export-icon">📈</span>
            <div>
              <strong>Chart Image</strong>
              <small>Save radar chart as PNG</small>
            </div>
          </button>
          
          <button onclick="exportAsJSON()" class="export-btn json">
            <span class="export-icon">💾</span>
            <div>
              <strong>JSON Data</strong>
              <small>Raw data backup</small>
            </div>
          </button>
        </div>
      </div>
    `,
    [
      {
        text: 'Close',
        class: 'btn-secondary'
      }
    ]
  );
}

// ==================== EXPORT ====================
window.ExportModule = {
  generatePDFReport,
  generatePDFFromHTML,
  exportAsJSON,
  exportAsCSV,
  exportChartAsImage,
  importFromJSON,
  showExportOptions
};