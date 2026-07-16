(function(){
    const btn = document.getElementById('themeBtn');
    const dark = localStorage.getItem('attendbox-theme') === 'dark';
    if(dark) document.body.classList.add('dark'), btn.textContent = '☀️';
    else btn.textContent = '🌙';

    btn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('attendbox-theme', isDark ? 'dark' : 'light');
      btn.textContent = isDark ? '☀️' : '🌙';
    });
})();

(function(){
    const classSelect = document.getElementById('classSelect');
    const tbody = document.querySelector('.attendance-table tbody');

    // Add options to select
    const classData = {
      bca: [
        'Aman Kumar','Neha Sharma','Rajat Verma','Priya Singh','Karan Patel',
        'Sonia Gupta','Vikram Rao','Anjali Joshi','Deepak Yadav','Ritu Mehra','Ajay Kumar'
      ],
      mca: [
        'Sameer Khan','Pooja Rana','Nitin Sharma','Sunita Verma','Rakesh Yadav',
        'Maya Bose','Tarun Das','Rina Kapoor','Harsh Patel','Nikhil Jain','Manisha S'
      ]
    };
    // Populate select options
    classSelect.innerHTML = Object.keys(classData).map(classId => 
        `<option value="${classId}">${classId.toUpperCase()}</option>`
    ).join('');

    function renderTableForClass(classId){
        const students = classData[classId] || [];
        tbody.innerHTML = students.map((name, i) => {
            const rollNo = i + 1;
            const radioName = `${classId}-attendance-${rollNo}`;
            return `
                <tr>
                    <td>${rollNo}</td>
                    <td>${name}</td>
                    <td><input type="radio" name="${radioName}" value="presen"></td>
                    <td><input type="radio" name="${radioName}" value="absent"></td>
                </tr>
            `;
        }).join('');
    }

    // initial render
    const initial = classSelect.value || classSelect.querySelector('option')?.value;
    if(initial) renderTableForClass(initial);

    // handle class changes
    classSelect.addEventListener('change', (e) => {
        renderTableForClass(e.target.value);
    });
})();

// Add this to your existing submit button event listener
document.getElementById('btn1').addEventListener('click', async () => {
    const classId = document.getElementById('classSelect').value;
    const date = document.getElementById('attendanceDate').value;
    const attendance = {};
    
    // Collect all radio inputs
    document.querySelectorAll('input[type="radio"]:checked').forEach(radio => {
        const studentId = radio.name.split('-')[2]; // Get student ID from radio name
        attendance[studentId] = radio.value;
    });
    
    try {
        const response = await fetch('save_attendance.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                classId,
                date,
                attendance
            })
        });
        
        const result = await response.json();
        if(result.success) {
            alert('Attendance saved successfully!');
        } else {
          throw new Error(result.error);
        }
    } catch(error) {
        console.error('Error saving attendance:', error);
        alert('Error saving attendance:' + error.message);
    }
});