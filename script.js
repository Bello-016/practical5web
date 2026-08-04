const courses = [
  { code: 'COS 201', name: 'COMPUTER PROGRAMMI', units: 3, feePerUnit: 150000 },
  { code: 'SEN 201', name: 'INTRODUCTION TO SOFTWARE ENGINEERING', units: 2, feePerUnit: 100000 },
  { code: 'NUM-IFT 203', name: 'INTRODUCTION TO WEB TECHNOLOGY', units: 2, feePerUnit: 50000 },
  { code: 'NUM-IFT 201', name: 'FOUNDATIONS OF COMPUTING', units: 2, feePerUnit: 50000 },
  { code: 'CSC 203', name: 'DISCRETE STRUCTURES', units: 2, feePerUnit: 50000 },
  { code: 'ENT 211', name: 'ENTERPRENURSHIP AND INNOVATION', units: 2, feePerUnit: 50000 },
  { code: 'NUM 201', name: 'PROBLEM SOLVING', units: 2, feePerUnit: 7000 }
]

const courseList = document.getElementById('courseList');
const totalUnitsEl = document.getElementById('totalUnits');
const totalFeeEl = document.getElementById('totalFee');
const selectedCoursesEl = document.getElementById('selectedCourses');
const messageEl = document.getElementById('message');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');

function renderCourses() {
  courseList.innerHTML = courses
    .map(
      (course) => `
        <label class="course-item">
          <input class="course-checkbox" type="checkbox" value="${course.code}" />
          <div>
            <div class="course-name">${course.name}</div>
            <div class="course-meta">${course.units} units • ₦${course.feePerUnit.toLocaleString()}/unit</div>
          </div>
        </label>
      `
    )
    .join('');
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateFee() {
  const selectedCheckboxes = Array.from(document.querySelectorAll('.course-checkbox:checked'));

  if (!selectedCheckboxes.length) {
    totalUnitsEl.textContent = '0';
    totalFeeEl.textContent = '₦0';
    selectedCoursesEl.innerHTML = '';
    messageEl.textContent = 'Choose at least one course.';
    return;
  }

  const selectedCourses = courses.filter((course) =>
    selectedCheckboxes.some((checkbox) => checkbox.value === course.code)
  );

  const totalUnits = selectedCourses.reduce((sum, course) => sum + course.units, 0);
  const totalFee = selectedCourses.reduce((sum, course) => sum + course.units * course.feePerUnit, 0);

  totalUnitsEl.textContent = totalUnits.toString();
  totalFeeEl.textContent = formatCurrency(totalFee);
  selectedCoursesEl.innerHTML = selectedCourses
    .map((course) => `<li>${course.name} • ${course.units} units • ${formatCurrency(course.feePerUnit)}</li>`)
    .join('');
  messageEl.textContent = 'You are ready to register.';
}

function resetSelection() {
  document.querySelectorAll('.course-checkbox').forEach((checkbox) => {
    checkbox.checked = false;
  });
  totalUnitsEl.textContent = '0';
  totalFeeEl.textContent = '₦0';    
  selectedCoursesEl.innerHTML = '';
  messageEl.textContent = 'Selection cleared.';
}

calculateBtn.addEventListener('click', calculateFee);
resetBtn.addEventListener('click', resetSelection);

renderCourses();
