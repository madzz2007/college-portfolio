/**
 * Helix Core Application Script Pipeline Architecture 
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Interactive Tuition Assessment Calculation Sub-Engine
  const baseDeptSelect = document.getElementById('calc-dept');
  const scoreMetricSelect = document.getElementById('calc-grade');
  const targetFeeDisplay = document.getElementById('calculated-fee');

  function calculateTuition() {
    if (!baseDeptSelect || !scoreMetricSelect || !targetFeeDisplay) return;
    const baseFee = parseInt(baseDeptSelect.value, 10);
    const scholarshipDiscount = parseFloat(scoreMetricSelect.value);
    const totalSemesterFee = baseFee * (1 - scholarshipDiscount);
    targetFeeDisplay.innerText = "$" + totalSemesterFee.toLocaleString();
  }

  if (baseDeptSelect && scoreMetricSelect) {
    baseDeptSelect.addEventListener('change', calculateTuition);
    scoreMetricSelect.addEventListener('change', calculateTuition);
    calculateTuition(); // Bootstrap calculations dynamically 
  }

  // 2. Interactive Event Sorting Vector Array Configuration
  const filterButtons = document.querySelectorAll('.dynamic-filter');
  const eventCards = document.querySelectorAll('.event-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const selectedFilter = e.currentTarget.getAttribute('data-filter');

      // Update functional CSS view classes on buttons
      filterButtons.forEach(btn => {
        btn.className = "px-4 py-2 rounded-md hover:bg-slate-300/50 transition dynamic-filter";
      });
      e.currentTarget.className = "bg-blue-900 text-white px-4 py-2 rounded-md shadow-sm transition dynamic-filter";

      // Card display processing
      eventCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (selectedFilter === 'all' || category === selectedFilter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 3. User Interaction Global Declarations
  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Application Sent Successfully!');
    });
  }

  const queryButton = document.getElementById('send-query');
  if (queryButton) {
    queryButton.addEventListener('click', () => {
      const textInput = document.getElementById('query-text');
      if(textInput && textInput.value.trim() !== "") {
         alert('Query Logged');
         textInput.value = "";
      } else {
         alert('Please input a proper question descriptor values.');
      }
    });
  }

  const downloadReg = document.getElementById('download-reg');
  if (downloadReg) {
    downloadReg.addEventListener('click', () => alert('Downloading Regulation 2026 PDF Framework...'));
  }

  const downloadCse = document.getElementById('download-cse');
  if (downloadCse) {
    downloadCse.addEventListener('click', () => alert('Downloading CSE Syllabus...'));
  }
});