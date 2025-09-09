// Smart Student Hub Application JavaScript
class Unilog {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'dashboard';
        this.activities = [];
        this.notifications = [];
        
        // Sample data from the application_data_json
        this.sampleData = {
            students: [
                {
                    id: "STU001",
                    name: "Priya Sharma",
                    rollNumber: "2021CSE001",
                    department: "Computer Science",
                    year: "3rd Year",
                    email: "priya.sharma@college.edu",
                    avatar: "PS",
                    gpa: 8.7,
                    attendance: 92,
                    activitiesCount: 24,
                    portfolioViews: 156,
                    recentActivities: [
                        {type: "Conference", title: "AI/ML Symposium 2025", status: "approved", date: "2025-08-15"},
                        {type: "Certification", title: "AWS Cloud Practitioner", status: "pending", date: "2025-08-20"},
                        {type: "Internship", title: "Summer Internship at TechCorp", status: "approved", date: "2025-07-01"}
                    ]
                },
                {
                    id: "STU002", 
                    name: "Arjun Patel",
                    rollNumber: "2021ECE007",
                    department: "Electronics",
                    year: "3rd Year",
                    email: "arjun.patel@college.edu",
                    avatar: "AP",
                    gpa: 8.3,
                    attendance: 88,
                    activitiesCount: 18,
                    portfolioViews: 89,
                    recentActivities: [
                        {type: "Competition", title: "National Robotics Challenge", status: "approved", date: "2025-08-10"},
                        {type: "Workshop", title: "IoT Development Workshop", status: "approved", date: "2025-07-28"},
                        {type: "Volunteering", title: "College Tech Fest Organization", status: "pending", date: "2025-08-22"}
                    ]
                }
            ],
            faculty: [
                {
                    id: "FAC001",
                    name: "Dr. Rajesh Kumar",
                    department: "Computer Science",
                    designation: "Associate Professor",
                    email: "rajesh.kumar@college.edu",
                    pendingApprovals: 12,
                    studentsSupervised: 45,
                    avatar: "RK"
                }
            ],
            institutionStats: {
                totalStudents: 15420,
                totalFaculty: 850,
                totalActivities: 45680,
                naacGrade: "A++",
                nirfRanking: 47,
                monthlyGrowth: 12.5,
                portfoliosGenerated: 8945,
                averageActivitiesPerStudent: 16.8
            },
            dashboardMetrics: {
                studentsActive: 14250,
                activitiesPending: 234,
                portfoliosDownloaded: 1456,
                integrationsActive: 12,
                systemUptime: "99.8%"
            },
            activityTypes: [
                {name: "Conferences", count: 8650, growth: "+15%"},
                {name: "Workshops", count: 12340, growth: "+8%"}, 
                {name: "Certifications", count: 9870, growth: "+22%"},
                {name: "Internships", count: 5430, growth: "+18%"},
                {name: "Competitions", count: 4560, growth: "+12%"},
                {name: "Community Service", count: 4830, growth: "+9%"}
            ],
            naacReportData: {
                criterion1: {score: 95, maxScore: 100, title: "Curricular Aspects"},
                criterion2: {score: 88, maxScore: 100, title: "Teaching-Learning and Evaluation"},
                criterion3: {score: 92, maxScore: 100, title: "Research, Innovation and Extension"},
                criterion4: {score: 87, maxScore: 100, title: "Infrastructure and Learning Resources"},
                criterion5: {score: 90, maxScore: 100, title: "Student Support and Progression"},
                criterion6: {score: 85, maxScore: 100, title: "Governance, Leadership and Management"},
                criterion7: {score: 89, maxScore: 100, title: "Institutional Values and Best Practices"}
            }
        };

        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupGlobalHandlers();
                this.bindEvents();
                this.loadNotifications();
            });
        } else {
            this.setupGlobalHandlers();
            this.bindEvents();
            this.loadNotifications();
        }
    }

    setupGlobalHandlers() {
        // Make methods available globally for onclick handlers
        window.showLogin = () => this.showLogin();
        window.hideLogin = () => this.hideLogin();
        window.demoLogin = (role) => this.demoLogin(role);
        window.logout = () => this.logout();
        window.showActivityModal = () => this.showActivityModal();
        window.hideActivityModal = () => this.hideActivityModal();
        window.showPortfolioModal = () => this.showPortfolioModal();
        window.hidePortfolioModal = () => this.hidePortfolioModal();
        window.downloadPortfolio = () => this.downloadPortfolio();
        window.sharePortfolio = () => this.sharePortfolio();
        window.app = this; // Make entire app available globally

        console.log('Global handlers set up');
    }

    bindEvents() {
        console.log('Binding events...');

        // Use event delegation for better reliability
        document.addEventListener('click', (e) => {
            const target = e.target.closest('button, .action-card, .nav-item');
            if (!target) return;

            // Handle demo login buttons
            if (target.textContent.includes('Student Demo')) {
                e.preventDefault();
                console.log('Student Demo clicked');
                this.demoLogin('student');
                return;
            }
            
            if (target.textContent.includes('Faculty Demo')) {
                e.preventDefault();
                console.log('Faculty Demo clicked');
                this.demoLogin('faculty');
                return;
            }
            
            if (target.textContent.includes('Admin Demo')) {
                e.preventDefault();
                console.log('Admin Demo clicked');
                this.demoLogin('admin');
                return;
            }

            // Handle login button
            if (target.textContent.includes('Login') && !target.textContent.includes('Demo')) {
                e.preventDefault();
                console.log('Login button clicked');
                this.showLogin();
                return;
            }

            // Handle logout button
            if (target.textContent.includes('Logout')) {
                e.preventDefault();
                console.log('Logout button clicked');
                this.logout();
                return;
            }

            // Handle navigation items
            if (target.classList.contains('nav-item') && target.dataset.page) {
                e.preventDefault();
                console.log('Navigation item clicked:', target.dataset.page);
                this.navigateTo(target.dataset.page);
                return;
            }

            // Handle action cards
            if (target.classList.contains('action-card') || target.closest('.action-card')) {
                e.preventDefault();
                const actionCard = target.classList.contains('action-card') ? target : target.closest('.action-card');
                const text = actionCard.textContent;
                
                if (text.includes('Upload Activity')) {
                    console.log('Upload Activity clicked');
                    this.showActivityModal();
                } else if (text.includes('Generate Portfolio') || text.includes('Preview Portfolio')) {
                    console.log('Portfolio clicked');
                    this.showPortfolioModal();
                } else if (text.includes('View Activities')) {
                    console.log('View Activities clicked');
                    this.navigateTo('activities');
                } else if (text.includes('Pending Approvals')) {
                    console.log('Pending Approvals clicked');
                    this.navigateTo('approvals');
                } else if (text.includes('My Students')) {
                    console.log('My Students clicked');
                    this.navigateTo('students');
                } else if (text.includes('Analytics') || text.includes('System Analytics')) {
                    console.log('Analytics clicked');
                    this.navigateTo('analytics');
                } else if (text.includes('Generate NAAC Report')) {
                    console.log('NAAC Report clicked');
                    this.navigateTo('reports');
                } else if (text.includes('User Management')) {
                    console.log('User Management clicked');
                    this.navigateTo('users');
                } else if (text.includes('Download PDF')) {
                    this.downloadPortfolio();
                } else if (text.includes('Share Portfolio')) {
                    this.sharePortfolio();
                } else if (text.includes('Generate NAAC Report')) {
                    this.generateNAACReport();
                }
                return;
            }

            // Handle approval buttons
            if (target.classList.contains('action-btn--approve')) {
                e.preventDefault();
                const row = target.closest('tr');
                if (row) {
                    const cells = row.querySelectorAll('td');
                    const student = cells[0]?.textContent;
                    const activity = cells[1]?.textContent;
                    this.approveActivity(student, activity);
                }
                return;
            }

            if (target.classList.contains('action-btn--reject')) {
                e.preventDefault();
                const row = target.closest('tr');
                if (row) {
                    const cells = row.querySelectorAll('td');
                    const student = cells[0]?.textContent;
                    const activity = cells[1]?.textContent;
                    this.rejectActivity(student, activity);
                }
                return;
            }
        });

        // Handle modal overlays
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                e.target.closest('.modal').classList.add('hidden');
            }
            
            // Handle modal close buttons
            if (e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
                e.preventDefault();
                const modal = e.target.closest('.modal');
                if (modal) modal.classList.add('hidden');
            }
        });

        // Handle form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.classList.contains('login-form')) {
                this.handleLogin(e);
            } else if (e.target.id === 'activityForm') {
                this.handleActivitySubmission(e);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        console.log('Events bound successfully');
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email')?.value || '';
        const password = document.getElementById('password')?.value || '';
        const role = document.getElementById('role')?.value || 'student';

        this.showLoading();

        fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, role })
        })
        .then(res => res.json())
        .then(data => {
            this.hideLoading();
            if (data && data.success) {
                // use server-provided user profile
                this.currentUser = data.user;
                // optionally store token for future API calls
                if (data.token && window.localStorage) localStorage.setItem('ssh_token', data.token);
                this.hideLogin();
                this.showApp();
                this.setupNavigation();
                this.loadDashboard();
                this.showToast('Logged in successfully', 'success');
            } else {
                this.showToast(data.message || 'Invalid credentials', 'error');
            }
        })
        .catch(err => {
            this.hideLoading();
            console.error(err);
            this.showToast('Network error during login', 'error');
        });
    }

    demoLogin(role) {
        console.log(`Demo login initiated for role: ${role}`);
        this.showLoading();
        
        setTimeout(() => {
            let email = '';
            switch(role) {
                case 'student':
                    email = 'priya.sharma@college.edu';
                    break;
                case 'faculty':
                    email = 'rajesh.kumar@college.edu';
                    break;
                case 'admin':
                    email = 'admin@college.edu';
                    break;
            }
            
            this.login(role, email);
            this.hideLoading();
            this.showToast(`Welcome to Smart Student Hub ${role} dashboard!`, 'success');
        }, 1000);
    }

    login(role, email) {
        console.log(`Logging in as ${role} with email: ${email}`);
        
        // Set current user based on role
        switch(role) {
            case 'student':
                this.currentUser = {
                    ...this.sampleData.students[0],
                    role: 'student'
                };
                break;
            case 'faculty':
                this.currentUser = {
                    ...this.sampleData.faculty[0],
                    role: 'faculty'
                };
                break;
            case 'admin':
                this.currentUser = {
                    id: 'ADM001',
                    name: 'Administrator',
                    email: 'admin@college.edu',
                    role: 'admin',
                    avatar: 'AD'
                };
                break;
        }

        console.log('Current user set:', this.currentUser);

        this.hideLogin();
        this.showApp();
        this.setupNavigation();
        this.loadDashboard();
    }

    logout() {
        console.log('Logging out...');
        this.currentUser = null;
        this.hideApp();
        this.showLanding();
        this.showToast('Logged out successfully', 'info');
    }

    showApp() {
        const landingPage = document.getElementById('landingPage');
        const appLayout = document.getElementById('appLayout');
        
        if (landingPage) landingPage.classList.remove('active');
        if (appLayout) appLayout.classList.remove('hidden');
        
        console.log('App shown');
    }

    hideApp() {
        const appLayout = document.getElementById('appLayout');
        if (appLayout) appLayout.classList.add('hidden');
        console.log('App hidden');
    }

    showLanding() {
        const landingPage = document.getElementById('landingPage');
        if (landingPage) landingPage.classList.add('active');
        console.log('Landing page shown');
    }

    showLogin() {
        const modal = document.getElementById('loginModal');
        if (modal) modal.classList.remove('hidden');
        console.log('Login modal shown');
    }

    hideLogin() {
        const modal = document.getElementById('loginModal');
        if (modal) modal.classList.add('hidden');
        console.log('Login modal hidden');
    }

    setupNavigation() {
        const sidebarNav = document.getElementById('sidebarNav');
        const userProfile = document.getElementById('userProfile');
        
        if (!sidebarNav || !userProfile) {
            console.error('Navigation elements not found');
            return;
        }
        
        // Setup user profile
        userProfile.innerHTML = `
            <div class="user-avatar">${this.currentUser.avatar || this.currentUser.name.substring(0, 2)}</div>
            <div class="user-name">${this.currentUser.name}</div>
            <div class="user-role">${this.currentUser.role.charAt(0).toUpperCase() + this.currentUser.role.slice(1)}</div>
        `;

        // Setup navigation based on role
        let navItems = [];
        
        switch(this.currentUser.role) {
            case 'student':
                navItems = [
                    {id: 'dashboard', icon: 'tachometer-alt', label: 'Dashboard'},
                    {id: 'activities', icon: 'tasks', label: 'My Activities'},
                    {id: 'upload', icon: 'upload', label: 'Upload Activity'},
                    {id: 'portfolio', icon: 'file-user', label: 'My Portfolio'},
                    {id: 'progress', icon: 'chart-line', label: 'Progress Tracking'},
                    {id: 'settings', icon: 'cog', label: 'Settings'}
                ];
                break;
            case 'faculty':
                navItems = [
                    {id: 'dashboard', icon: 'tachometer-alt', label: 'Dashboard'},
                    {id: 'approvals', icon: 'check-circle', label: 'Pending Approvals'},
                    {id: 'students', icon: 'users', label: 'My Students'},
                    {id: 'analytics', icon: 'chart-bar', label: 'Analytics'},
                    {id: 'reports', icon: 'file-alt', label: 'Reports'},
                    {id: 'settings', icon: 'cog', label: 'Settings'}
                ];
                break;
            case 'admin':
                navItems = [
                    {id: 'dashboard', icon: 'tachometer-alt', label: 'Dashboard'},
                    {id: 'analytics', icon: 'chart-bar', label: 'Institutional Analytics'},
                    {id: 'reports', icon: 'file-alt', label: 'NAAC Reports'},
                    {id: 'users', icon: 'users-cog', label: 'User Management'},
                    {id: 'integrations', icon: 'plug', label: 'Integrations'},
                    {id: 'settings', icon: 'cog', label: 'System Settings'}
                ];
                break;
        }

        sidebarNav.innerHTML = navItems.map(item => `
            <button class="nav-item ${item.id === 'dashboard' ? 'active' : ''}" data-page="${item.id}">
                <i class="fas fa-${item.icon}"></i>
                ${item.label}
            </button>
        `).join('');

        console.log('Navigation setup complete for role:', this.currentUser.role);
    }

    navigateTo(page) {
        console.log(`Navigating to page: ${page}`);
        
        // Update active navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        // Update page title
        const pageTitle = document.getElementById('pageTitle');
        const titles = {
            dashboard: 'Dashboard',
            activities: 'My Activities',
            upload: 'Upload Activity',
            portfolio: 'My Portfolio',
            progress: 'Progress Tracking',
            approvals: 'Pending Approvals',
            students: 'My Students',
            analytics: 'Analytics',
            reports: 'Reports',
            users: 'User Management',
            integrations: 'Integrations',
            settings: 'Settings'
        };
        if (pageTitle) {
            pageTitle.textContent = titles[page] || 'Dashboard';
        }

        this.currentPage = page;
        this.loadPageContent(page);
    }

    loadPageContent(page) {
        console.log(`Loading content for page: ${page}`);
        
        switch(page) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'activities':
                this.loadActivities();
                break;
            case 'upload':
                this.showActivityModal();
                // Don't change navigation, stay on current page
                break;
            case 'portfolio':
                this.loadPortfolio();
                break;
            case 'progress':
                this.loadProgress();
                break;
            case 'approvals':
                this.loadApprovals();
                break;
            case 'students':
                this.loadStudents();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'reports':
                this.loadReports();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'integrations':
                this.loadIntegrations();
                break;
            case 'settings':
                this.loadSettings();
                break;
            default:
                this.loadDashboard();
        }
    }

    loadDashboard() {
        console.log('Loading dashboard for role:', this.currentUser?.role);
        
        if (this.currentUser?.role === 'student') {
            this.loadStudentDashboard();
        } else if (this.currentUser?.role === 'faculty') {
            this.loadFacultyDashboard();
        } else if (this.currentUser?.role === 'admin') {
            this.loadAdminDashboard();
        } else {
            console.error('No user or invalid role for dashboard');
        }
    }

    loadStudentDashboard() {
        console.log('Loading student dashboard');
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        const student = this.currentUser;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-plus"></i>
                    <div class="action-card-content">
                        <h4>Upload Activity</h4>
                        <p>Add new achievement or activity</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-file-download"></i>
                    <div class="action-card-content">
                        <h4>Generate Portfolio</h4>
                        <p>Create and download your portfolio</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-list"></i>
                    <div class="action-card-content">
                        <h4>View Activities</h4>
                        <p>Check all your recorded activities</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <h3><i class="fas fa-chart-line"></i>Academic Performance</h3>
                    <div class="metric-value">${student.gpa}</div>
                    <div class="metric-label">Current GPA</div>
                    <div class="progress-bar-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${(student.gpa/10) * 100}%"></div>
                        </div>
                        <div class="progress-text">${student.gpa}/10.0 GPA</div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-calendar-check"></i>Attendance</h3>
                    <div class="metric-value">${student.attendance}%</div>
                    <div class="metric-label">Overall Attendance</div>
                    <div class="progress-bar-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${student.attendance}%"></div>
                        </div>
                        <div class="progress-text">${student.attendance}% Present</div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-tasks"></i>Activities</h3>
                    <div class="metric-value">${student.activitiesCount}</div>
                    <div class="metric-label">Total Activities</div>
                    <div class="progress-bar-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${Math.min((student.activitiesCount/30) * 100, 100)}%"></div>
                        </div>
                        <div class="progress-text">${student.activitiesCount}/30 Target</div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-eye"></i>Portfolio Views</h3>
                    <div class="metric-value">${student.portfolioViews}</div>
                    <div class="metric-label">Profile Views</div>
                    <div class="progress-text">+23 this month</div>
                </div>
            </div>

            <div class="recent-activities">
                <h3>Recent Activities</h3>
                ${student.recentActivities.map(activity => `
                    <div class="activity-item">
                        <div class="activity-info">
                            <h4>${activity.title}</h4>
                            <div class="activity-type">${activity.type}</div>
                        </div>
                        <div>
                            <div class="activity-date">${new Date(activity.date).toLocaleDateString()}</div>
                            <span class="status status--${activity.status === 'approved' ? 'success' : activity.status === 'pending' ? 'warning' : 'error'}">
                                ${activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    loadFacultyDashboard() {
        console.log('Loading faculty dashboard');
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        const faculty = this.currentUser;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-check-circle"></i>
                    <div class="action-card-content">
                        <h4>Pending Approvals</h4>
                        <p>${faculty.pendingApprovals} activities waiting</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-users"></i>
                    <div class="action-card-content">
                        <h4>My Students</h4>
                        <p>${faculty.studentsSupervised} students supervised</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-chart-bar"></i>
                    <div class="action-card-content">
                        <h4>Analytics</h4>
                        <p>View student progress data</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <h3><i class="fas fa-clock"></i>Pending Reviews</h3>
                    <div class="metric-value">${faculty.pendingApprovals}</div>
                    <div class="metric-label">Activities to Review</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-users"></i>Students Supervised</h3>
                    <div class="metric-value">${faculty.studentsSupervised}</div>
                    <div class="metric-label">Active Mentees</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-check-double"></i>Approved This Month</h3>
                    <div class="metric-value">89</div>
                    <div class="metric-label">Activities Approved</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-star"></i>Department Ranking</h3>
                    <div class="metric-value">#2</div>
                    <div class="metric-label">Faculty Performance</div>
                </div>
            </div>

            <div class="recent-activities">
                <h3>Recent Student Activities</h3>
                ${this.generateRecentFacultyActivities()}
            </div>
        `;
    }

    loadAdminDashboard() {
        console.log('Loading admin dashboard');
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        const stats = this.sampleData.institutionStats;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-file-alt"></i>
                    <div class="action-card-content">
                        <h4>Generate NAAC Report</h4>
                        <p>Create compliance reports</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-chart-line"></i>
                    <div class="action-card-content">
                        <h4>System Analytics</h4>
                        <p>View institutional metrics</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-users-cog"></i>
                    <div class="action-card-content">
                        <h4>User Management</h4>
                        <p>Manage system users</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <h3><i class="fas fa-users"></i>Total Students</h3>
                    <div class="metric-value">${stats.totalStudents.toLocaleString()}</div>
                    <div class="metric-label">Active Students</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-chalkboard-teacher"></i>Faculty Members</h3>
                    <div class="metric-value">${stats.totalFaculty}</div>
                    <div class="metric-label">Active Faculty</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-tasks"></i>Total Activities</h3>
                    <div class="metric-value">${stats.totalActivities.toLocaleString()}</div>
                    <div class="metric-label">Tracked Activities</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-award"></i>NAAC Grade</h3>
                    <div class="metric-value">${stats.naacGrade}</div>
                    <div class="metric-label">Current Rating</div>
                </div>
            </div>

            <div class="analytics-grid">
                <div class="analytics-card">
                    <h4><i class="fas fa-chart-pie"></i>Activity Distribution</h4>
                    <div class="chart-container">
                        <canvas id="activityChart"></canvas>
                    </div>
                </div>
                
                <div class="analytics-card">
                    <h4><i class="fas fa-chart-bar"></i>Monthly Growth</h4>
                    <div class="metric-value">${stats.monthlyGrowth}%</div>
                    <div class="metric-label">Activity Growth</div>
                    <div class="growth-indicator growth-positive">+${stats.monthlyGrowth}%</div>
                </div>
            </div>
        `;

        // Initialize chart
        setTimeout(() => this.initActivityChart(), 100);
    }

    loadActivities() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-plus"></i>
                    <div class="action-card-content">
                        <h4>Add New Activity</h4>
                        <p>Upload a new achievement</p>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card__body">
                    <h3>My Activities</h3>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Activity</th>
                                <th>Type</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.generateActivityRows()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    loadPortfolio() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-eye"></i>
                    <div class="action-card-content">
                        <h4>Preview Portfolio</h4>
                        <p>View your digital portfolio</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-download"></i>
                    <div class="action-card-content">
                        <h4>Download PDF</h4>
                        <p>Generate PDF version</p>
                    </div>
                </div>
                <div class="action-card">
                    <i class="fas fa-share"></i>
                    <div class="action-card-content">
                        <h4>Share Portfolio</h4>
                        <p>Get shareable link</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <h3><i class="fas fa-eye"></i>Portfolio Views</h3>
                    <div class="metric-value">${this.currentUser.portfolioViews || 0}</div>
                    <div class="metric-label">Total Views</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-download"></i>Downloads</h3>
                    <div class="metric-value">47</div>
                    <div class="metric-label">PDF Downloads</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-share"></i>Shares</h3>
                    <div class="metric-value">23</div>
                    <div class="metric-label">Link Shares</div>
                </div>
                
                <div class="dashboard-card">
                    <h3><i class="fas fa-clock"></i>Last Updated</h3>
                    <div class="metric-value">2</div>
                    <div class="metric-label">Days Ago</div>
                </div>
            </div>

            <div class="card">
                <div class="card__body">
                    <h3>Portfolio Contents</h3>
                    <div class="portfolio-grid">
                        <div class="portfolio-item">
                            <h4>Academic Information</h4>
                            <p>GPA: ${this.currentUser.gpa || 'N/A'}/10.0</p>
                            <p>Department: ${this.currentUser.department || 'N/A'}</p>
                            <p>Year: ${this.currentUser.year || 'N/A'}</p>
                        </div>
                        <div class="portfolio-item">
                            <h4>Activities Summary</h4>
                            <p>Total Activities: ${this.currentUser.activitiesCount || 0}</p>
                            <p>Approved: ${Math.floor((this.currentUser.activitiesCount || 0) * 0.8)}</p>
                            <p>Pending: ${(this.currentUser.activitiesCount || 0) - Math.floor((this.currentUser.activitiesCount || 0) * 0.8)}</p>
                        </div>
                        <div class="portfolio-item">
                            <h4>Certifications</h4>
                            <p>Professional: 5</p>
                            <p>Technical: 8</p>
                            <p>Soft Skills: 3</p>
                        </div>
                        <div class="portfolio-item">
                            <h4>Projects & Internships</h4>
                            <p>Major Projects: 3</p>
                            <p>Internships: 2</p>
                            <p>Research Papers: 1</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadApprovals() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        contentArea.innerHTML = `
            <div class="card">
                <div class="card__body">
                    <h3>Pending Approvals (${this.currentUser.pendingApprovals || 0})</h3>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Activity</th>
                                <th>Type</th>
                                <th>Date Submitted</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.generateApprovalRows()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    loadAnalytics() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        if (this.currentUser.role === 'admin') {
            contentArea.innerHTML = `
                <div class="analytics-grid">
                    <div class="analytics-card">
                        <h4><i class="fas fa-chart-pie"></i>Activity Types Distribution</h4>
                        <div class="chart-container">
                            <canvas id="activityTypeChart"></canvas>
                        </div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-chart-bar"></i>NAAC Criteria Scores</h4>
                        <div class="chart-container">
                            <canvas id="naacChart"></canvas>
                        </div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-chart-line"></i>Monthly Activity Trends</h4>
                        <div class="chart-container">
                            <canvas id="trendChart"></canvas>
                        </div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-users"></i>Student Engagement</h4>
                        <div class="metric-value">87%</div>
                        <div class="metric-label">Active Students</div>
                        <div class="growth-indicator growth-positive">+5.2%</div>
                    </div>
                </div>

                <div class="card">
                    <div class="card__body">
                        <h3>Activity Type Performance</h3>
                        <div class="analytics-grid">
                            ${this.sampleData.activityTypes.map(type => `
                                <div class="analytics-card">
                                    <h4>${type.name}</h4>
                                    <div class="metric-value">${type.count.toLocaleString()}</div>
                                    <div class="metric-label">Total Activities</div>
                                    <div class="growth-indicator growth-positive">${type.growth}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            setTimeout(() => {
                this.initActivityTypeChart();
                this.initNAACChart();
                this.initTrendChart();
            }, 100);
        } else {
            // Faculty analytics
            contentArea.innerHTML = `
                <div class="analytics-grid">
                    <div class="analytics-card">
                        <h4><i class="fas fa-users"></i>Students Overview</h4>
                        <div class="metric-value">${this.currentUser.studentsSupervised || 0}</div>
                        <div class="metric-label">Total Students</div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-check-circle"></i>Approval Rate</h4>
                        <div class="metric-value">94%</div>
                        <div class="metric-label">Activities Approved</div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-clock"></i>Avg Response Time</h4>
                        <div class="metric-value">2.3</div>
                        <div class="metric-label">Days</div>
                    </div>
                    
                    <div class="analytics-card">
                        <h4><i class="fas fa-star"></i>Student Satisfaction</h4>
                        <div class="metric-value">4.8</div>
                        <div class="metric-label">Out of 5.0</div>
                    </div>
                </div>
            `;
        }
    }

    loadReports() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        contentArea.innerHTML = `
            <div class="quick-actions">
                <div class="action-card">
                    <i class="fas fa-file-pdf"></i>
                    <div class="action-card-content">
                        <h4>Generate NAAC Report</h4>
                        <p>Create comprehensive report</p>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card__body">
                    <h3>Available Reports</h3>
                    <div class="analytics-grid">
                        <div class="analytics-card">
                            <h4><i class="fas fa-medal"></i>NAAC Assessment Report</h4>
                            <p>Comprehensive institutional assessment with all seven criteria</p>
                            <button class="btn btn--primary btn--sm">Generate</button>
                        </div>
                        
                        <div class="analytics-card">
                            <h4><i class="fas fa-trophy"></i>NIRF Ranking Data</h4>
                            <p>National Institutional Ranking Framework submission data</p>
                            <button class="btn btn--primary btn--sm">Generate</button>
                        </div>
                        
                        <div class="analytics-card">
                            <h4><i class="fas fa-users"></i>Student Activity Summary</h4>
                            <p>Comprehensive student engagement and activity participation</p>
                            <button class="btn btn--primary btn--sm">Generate</button>
                        </div>
                        
                        <div class="analytics-card">
                            <h4><i class="fas fa-chart-line"></i>Institutional Analytics</h4>
                            <p>Detailed performance metrics and trend analysis</p>
                            <button class="btn btn--primary btn--sm">Generate</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Activity Management
    showActivityModal() {
        console.log('Showing activity modal');
        const modal = document.getElementById('activityModal');
        if (modal) modal.classList.remove('hidden');
    }

    hideActivityModal() {
        const modal = document.getElementById('activityModal');
        if (modal) modal.classList.add('hidden');
        const form = document.getElementById('activityForm');
        if (form) form.reset();
    }

    handleActivitySubmission(e) {
        e.preventDefault();
        console.log('Activity form submitted');
        
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.hideActivityModal();
            this.showToast('Activity submitted successfully! Awaiting faculty approval.', 'success');
            
            // Update activities count
            if (this.currentUser && this.currentUser.role === 'student') {
                this.currentUser.activitiesCount = (this.currentUser.activitiesCount || 0) + 1;
            }
        }, 1500);
    }

    approveActivity(student, activity) {
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showToast(`Approved: ${activity} for ${student}`, 'success');
            
            // Update pending count
            if (this.currentUser && this.currentUser.pendingApprovals > 0) {
                this.currentUser.pendingApprovals--;
            }
        }, 1000);
    }

    rejectActivity(student, activity) {
        const reason = prompt('Please provide a reason for rejection:');
        if (reason) {
            this.showLoading();
            
            setTimeout(() => {
                this.hideLoading();
                this.showToast(`Rejected: ${activity} for ${student}`, 'error');
                
                // Update pending count
                if (this.currentUser && this.currentUser.pendingApprovals > 0) {
                    this.currentUser.pendingApprovals--;
                }
            }, 1000);
        }
    }

    // Portfolio Management
    showPortfolioModal() {
        console.log('Showing portfolio modal');
        const modal = document.getElementById('portfolioModal');
        const preview = document.getElementById('portfolioPreview');
        
        if (preview) preview.innerHTML = this.generatePortfolioContent();
        if (modal) modal.classList.remove('hidden');
    }

    hidePortfolioModal() {
        const modal = document.getElementById('portfolioModal');
        if (modal) modal.classList.add('hidden');
    }

    generatePortfolioContent() {
        if (!this.currentUser) return '<p>No user data available</p>';
        
        const student = this.currentUser;
        
        return `
            <div class="portfolio-header">
                <h2>${student.name}</h2>
                <div class="portfolio-meta">
                    <p>${student.department || 'Department'} • ${student.year || 'Year'}</p>
                    <p>Roll Number: ${student.rollNumber || 'N/A'}</p>
                    <p>Email: ${student.email}</p>
                </div>
            </div>

            <div class="portfolio-section">
                <h3>Academic Performance</h3>
                <div class="portfolio-grid">
                    <div class="portfolio-item">
                        <h4>Current GPA</h4>
                        <p>${student.gpa || 'N/A'}/10.0</p>
                    </div>
                    <div class="portfolio-item">
                        <h4>Attendance</h4>
                        <p>${student.attendance || 'N/A'}%</p>
                    </div>
                </div>
            </div>

            ${student.recentActivities ? `
            <div class="portfolio-section">
                <h3>Activities & Achievements</h3>
                <div class="portfolio-grid">
                    ${student.recentActivities.map(activity => `
                        <div class="portfolio-item">
                            <h4>${activity.title}</h4>
                            <p>Type: ${activity.type}</p>
                            <p>Date: ${new Date(activity.date).toLocaleDateString()}</p>
                            <p>Status: ${activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            <div class="portfolio-section">
                <h3>Skills & Certifications</h3>
                <div class="portfolio-grid">
                    <div class="portfolio-item">
                        <h4>Technical Skills</h4>
                        <p>JavaScript, Python, React, Node.js</p>
                    </div>
                    <div class="portfolio-item">
                        <h4>Certifications</h4>
                        <p>AWS Cloud Practitioner (Pending)</p>
                        <p>Google Analytics Certified</p>
                    </div>
                </div>
            </div>
        `;
    }

    downloadPortfolio() {
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showToast('Portfolio PDF generated and downloaded!', 'success');
        }, 2000);
    }

    sharePortfolio() {
        const link = `https://unilog.edu/portfolio/${this.currentUser?.id || 'demo'}`;
        
        if (navigator.share) {
            navigator.share({
                title: `${this.currentUser?.name || 'User'}'s Portfolio`,
                url: link
            });
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(link);
            this.showToast('Portfolio link copied to clipboard!', 'success');
        } else {
            prompt('Copy this link:', link);
        }
    }

    generateNAACReport() {
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showToast('NAAC report generated successfully!', 'success');
        }, 3000);
    }

    // Helper Functions
    generateActivityRows() {
        const activities = [
            {title: "AI/ML Symposium 2025", type: "Conference", date: "2025-08-15", status: "approved"},
            {title: "AWS Cloud Practitioner", type: "Certification", date: "2025-08-20", status: "pending"},
            {title: "Summer Internship at TechCorp", type: "Internship", date: "2025-07-01", status: "approved"},
            {title: "National Coding Competition", type: "Competition", date: "2025-07-15", status: "approved"},
            {title: "Community Tech Workshop", type: "Volunteering", date: "2025-08-10", status: "pending"}
        ];

        return activities.map(activity => `
            <tr>
                <td>${activity.title}</td>
                <td>${activity.type}</td>
                <td>${new Date(activity.date).toLocaleDateString()}</td>
                <td>
                    <span class="status status--${activity.status === 'approved' ? 'success' : activity.status === 'pending' ? 'warning' : 'error'}">
                        ${activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </span>
                </td>
                <td class="table-actions">
                    <button class="action-btn action-btn--view">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    generateApprovalRows() {
        const approvals = [
            {student: "Priya Sharma", activity: "AWS Certification", type: "Certification", date: "2025-08-20"},
            {student: "Arjun Patel", activity: "Tech Fest Organization", type: "Volunteering", date: "2025-08-22"},
            {student: "Sneha Kumar", activity: "Research Paper Publication", type: "Research", date: "2025-08-18"},
            {student: "Rahul Singh", activity: "Hackathon Winner", type: "Competition", date: "2025-08-19"},
            {student: "Neha Gupta", activity: "Industry Workshop", type: "Workshop", date: "2025-08-21"}
        ];

        return approvals.map(item => `
            <tr>
                <td>${item.student}</td>
                <td>${item.activity}</td>
                <td>${item.type}</td>
                <td>${new Date(item.date).toLocaleDateString()}</td>
                <td class="table-actions">
                    <button class="action-btn action-btn--approve">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="action-btn action-btn--reject">
                        <i class="fas fa-times"></i>
                    </button>
                    <button class="action-btn action-btn--view">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    generateRecentFacultyActivities() {
        const activities = [
            {student: "Priya Sharma", activity: "AI/ML Conference", status: "pending", date: "2025-08-20"},
            {student: "Arjun Patel", activity: "Robotics Competition", status: "approved", date: "2025-08-19"},
            {student: "Sneha Kumar", activity: "Industry Internship", status: "approved", date: "2025-08-18"}
        ];

        return activities.map(activity => `
            <div class="activity-item">
                <div class="activity-info">
                    <h4>${activity.activity}</h4>
                    <div class="activity-type">by ${activity.student}</div>
                </div>
                <div>
                    <div class="activity-date">${new Date(activity.date).toLocaleDateString()}</div>
                    <span class="status status--${activity.status === 'approved' ? 'success' : 'warning'}">
                        ${activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </span>
                </div>
            </div>
        `).join('');
    }

    // Chart Initialization
    initActivityChart() {
        const ctx = document.getElementById('activityChart');
        if (!ctx || !window.Chart) return;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.sampleData.activityTypes.map(t => t.name),
                datasets: [{
                    data: this.sampleData.activityTypes.map(t => t.count),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    initActivityTypeChart() {
        const ctx = document.getElementById('activityTypeChart');
        if (!ctx || !window.Chart) return;

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: this.sampleData.activityTypes.map(t => t.name),
                datasets: [{
                    data: this.sampleData.activityTypes.map(t => t.count),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    initNAACChart() {
        const ctx = document.getElementById('naacChart');
        if (!ctx || !window.Chart) return;

        const naacData = this.sampleData.naacReportData;
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.values(naacData).map(c => c.title.substring(0, 20) + '...'),
                datasets: [{
                    label: 'Scores',
                    data: Object.values(naacData).map(c => c.score),
                    backgroundColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    initTrendChart() {
        const ctx = document.getElementById('trendChart');
        if (!ctx || !window.Chart) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
                datasets: [{
                    label: 'Activities',
                    data: [1200, 1350, 1500, 1650, 1800, 2000, 2200, 2400],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Utility Functions
    showLoading() {
        const loader = document.getElementById('loadingIndicator');
        if (loader) loader.classList.remove('hidden');
    }

    hideLoading() {
        const loader = document.getElementById('loadingIndicator');
        if (loader) loader.classList.add('hidden');
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const toast = document.createElement('div');
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            info: 'info-circle',
            warning: 'exclamation-triangle'
        };

        toast.className = `toast toast--${type}`;
        toast.innerHTML = `
            <i class="fas fa-${icons[type]} toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        container.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) toast.remove();
            }, 300);
        }, 5000);
    }

    handleKeyboard(e) {
        // Keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'n':
                    e.preventDefault();
                    if (this.currentUser?.role === 'student') {
                        this.showActivityModal();
                    }
                    break;
            }
        }

        // Escape key
        if (e.key === 'Escape') {
            // Close any open modals
            document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
                modal.classList.add('hidden');
            });
        }
    }

    loadNotifications() {
        this.notifications = [
            {message: "New activity approved", type: 'success'},
            {message: "Portfolio viewed by recruiter", type: 'info'},
            {message: "Upcoming conference reminder", type: 'warning'}
        ];
        
        const count = document.getElementById('notificationCount');
        if (count) {
            count.textContent = this.notifications.length;
        }
    }

    // Stub functions for other features
    loadProgress() { 
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="card">
                    <div class="card__body">
                        <h3>Progress Tracking</h3>
                        <p>Progress tracking view coming soon!</p>
                    </div>
                </div>
            `;
        }
    }
    
    loadStudents() { 
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="card">
                    <div class="card__body">
                        <h3>My Students</h3>
                        <p>Student management view coming soon!</p>
                    </div>
                </div>
            `;
        }
    }
    
    loadUsers() { 
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="card">
                    <div class="card__body">
                        <h3>User Management</h3>
                        <p>User management view coming soon!</p>
                    </div>
                </div>
            `;
        }
    }
    
    loadIntegrations() { 
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="card">
                    <div class="card__body">
                        <h3>Integrations</h3>
                        <p>Integration management view coming soon!</p>
                    </div>
                </div>
            `;
        }
    }
    
    loadSettings() { 
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="card">
                    <div class="card__body">
                        <h3>Settings</h3>
                        <p>Settings view coming soon!</p>
                    </div>
                </div>
            `;
        }
    }
}

// Initialize app when DOM is loaded
let app;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing Smart Student Hub');
    app = new Unilog();
    
    // Add loading completion class
    document.body.classList.add('app-loaded');
    
    console.log('Smart Student Hub Application Loaded Successfully');
    console.log('Available demo logins: Student, Faculty, Admin');
    console.log('Keyboard shortcuts: Ctrl+N (New Activity), Esc (Close Modals)');
});