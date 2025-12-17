// Sample data for charts
const barChartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [{
        label: 'Sales',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
    }]
};

const lineChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
        label: 'Revenue',
        data: [1000, 1500, 1200, 1800],
        fill: false,
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.1
    }]
};

const pieChartData = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
        data: [300, 50, 100],
        backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 205, 86, 0.6)'
        ],
        borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 205, 86, 1)'
        ],
        borderWidth: 1
    }]
};

// Initialize charts
function initCharts() {
    const barCtx = document.getElementById('barChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: barChartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly Sales'
                }
            }
        }
    });

    const lineCtx = document.getElementById('lineChart').getContext('2d');
    new Chart(lineCtx, {
        type: 'line',
        data: lineChartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Weekly Revenue'
                }
            }
        }
    });

    const pieCtx = document.getElementById('pieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'pie',
        data: pieChartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Traffic Sources'
                }
            }
        }
    });
}

// Update metrics with random data
function updateMetrics() {
    document.getElementById('total-users').textContent = Math.floor(Math.random() * 1000) + 1000;
    document.getElementById('revenue').textContent = '$' + (Math.floor(Math.random() * 10000) + 10000).toLocaleString();
    document.getElementById('orders').textContent = Math.floor(Math.random() * 500) + 500;
}

// Refresh data on button click
document.getElementById('refresh-btn').addEventListener('click', function() {
    updateMetrics();
    // In a real application, you would fetch new data from an API here
    alert('Data refreshed!');
});

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    updateMetrics();
});
