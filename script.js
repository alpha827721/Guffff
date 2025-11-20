document.addEventListener('DOMContentLoaded', function() {
    initNotifications();
    initTabs();
    initPeriodSelector();
    initNavigation();
});
function initNotifications() {
    const notificationBell = document.getElementById('notificationBell');
    const notificationPanel = document.getElementById('notificationPanel');
    const closeNotifications = document.getElementById('closeNotifications');
    if (notificationBell) {
        notificationBell.addEventListener('click', function() {
            notificationPanel.classList.toggle('active');
        });
    }
    if (closeNotifications) {
        closeNotifications.addEventListener('click', function() {
            notificationPanel.classList.remove('active');
        });
    }
    document.addEventListener('click', function(e) {
        if (notificationPanel && !notificationPanel.contains(e.target) && !notificationBell.contains(e.target)) {
            notificationPanel.classList.remove('active');
        }
    });
}
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            this.classList.add('active');
            const activeTab = document.getElementById(tabName);
            if (activeTab) {
                activeTab.classList.add('active');
            }
        });
    });
}
function initPeriodSelector() {
    const periodButtons = document.querySelectorAll('.period-btn');
    const dataBoxes = document.querySelectorAll('.data-box');
    const periodData = {
        oggi: {earnings: '$245.50', registered: '5', label1: 'Guadagni Oggi', label2: 'Registrati Oggi'},
        settimana: {earnings: '$1,234.75', registered: '12', label1: 'Guadagni Settimana', label2: 'Registrati Settimana'},
        mese: {earnings: '$8,450.00', registered: '45', label1: 'Guadagni Mese', label2: 'Registrati Mese'}
    };
    periodButtons.forEach(button => {
        button.addEventListener('click', function() {
            const period = this.getAttribute('data-period');
            periodButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            if (dataBoxes.length >= 2) {
                const data = periodData[period];
                dataBoxes[0].querySelector('.data-label').textContent = data.label1;
                dataBoxes[0].querySelector('.data-value').textContent = data.earnings + ' USDT';
                dataBoxes[1].querySelector('.data-label').textContent = data.label2;
                dataBoxes[1].querySelector('.data-value').textContent = data.registered;
            }
        });
    });
}
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copiato negli appunti!');
    });
}