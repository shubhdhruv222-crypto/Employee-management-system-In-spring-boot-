// Attendance Chart
new Chart(document.getElementById('attendanceChart'), {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
            label: 'Attendance %',
            data: [88,90,92,91,93,94,95,94,93,92,91,92],
            borderColor:'#4f46e5',
            fill:false,
            tension:0.4
        }]
    }
});

// Department Chart
new Chart(document.getElementById('deptChart'), {
    type: 'doughnut',
    data: {
        labels: ['IT','HR','Finance','Marketing'],
        datasets: [{
            data: [52,28,26,22],
            backgroundColor:['#4f46e5','#22c55e','#f59e0b','#ef4444']
        }]
    }
});

// Salary Chart
new Chart(document.getElementById('salaryChart'), {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
            label:'Salary Expense (₹)',
            data:[520000,550000,580000,600000,630000,680000],
            backgroundColor:'#4f46e5'
        }]
    }
});

// Leave Chart
new Chart(document.getElementById('leaveChart'), {
    type: 'pie',
    data: {
        labels:['Approved','Pending','Rejected'],
        datasets:[{
            data:[12,4,2],
            backgroundColor:['#22c55e','#facc15','#ef4444']
        }]
    }
});
