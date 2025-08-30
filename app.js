// Climate Project Manager - Main Application Logic
class ClimateProjectManager {
    constructor() {
        this.projects = this.loadSampleProjects();
        this.currentTab = 'dashboard';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadProjectsGrid();
        this.initializeCharts();
        this.setupFormValidation();
        this.updateDashboardStats();
        this.initializeChatbot();
    }

    // Sample project data
    loadSampleProjects() {
        // Check if projects exist in localStorage
        const savedProjects = localStorage.getItem('climateProjects');
        if (savedProjects) {
            try {
                return JSON.parse(savedProjects);
            } catch (e) {
                console.log('Error loading saved projects, using sample data');
            }
        }
        
        // Return sample projects if no saved data exists
        return [
            {
                id: 'solar-kenya',
                name: 'Solar Energy Project - Kenya',
                code: 'KE-SOL-001',
                country: 'Kenya',
                region: 'africa',
                sector: 'renewable-energy',
                funding: 50000000,
                startDate: '2024-01-15',
                endDate: '2026-12-31',
                status: 'active',
                progress: 75,
                spent: 37500000,
                description: 'Large-scale solar energy installation in rural Kenya to provide clean electricity to 50,000 households.',
                outcomes: 'Reduce carbon emissions by 25,000 tons annually, improve energy access for rural communities.',
                risks: 'Weather delays, supply chain disruptions, regulatory changes.',
                createdAt: '2024-01-15T00:00:00.000Z'
            },
            {
                id: 'wind-morocco',
                name: 'Wind Farm Project - Morocco',
                code: 'MA-WIN-002',
                country: 'Morocco',
                region: 'africa',
                sector: 'renewable-energy',
                funding: 80000000,
                startDate: '2023-06-01',
                endDate: '2027-05-31',
                status: 'active',
                progress: 60,
                spent: 48000000,
                description: 'Offshore wind farm development along Morocco\'s Atlantic coast.',
                outcomes: 'Generate 200MW of clean energy, create 500 local jobs, reduce fossil fuel dependency.',
                risks: 'Marine environment challenges, high initial costs, grid integration complexity.',
                createdAt: '2023-06-01T00:00:00.000Z'
            },
            {
                id: 'forest-ghana',
                name: 'Forest Conservation - Ghana',
                code: 'GH-FOR-003',
                country: 'Ghana',
                region: 'africa',
                sector: 'forestry',
                funding: 30000000,
                startDate: '2024-03-01',
                endDate: '2029-02-28',
                status: 'active',
                progress: 40,
                spent: 12000000,
                description: 'Comprehensive forest restoration and conservation program in Ghana\'s high forest zone.',
                outcomes: 'Restore 10,000 hectares of degraded forest, sequester 50,000 tons of CO2 annually.',
                risks: 'Illegal logging, climate change impacts, community resistance.',
                createdAt: '2024-03-01T00:00:00.000Z'
            },
            {
                id: 'water-bangladesh',
                name: 'Coastal Protection - Bangladesh',
                code: 'BD-WAT-004',
                country: 'Bangladesh',
                region: 'asia',
                sector: 'coastal',
                funding: 120000000,
                startDate: '2023-09-01',
                endDate: '2028-08-31',
                status: 'active',
                progress: 35,
                spent: 42000000,
                description: 'Integrated coastal protection and water management system for climate-vulnerable communities.',
                outcomes: 'Protect 100,000 people from flooding, improve water quality, enhance ecosystem resilience.',
                risks: 'Extreme weather events, rising sea levels, community displacement concerns.',
                createdAt: '2023-09-01T00:00:00.000Z'
            },
            {
                id: 'agro-peru',
                name: 'Sustainable Agriculture - Peru',
                code: 'PE-AGR-005',
                country: 'Peru',
                region: 'latin-america',
                sector: 'agriculture',
                funding: 45000000,
                startDate: '2024-05-01',
                endDate: '2027-04-30',
                status: 'active',
                progress: 25,
                spent: 11250000,
                description: 'Climate-smart agriculture practices for Andean highland communities.',
                outcomes: 'Improve food security for 20,000 families, reduce agricultural emissions by 30%.',
                risks: 'Climate variability, traditional farming resistance, market access challenges.',
                createdAt: '2024-05-01T00:00:00.000Z'
            },
            {
                id: 'renewable-pacific',
                name: 'Pacific Islands Renewable Energy',
                code: 'PI-REN-006',
                country: 'Pacific Islands',
                region: 'pacific',
                sector: 'renewable-energy',
                funding: 25000000,
                startDate: '2023-12-01',
                endDate: '2026-11-30',
                status: 'active',
                progress: 55,
                spent: 13750000,
                description: 'Solar and wind energy systems for remote Pacific island communities.',
                outcomes: 'Provide clean energy to 15,000 island residents, reduce diesel dependency by 80%.',
                risks: 'Logistical challenges, extreme weather, limited technical expertise.',
                createdAt: '2023-12-01T00:00:00.000Z'
            }
        ];
    }

    setupEventListeners() {
        // Form submission
        const projectForm = document.getElementById('projectForm');
        if (projectForm) {
            projectForm.addEventListener('submit', (e) => this.handleProjectSubmission(e));
        }

        // Search functionality
        const projectSearch = document.getElementById('projectSearch');
        if (projectSearch) {
            projectSearch.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }

        // Filter changes
        const filters = ['statusFilter', 'sectorFilter', 'regionFilter'];
        filters.forEach(filterId => {
            const filter = document.getElementById(filterId);
            if (filter) {
                filter.addEventListener('change', () => this.applyFilters());
            }
        });

        // Document upload functionality
        this.setupDocumentUpload();
    }

    setupDocumentUpload() {
        const uploadArea = document.getElementById('documentUploadArea');
        const fileInput = document.getElementById('documentUpload');
        const uploadedFiles = document.getElementById('uploadedFiles');

        if (!uploadArea || !fileInput || !uploadedFiles) return;

        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.background = '#f0f7ff';
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#e1e5e9';
            uploadArea.style.background = '#f9fafb';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#e1e5e9';
            uploadArea.style.background = '#f9fafb';
            
            const files = e.dataTransfer.files;
            this.handleFileUpload(files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            this.handleFileUpload(files);
        });
    }

    handleFileUpload(files) {
        const uploadedFiles = document.getElementById('uploadedFiles');
        if (!uploadedFiles) return;

        Array.from(files).forEach(file => {
            // Check file size (10MB limit)
            if (file.size > 10 * 1024 * 1024) {
                this.showNotification(`File ${file.name} is too large. Maximum size is 10MB.`, 'error');
                return;
            }

            // Check file type
            const allowedTypes = [
                'application/pdf',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'application/vnd.ms-excel',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'image/jpeg',
                'image/png'
            ];

            if (!allowedTypes.includes(file.type)) {
                this.showNotification(`File type ${file.type} is not supported.`, 'error');
                return;
            }

            // Create file element
            const fileElement = document.createElement('div');
            fileElement.className = 'uploaded-file';
            fileElement.innerHTML = `
                <span class="file-name">${file.name}</span>
                <span class="file-size">${this.formatFileSize(file.size)}</span>
                <button class="remove-file" onclick="this.parentElement.remove(); updateUploadedFilesDisplay();">
                    <i class="fas fa-times"></i>
                </button>
            `;

            uploadedFiles.appendChild(fileElement);
        });

        this.updateUploadedFilesDisplay();
    }

    updateUploadedFilesDisplay() {
        const uploadedFiles = document.getElementById('uploadedFiles');
        if (!uploadedFiles) return;

        const hasFiles = uploadedFiles.children.length > 0;
        uploadedFiles.classList.toggle('has-files', hasFiles);
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showTab(tabName) {
        // Hide all tab contents
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => content.classList.remove('active'));

        // Remove active class from all tabs
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => tab.classList.remove('active'));

        // Show selected tab content
        const selectedTab = document.getElementById(tabName);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }

        // Add active class to clicked tab
        const clickedTab = event.target;
        clickedTab.classList.add('active');

        this.currentTab = tabName;

        // Initialize charts when switching to dashboard
        if (tabName === 'dashboard') {
            this.initializeCharts();
        }

        // Load projects reporting list when switching to reporting tab
        if (tabName === 'reporting') {
            this.loadProjectsReportingList();
        }
    }

    loadProjectsGrid() {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = '';
        
        this.projects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-project-id', project.id); // Add data attribute for scrolling
        
        const statusClass = `status-${project.status}`;
        const progressBar = this.createProgressBar(project.progress);
        
        // Format dates
        const startDate = new Date(project.startDate).toLocaleDateString();
        const endDate = new Date(project.endDate).toLocaleDateString();
        const createdAt = project.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'N/A';
        
        card.innerHTML = `
            <div class="project-header">
                <h4>${project.name}</h4>
                <span class="project-status ${statusClass}">${project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
            </div>
            
            <div class="project-info">
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-barcode"></i> Code:</span>
                    <span class="info-value">${project.code}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-flag"></i> Country:</span>
                    <span class="info-value">${project.country}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-globe"></i> Region:</span>
                    <span class="info-value">${this.formatSector(project.region)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-industry"></i> Sector:</span>
                    <span class="info-value">${this.formatSector(project.sector)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-calendar"></i> Timeline:</span>
                    <span class="info-value">${startDate} - ${endDate}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-plus"></i> Created:</span>
                    <span class="info-value">${createdAt}</span>
                </div>
            </div>
            
            <div class="project-funding">
                <div class="funding-item">
                    <span class="funding-label">Total Funding</span>
                    <span class="funding-amount">$${this.formatCurrency(project.funding)}</span>
                </div>
                <div class="funding-item">
                    <span class="funding-label">Amount Spent</span>
                    <span class="funding-amount">$${this.formatCurrency(project.spent)}</span>
                </div>
            </div>
            
            <div class="project-progress">
                <span class="progress-label">Progress</span>
                ${progressBar}
                <span class="progress-percentage">${project.progress}%</span>
            </div>
            
            <div class="project-actions">
                <button class="btn btn-primary" onclick="app.viewProjectDetails('${project.id}')">
                    <i class="fas fa-eye"></i> View Details
                </button>
                <button class="btn btn-secondary" onclick="app.editProject('${project.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-success" onclick="app.updateProjectStatus('${project.id}')">
                    <i class="fas fa-play"></i> Activate
                </button>
            </div>
        `;
        
        return card;
    }

    createProgressBar(progress) {
        return `
            <div style="background: #e9ecef; border-radius: 10px; height: 20px; margin: 10px 0;">
                <div style="background: linear-gradient(135deg, #667eea, #764ba2); height: 100%; border-radius: 10px; width: ${progress}%; transition: width 0.3s ease;"></div>
            </div>
        `;
    }

    formatSector(sector) {
        const sectors = {
            'renewable-energy': 'Renewable Energy',
            'forestry': 'Forestry',
            'water': 'Water Management',
            'agriculture': 'Agriculture',
            'coastal': 'Coastal Protection'
        };
        return sectors[sector] || sector;
    }

    formatCurrency(amount) {
        if (amount >= 1000000) {
            return (amount / 1000000).toFixed(1) + 'M';
        } else if (amount >= 1000) {
            return (amount / 1000).toFixed(1) + 'K';
        }
        return amount.toLocaleString();
    }

    handleSearch(searchTerm) {
        const filteredProjects = this.projects.filter(project => 
            project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.code.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        this.displayFilteredProjects(filteredProjects);
    }

    applyFilters() {
        const statusFilter = document.getElementById('statusFilter').value;
        const sectorFilter = document.getElementById('sectorFilter').value;
        const regionFilter = document.getElementById('regionFilter').value;

        let filteredProjects = this.projects;

        if (statusFilter) {
            filteredProjects = filteredProjects.filter(project => project.status === statusFilter);
        }
        if (sectorFilter) {
            filteredProjects = filteredProjects.filter(project => project.sector === sectorFilter);
        }
        if (regionFilter) {
            filteredProjects = filteredProjects.filter(project => project.region === regionFilter);
        }

        this.displayFilteredProjects(filteredProjects);
    }

    displayFilteredProjects(filteredProjects) {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = '';
        
        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 50px; color: #666;">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                    <h3>No projects found</h3>
                    <p>Try adjusting your search criteria or filters.</p>
                </div>
            `;
            return;
        }

        filteredProjects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });
    }

    handleProjectSubmission(e) {
        e.preventDefault();
        
        // Get form data
        const projectName = document.getElementById('projectName').value;
        const projectCode = document.getElementById('projectCode').value;
        const projectCountry = document.getElementById('projectCountry').value;
        const projectRegion = document.getElementById('projectRegion').value;
        const projectSector = document.getElementById('projectSector').value;
        const projectFunding = parseFloat(document.getElementById('projectFunding').value);
        const projectStartDate = document.getElementById('projectStartDate').value;
        const projectEndDate = document.getElementById('projectEndDate').value;
        const projectDescription = document.getElementById('projectDescription').value;
        const projectOutcomes = document.getElementById('projectOutcomes').value;
        const projectRisks = document.getElementById('projectRisks').value;

        // Create new project object
        const projectData = {
            id: 'proj-' + Date.now(),
            name: projectName,
            code: projectCode,
            country: projectCountry,
            region: projectRegion,
            sector: projectSector,
            funding: projectFunding,
            startDate: projectStartDate,
            endDate: projectEndDate,
            status: 'pending',
            progress: 0,
            spent: 0,
            description: projectDescription,
            outcomes: projectOutcomes,
            risks: projectRisks,
            createdAt: new Date().toISOString()
        };

        // Add to projects array
        this.projects.push(projectData);
        
        // Save to localStorage
        this.saveProjects();
        
        // Update dashboard stats
        this.updateDashboardStats();
        
        // Show success message
        this.showNotification('Project created successfully!', 'success');
        
        // Reset form
        e.target.reset();
        
        // Clear uploaded files
        this.clearUploadedFiles();
        
        // Switch to projects tab to see the new project
        this.showTab('projects');
        
        // Force refresh the projects grid to show the new project
        setTimeout(() => {
            this.loadProjectsGrid();
            // Scroll to the newly created project
            this.scrollToNewProject(projectData.id);
        }, 100);
    }

    saveProjects() {
        localStorage.setItem('climateProjects', JSON.stringify(this.projects));
    }

    updateDashboardStats() {
        const totalProjects = this.projects.length;
        const activeProjects = this.projects.filter(p => p.status === 'active').length;
        const completedProjects = this.projects.filter(p => p.status === 'completed').length;
        const totalFunding = this.projects.reduce((sum, p) => sum + p.funding, 0);

        document.getElementById('totalProjects').textContent = totalProjects;
        document.getElementById('activeProjects').textContent = activeProjects;
        document.getElementById('completedProjects').textContent = completedProjects;
        document.getElementById('totalFunding').textContent = this.formatCurrency(totalFunding);
    }

    initializeCharts() {
        this.createSectorPieChart();
        this.createFundingLineChart();
        this.createPerformanceChart();
    }

    createSectorPieChart() {
        const ctx = document.getElementById('sectorPieChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.sectorChart) {
            this.sectorChart.destroy();
        }

        const sectorData = {};
        this.projects.forEach(project => {
            const sector = this.formatSector(project.sector);
            sectorData[sector] = (sectorData[sector] || 0) + 1;
        });

        this.sectorChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(sectorData),
                datasets: [{
                    data: Object.values(sectorData),
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#f5576c',
                        '#4facfe',
                        '#00f2fe'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    createFundingLineChart() {
        const ctx = document.getElementById('fundingLineChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.fundingChart) {
            this.fundingChart.destroy();
        }

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const fundingData = months.map((month, index) => {
            return this.projects
                .filter(p => new Date(p.startDate).getMonth() <= index)
                .reduce((sum, p) => sum + p.funding, 0);
        });

        this.fundingChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Cumulative Funding (USD)',
                    data: fundingData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000000) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    createPerformanceChart() {
        const ctx = document.getElementById('performanceChart');
        if (!ctx) return;

        // Destroy existing chart if it exists
        if (this.performanceChart) {
            this.performanceChart.destroy();
        }

        const projectNames = this.projects.slice(0, 5).map(p => p.name.split(' - ')[0]);
        const progressData = this.projects.slice(0, 5).map(p => p.progress);

        this.performanceChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: projectNames,
                datasets: [{
                    label: 'Progress (%)',
                    data: progressData,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 2,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    viewProjectDetails(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Format dates
        const startDate = new Date(project.startDate).toLocaleDateString();
        const endDate = new Date(project.endDate).toLocaleDateString();
        const createdAt = project.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'N/A';
        const updatedAt = project.updatedAt ? new Date(project.updatedAt).toLocaleDateString() : 'N/A';

        const details = `
🌍 PROJECT DETAILS: ${project.name.toUpperCase()}

📋 BASIC INFORMATION:
• Project Code: ${project.code}
• Country: ${project.country}
• Region: ${this.formatSector(project.region)}
• Sector: ${this.formatSector(project.sector)}
• Status: ${project.status.toUpperCase()}

💰 FUNDING INFORMATION:
• Total Funding: $${this.formatCurrency(project.funding)}
• Amount Spent: $${this.formatCurrency(project.spent)}
• Remaining Budget: $${this.formatCurrency(project.funding - project.spent)}
• Budget Utilization: ${Math.round((project.spent / project.funding) * 100)}%

📅 TIMELINE:
• Start Date: ${startDate}
• End Date: ${endDate}
• Duration: ${Math.ceil((new Date(project.endDate) - new Date(project.startDate)) / (1000 * 60 * 60 * 24 * 30))} months

📊 PROGRESS:
• Current Progress: ${project.progress}%
• Project Phase: ${project.progress < 25 ? 'Planning' : project.progress < 50 ? 'Implementation' : project.progress < 75 ? 'Development' : project.progress < 100 ? 'Finalization' : 'Completed'}

📝 PROJECT DESCRIPTION:
${project.description}

🎯 EXPECTED OUTCOMES:
${project.outcomes || 'Not specified'}

⚠️ RISK ASSESSMENT:
${project.risks || 'Not specified'}

📅 RECORD INFORMATION:
• Created: ${createdAt}
• Last Updated: ${updatedAt}
        `;

        // Create a more user-friendly modal instead of alert
        this.showProjectDetailsModal(details, project);
    }

    showProjectDetailsModal(details, project) {
        // Create modal HTML
        const modalHTML = `
            <div class="project-details-modal" id="projectDetailsModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-project-diagram"></i> ${project.name}</h3>
                        <button class="modal-close" onclick="this.closest('.project-details-modal').remove()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <pre>${details}</pre>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-primary" onclick="app.editProject('${project.id}')">
                            <i class="fas fa-edit"></i> Edit Project
                        </button>
                        <button class="btn btn-success" onclick="app.activateMonitoringAgent('${project.id}')">
                            <i class="fas fa-robot"></i> Activate Agent
                        </button>
                        <button class="btn btn-secondary" onclick="this.closest('.project-details-modal').remove()">
                            <i class="fas fa-times"></i> Close
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    updateProjectStatus(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        if (project.status === 'pending') {
            project.status = 'active';
            this.showNotification(`Project "${project.name}" has been activated!`, 'success');
        } else if (project.status === 'active') {
            project.status = 'completed';
            project.progress = 100;
            this.showNotification(`Project "${project.name}" has been marked as completed!`, 'success');
        }

        this.saveProjects();
        this.updateDashboardStats();
        this.loadProjectsGrid();
    }

    editProject(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Populate form with project data
        document.getElementById('projectName').value = project.name;
        document.getElementById('projectCode').value = project.code;
        document.getElementById('projectCountry').value = project.country;
        document.getElementById('projectRegion').value = project.region;
        document.getElementById('projectSector').value = project.sector;
        document.getElementById('projectFunding').value = project.funding;
        document.getElementById('projectStartDate').value = project.startDate;
        document.getElementById('projectEndDate').value = project.endDate;
        document.getElementById('projectDescription').value = project.description;
        document.getElementById('projectOutcomes').value = project.outcomes || '';
        document.getElementById('projectRisks').value = project.risks || '';

        // Switch to add project tab
        this.showTab('add-project');

        // Update form button text
        const submitBtn = document.querySelector('#projectForm button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Project';
            submitBtn.onclick = (e) => this.updateExistingProject(e, projectId);
        }

        this.showNotification('Project loaded for editing. Update the details and click "Update Project".', 'info');
    }

    updateExistingProject(e, projectId) {
        e.preventDefault();

        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Update project data
        project.name = document.getElementById('projectName').value;
        project.code = document.getElementById('projectCode').value;
        project.country = document.getElementById('projectCountry').value;
        project.region = document.getElementById('projectRegion').value;
        project.sector = document.getElementById('projectSector').value;
        project.funding = parseFloat(document.getElementById('projectFunding').value);
        project.startDate = document.getElementById('projectStartDate').value;
        project.endDate = document.getElementById('projectEndDate').value;
        project.description = document.getElementById('projectDescription').value;
        project.outcomes = document.getElementById('projectOutcomes').value;
        project.risks = document.getElementById('projectRisks').value;
        project.updatedAt = new Date().toISOString();

        this.saveProjects();
        this.updateDashboardStats();
        this.loadProjectsGrid();

        // Reset form and button
        e.target.reset();
        const submitBtn = document.querySelector('#projectForm button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Create Project';
            submitBtn.onclick = (e) => this.handleProjectSubmission(e);
        }

        this.showNotification('Project updated successfully!', 'success');
        this.showTab('projects');
    }

    searchProjects() {
        const searchTerm = document.getElementById('projectSearch').value;
        this.handleSearch(searchTerm);
    }

    generateReport() {
        const reportType = document.getElementById('reportType').value;
        const project = document.getElementById('reportProject').value;
        const startDate = document.getElementById('reportStartDate').value;
        const endDate = document.getElementById('reportEndDate').value;

        if (!startDate || !endDate) {
            this.showNotification('Please select start and end dates', 'warning');
            return;
        }

        // Simulate report generation
        this.showNotification('Generating report...', 'info');
        
        setTimeout(() => {
            this.showNotification('Report generated successfully!', 'success');
            // Here you would typically trigger a download or show the report
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;

        // Set background color based on type
        const colors = {
            success: '#28a745',
            warning: '#ffc107',
            error: '#dc3545',
            info: '#17a2b8'
        };
        notification.style.background = colors[type] || colors.info;

        notification.textContent = message;
        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    setupFormValidation() {
        // Add custom validation if needed
        const requiredFields = document.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#dc3545';
                } else {
                    field.style.borderColor = '#e1e5e9';
                }
            });
        });
    }

    // Chatbot functionality
    initializeChatbot() {
        this.chatbotMessages = [];
        this.addWelcomeMessage();
    }

    addWelcomeMessage() {
        const welcomeMessage = {
            type: 'bot',
            text: 'Hello! I\'m your Climate Assistant. I can help you with information about climate projects, answer questions about the platform, and assist with various tasks. How can I help you today?'
        };
        this.addChatbotMessage(welcomeMessage);
    }

    addChatbotMessage(message) {
        this.chatbotMessages.push(message);
        this.displayChatbotMessage(message);
        this.scrollToBottom();
    }

    displayChatbotMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return;

        const messageElement = document.createElement('div');
        messageElement.className = `chatbot-message ${message.type}`;
        
        const avatar = document.createElement('div');
        avatar.className = `chatbot-avatar ${message.type}`;
        avatar.innerHTML = message.type === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const text = document.createElement('div');
        text.className = `chatbot-text ${message.type}`;
        text.textContent = message.text;
        
        messageElement.appendChild(avatar);
        messageElement.appendChild(text);
        messagesContainer.appendChild(messageElement);
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    showTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.classList.add('active');
            this.scrollToBottom();
        }
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.classList.remove('active');
        }
    }

    async processUserMessage(userMessage) {
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        
        // Hide typing indicator
        this.hideTypingIndicator();
        
        // Generate bot response
        const botResponse = this.generateBotResponse(userMessage);
        this.addChatbotMessage(botResponse);
    }

    generateBotResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Climate project related responses
        if (message.includes('project') || message.includes('projects')) {
            if (message.includes('how many') || message.includes('total')) {
                return {
                    type: 'bot',
                    text: `We currently have ${this.projects.length} climate projects in our portfolio. ${this.projects.filter(p => p.status === 'active').length} are active, and ${this.projects.filter(p => p.status === 'completed').length} have been completed.`
                };
            }
            if (message.includes('sector') || message.includes('type')) {
                const sectors = [...new Set(this.projects.map(p => this.formatSector(p.sector)))];
                return {
                    type: 'bot',
                    text: `Our projects cover several sectors: ${sectors.join(', ')}. Each sector addresses different aspects of climate change mitigation and adaptation.`
                };
            }
            if (message.includes('funding') || message.includes('cost') || message.includes('budget')) {
                const totalFunding = this.projects.reduce((sum, p) => sum + p.funding, 0);
                return {
                    type: 'bot',
                    text: `The total funding across all projects is $${this.formatCurrency(totalFunding)}. Individual project funding ranges from $${this.formatCurrency(Math.min(...this.projects.map(p => p.funding)))} to $${this.formatCurrency(Math.max(...this.projects.map(p => p.funding)))}.`
                };
            }
            if (message.includes('list') || message.includes('show') || message.includes('all')) {
                return this.generateProjectListResponse();
            }
            if (message.includes('specific') || message.includes('detail') || message.includes('info')) {
                return {
                    type: 'bot',
                    text: 'I can provide detailed information about specific projects! Try asking about a particular project by name, country, or sector. For example: "Tell me about the Solar Energy Project in Kenya" or "What are the details of the Wind Farm Project?"'
                };
            }
            return {
                type: 'bot',
                text: 'I can help you with information about our climate projects! You can ask about project counts, sectors, funding, or specific project details. What would you like to know?'
            };
        }
        
        // Specific project queries
        if (message.includes('solar') && message.includes('kenya')) {
            const project = this.projects.find(p => p.id === 'solar-kenya');
            if (project) {
                return {
                    type: 'bot',
                    text: `🌞 **Solar Energy Project - Kenya**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        if (message.includes('wind') && message.includes('morocco')) {
            const project = this.projects.find(p => p.id === 'wind-morocco');
            if (project) {
                return {
                    type: 'bot',
                    text: `💨 **Wind Farm Project - Morocco**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        if (message.includes('forest') && message.includes('ghana')) {
            const project = this.projects.find(p => p.id === 'forest-ghana');
            if (project) {
                return {
                    type: 'bot',
                    text: `🌳 **Forest Conservation - Ghana**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        if (message.includes('coastal') && message.includes('bangladesh')) {
            const project = this.projects.find(p => p.id === 'water-bangladesh');
            if (project) {
                return {
                    type: 'bot',
                    text: `🌊 **Coastal Protection - Bangladesh**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        if (message.includes('agriculture') && message.includes('peru')) {
            const project = this.projects.find(p => p.id === 'agro-peru');
            if (project) {
                return {
                    type: 'bot',
                    text: `🌾 **Sustainable Agriculture - Peru**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        if (message.includes('pacific') && message.includes('renewable')) {
            const project = this.projects.find(p => p.id === 'renewable-pacific');
            if (project) {
                return {
                    type: 'bot',
                    text: `🏝️ **Pacific Islands Renewable Energy**\n\n**Project Code:** ${project.code}\n**Status:** ${project.status}\n**Progress:** ${project.progress}%\n**Total Funding:** $${this.formatCurrency(project.funding)}\n**Amount Spent:** $${this.formatCurrency(project.spent)}\n**Timeline:** ${project.startDate} to ${project.endDate}\n\n**Description:** ${project.description}\n\n**Expected Outcomes:** ${project.outcomes}\n\n**Risks:** ${project.risks}`
                };
            }
        }
        
        // Project by country
        if (message.includes('kenya')) {
            const kenyaProjects = this.projects.filter(p => p.country.toLowerCase().includes('kenya'));
            if (kenyaProjects.length > 0) {
                return {
                    type: 'bot',
                    text: `🇰🇪 **Projects in Kenya:**\n\n${kenyaProjects.map(p => `• **${p.name}** (${p.code})\n  Status: ${p.status}, Progress: ${p.progress}%\n  Funding: $${this.formatCurrency(p.funding)}, Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
                };
            }
        }
        
        if (message.includes('morocco')) {
            const moroccoProjects = this.projects.filter(p => p.country.toLowerCase().includes('morocco'));
            if (moroccoProjects.length > 0) {
                return {
                    type: 'bot',
                    text: `🇲🇦 **Projects in Morocco:**\n\n${moroccoProjects.map(p => `• **${p.name}** (${p.code})\n  Status: ${p.status}, Progress: ${p.progress}%\n  Funding: $${this.formatCurrency(p.funding)}, Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
                };
            }
        }
        
        if (message.includes('ghana')) {
            const ghanaProjects = this.projects.filter(p => p.country.toLowerCase().includes('ghana'));
            if (ghanaProjects.length > 0) {
                return {
                    type: 'bot',
                    text: `🇬🇭 **Projects in Ghana:**\n\n${ghanaProjects.map(p => `• **${p.name}** (${p.code})\n  Status: ${p.status}, Progress: ${p.progress}%\n  Funding: $${this.formatCurrency(p.funding)}, Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
                };
            }
        }
        
        // Project by sector
        if (message.includes('renewable energy') || message.includes('renewable-energy')) {
            const renewableProjects = this.projects.filter(p => p.sector === 'renewable-energy');
            return {
                type: 'bot',
                text: `⚡ **Renewable Energy Projects (${renewableProjects.length}):**\n\n${renewableProjects.map(p => `• **${p.name}** - ${p.country}\n  Progress: ${p.progress}%, Funding: $${this.formatCurrency(p.funding)}\n  Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
            };
        }
        
        if (message.includes('forestry')) {
            const forestryProjects = this.projects.filter(p => p.sector === 'forestry');
            return {
                type: 'bot',
                text: `🌲 **Forestry Projects (${forestryProjects.length}):**\n\n${forestryProjects.map(p => `• **${p.name}** - ${p.country}\n  Progress: ${p.progress}%, Funding: $${this.formatCurrency(p.funding)}\n  Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
            };
        }
        
        // Monitoring and progress queries
        if (message.includes('monitor') || message.includes('progress') || message.includes('status')) {
            const activeProjects = this.projects.filter(p => p.status === 'active');
            const totalProgress = activeProjects.reduce((sum, p) => sum + p.progress, 0);
            const avgProgress = activeProjects.length > 0 ? Math.round(totalProgress / activeProjects.length) : 0;
            
            return {
                type: 'bot',
                text: `📊 **Project Monitoring Summary:**\n\n**Active Projects:** ${activeProjects.length}\n**Average Progress:** ${avgProgress}%\n**Total Funding Allocated:** $${this.formatCurrency(activeProjects.reduce((sum, p) => sum + p.funding, 0))}\n**Total Amount Spent:** $${this.formatCurrency(activeProjects.reduce((sum, p) => sum + p.spent, 0))}\n\n**Top Performing Projects:**\n${activeProjects.sort((a, b) => b.progress - a.progress).slice(0, 3).map(p => `• ${p.name}: ${p.progress}% complete`).join('\n')}`
            };
        }
        
        if (message.includes('performance') || message.includes('best') || message.includes('top')) {
            const topProjects = this.projects.filter(p => p.status === 'active').sort((a, b) => b.progress - a.progress).slice(0, 5);
            return {
                type: 'bot',
                text: `🏆 **Top Performing Projects:**\n\n${topProjects.map((p, index) => `${index + 1}. **${p.name}** - ${p.country}\n   Progress: ${p.progress}% | Funding: $${this.formatCurrency(p.funding)} | Spent: $${this.formatCurrency(p.spent)}`).join('\n\n')}`
            };
        }
        
        if (message.includes('funding') || message.includes('budget') || message.includes('cost')) {
            const totalFunding = this.projects.reduce((sum, p) => sum + p.funding, 0);
            const totalSpent = this.projects.reduce((sum, p) => sum + p.spent, 0);
            const remainingBudget = totalFunding - totalSpent;
            const fundingUtilization = totalFunding > 0 ? Math.round((totalSpent / totalFunding) * 100) : 0;
            
            return {
                type: 'bot',
                text: `💰 **Funding Overview:**\n\n**Total Budget:** $${this.formatCurrency(totalFunding)}\n**Total Spent:** $${this.formatCurrency(totalSpent)}\n**Remaining Budget:** $${this.formatCurrency(remainingBudget)}\n**Budget Utilization:** ${fundingUtilization}%\n\n**Funding by Sector:**\n${this.getFundingBySector()}\n\n**Highest Funded Project:** ${this.getHighestFundedProject()}`
            };
        }
        
        if (message.includes('region') || message.includes('geographic')) {
            const regions = {};
            this.projects.forEach(p => {
                const region = this.formatSector(p.region);
                if (!regions[region]) regions[region] = { count: 0, funding: 0, projects: [] };
                regions[region].count++;
                regions[region].funding += p.funding;
                regions[region].projects.push(p.name);
            });
            
            let response = `🌍 **Projects by Region:**\n\n`;
            Object.entries(regions).forEach(([region, data]) => {
                response += `**${region}:** ${data.count} projects, $${this.formatCurrency(data.funding)}\n`;
                response += `Projects: ${data.projects.join(', ')}\n\n`;
            });
            
            return { type: 'bot', text: response };
        }
        
        // Platform functionality
        if (message.includes('help') || message.includes('what can you do')) {
            return {
                type: 'bot',
                text: 'I can help you with: 📊 Project information and statistics, 🔍 Search and filter projects, 📈 Generate reports, 📝 Add new projects, 💰 Funding details, 📊 Monitoring data, 🌍 Regional analysis, and answer general questions about climate change and sustainability. What would you like to know?'
            };
        }
        
        if (message.includes('report') || message.includes('reports')) {
            return {
                type: 'bot',
                text: 'You can generate various types of reports in the Reporting tab: Quarterly reports, Annual reports, Progress reports, and Financial reports. You can also select specific projects and date ranges for customized reporting.'
            };
        }
        
        if (message.includes('add') || message.includes('create') || message.includes('new project')) {
            return {
                type: 'bot',
                text: 'To add a new project, go to the "Add Project" tab. You\'ll need to provide project details including name, code, country, sector, funding, and timeline. All required fields are marked with an asterisk (*).'
            };
        }
        
        // Climate change general knowledge
        if (message.includes('climate change') || message.includes('global warming')) {
            return {
                type: 'bot',
                text: 'Climate change refers to long-term shifts in global weather patterns and average temperatures. It\'s primarily caused by human activities like burning fossil fuels, deforestation, and industrial processes. Our projects focus on mitigation (reducing emissions) and adaptation (building resilience).'
            };
        }
        
        if (message.includes('renewable') || message.includes('solar') || message.includes('wind')) {
            return {
                type: 'bot',
                text: 'Renewable energy sources like solar, wind, and hydroelectric power are crucial for reducing greenhouse gas emissions. They provide clean, sustainable energy and help combat climate change while creating jobs and improving energy security.'
            };
        }
        
        if (message.includes('forest') || message.includes('deforestation')) {
            return {
                type: 'bot',
                text: 'Forests are vital carbon sinks that absorb CO2 from the atmosphere. Deforestation contributes to climate change by releasing stored carbon and reducing the planet\'s capacity to absorb emissions. Our forestry projects focus on conservation, restoration, and sustainable management.'
            };
        }
        
        // Greetings and casual conversation
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return {
                type: 'bot',
                text: 'Hello! 👋 I\'m here to help you with climate project management and answer any questions you might have. How can I assist you today?'
            };
        }
        
        if (message.includes('how are you') || message.includes('how\'s it going')) {
            return {
                type: 'bot',
                text: 'I\'m doing well, thank you for asking! I\'m excited to help you with climate project management. There\'s so much important work being done to address climate change, and I\'m here to support your efforts! 🌱'
            };
        }
        
        if (message.includes('thank') || message.includes('thanks')) {
            return {
                type: 'bot',
                text: 'You\'re very welcome! 😊 I\'m here to help make climate project management easier and more effective. Is there anything else you\'d like to know?'
            };
        }
        
        // Default response for unrecognized messages
        return {
            type: 'bot',
            text: 'I\'m not sure I understood that. I can help you with climate project information, platform features, funding details, monitoring data, or general climate change questions. Could you rephrase your question or ask something else?'
        };
    }
    
    generateProjectListResponse() {
        let response = `📋 **All Climate Projects (${this.projects.length}):**\n\n`;
        
        this.projects.forEach((project, index) => {
            response += `${index + 1}. **${project.name}**\n`;
            response += `   📍 ${project.country} | 🏷️ ${this.formatSector(project.sector)}\n`;
            response += `   💰 $${this.formatCurrency(project.funding)} | 📊 ${project.progress}% | 🔄 ${project.status}\n`;
            response += `   💸 Spent: $${this.formatCurrency(project.spent)}\n\n`;
        });
        
        return { type: 'bot', text: response };
    }
    
    getFundingBySector() {
        const sectorFunding = {};
        this.projects.forEach(p => {
            const sector = this.formatSector(p.sector);
            sectorFunding[sector] = (sectorFunding[sector] || 0) + p.funding;
        });
        
        return Object.entries(sectorFunding)
            .map(([sector, funding]) => `• ${sector}: $${this.formatCurrency(funding)}`)
            .join('\n');
    }
    
    getHighestFundedProject() {
        const highestProject = this.projects.reduce((max, p) => p.funding > max.funding ? p : max);
        return `${highestProject.name} - $${this.formatCurrency(highestProject.funding)}`;
    }

    clearUploadedFiles() {
        const uploadedFiles = document.getElementById('uploadedFiles');
        if (uploadedFiles) {
            uploadedFiles.innerHTML = '';
            uploadedFiles.classList.remove('has-files');
        }
    }

    scrollToNewProject(projectId) {
        const projectElement = document.querySelector(`[data-project-id="${projectId}"]`);
        if (projectElement) {
            projectElement.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
            
            // Add highlight effect
            projectElement.style.boxShadow = '0 0 20px rgba(102, 126, 234, 0.6)';
            setTimeout(() => {
                projectElement.style.boxShadow = '';
            }, 3000);
        }
    }

    loadProjectsReportingList() {
        const projectsList = document.getElementById('projectsReportingList');
        if (!projectsList) return;

        projectsList.innerHTML = '';
        
        this.projects.forEach(project => {
            const projectRow = this.createProjectReportingRow(project);
            projectsList.appendChild(projectRow);
        });
    }

    createProjectReportingRow(project) {
        const row = document.createElement('div');
        row.className = 'project-row';
        
        // Format dates
        const startDate = new Date(project.startDate).toLocaleDateString();
        const endDate = new Date(project.endDate).toLocaleDateString();
        
        row.innerHTML = `
            <div class="project-info-section">
                <div class="project-details">
                    <div class="project-name">${project.name}</div>
                    <div class="project-code">${project.code} | ${project.country}</div>
                    <div class="project-country">${startDate} - ${endDate}</div>
                </div>
                <div class="project-progress-indicator">
                    <div class="progress-bar-small">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                    <span class="progress-text">${project.progress}%</span>
                </div>
                <span class="project-status status-${project.status}">${project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
            </div>
            <div class="project-actions">
                <button class="btn btn-compliance" onclick="app.runComplianceCheck('${project.id}')">
                    <i class="fas fa-shield-alt"></i> Compliance
                </button>
                <button class="btn btn-auto-reporting" onclick="app.configureAutoReporting('${project.id}')">
                    <i class="fas fa-robot"></i> Auto Report
                </button>
                <button class="btn btn-settings" onclick="app.openProjectSettings('${project.id}')">
                    <i class="fas fa-cog"></i> Settings
                </button>
            </div>
        `;
        
        return row;
    }

    runComplianceCheck(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        this.showNotification(`Running compliance check for ${project.name}...`, 'info');
        
        // Simulate compliance check
        setTimeout(() => {
            const complianceScore = Math.floor(Math.random() * 40) + 60; // 60-100
            let complianceStatus = 'PASS';
            let complianceColor = '#28a745';
            
            if (complianceScore < 70) {
                complianceStatus = 'FAIL';
                complianceColor = '#dc3545';
            } else if (complianceScore < 85) {
                complianceStatus = 'WARNING';
                complianceColor = '#ffc107';
            }

            this.showNotification(`Compliance check completed for ${project.name}: ${complianceStatus} (${complianceScore}%)`, complianceScore < 70 ? 'error' : complianceScore < 85 ? 'warning' : 'success');
        }, 2000);
    }

    configureAutoReporting(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        this.showNotification(`Configuring auto-reporting for ${project.name}...`, 'info');
        
        // Show auto-reporting configuration modal
        const modalHTML = `
            <div class="auto-reporting-modal" id="autoReportingModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-robot"></i> Auto-Reporting Configuration</h3>
                        <button class="modal-close" onclick="this.closest('.auto-reporting-modal').remove()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <h4>${project.name}</h4>
                        <div class="form-group">
                            <label>Report Frequency</label>
                            <select class="form-control" id="reportFrequency">
                                <option value="weekly">Weekly</option>
                                <option value="monthly">Monthly</option>
                                <option value="quarterly">Quarterly</option>
                                <option value="annually">Annually</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Report Types</label>
                            <div class="checkbox-group">
                                <label><input type="checkbox" value="progress" checked> Progress Report</label>
                                <label><input type="checkbox" value="financial" checked> Financial Report</label>
                                <label><input type="checkbox" value="compliance"> Compliance Report</label>
                                <label><input type="checkbox" value="risk"> Risk Assessment</label>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Auto-Generate on</label>
                            <input type="date" class="form-control" id="nextReportDate">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-primary" onclick="app.saveAutoReportingConfig('${projectId}')">
                            <i class="fas fa-save"></i> Save Configuration
                        </button>
                        <button class="btn btn-secondary" onclick="this.closest('.auto-reporting-modal').remove()">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    saveAutoReportingConfig(projectId) {
        const frequency = document.getElementById('reportFrequency').value;
        const nextDate = document.getElementById('nextReportDate').value;
        
        this.showNotification('Auto-reporting configuration saved successfully!', 'success');
        
        // Remove modal
        const modal = document.getElementById('autoReportingModal');
        if (modal) {
            modal.remove();
        }
    }

    openProjectSettings(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        this.showNotification(`Opening settings for ${project.name}...`, 'info');
        
        // Show project settings modal
        const modalHTML = `
            <div class="project-settings-modal" id="projectSettingsModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-cog"></i> Project Settings</h3>
                        <button class="modal-close" onclick="this.closest('.project-settings-modal').remove()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <h4>${project.name}</h4>
                        <div class="form-group">
                            <label>Distribution List</label>
                            <textarea class="form-control" id="distributionList" rows="4" placeholder="Enter email addresses separated by commas">project.manager@gcf.org, stakeholder@gcf.org, finance@gcf.org</textarea>
                        </div>
                        <div class="form-group">
                            <label>Notification Preferences</label>
                            <div class="checkbox-group">
                                <label><input type="checkbox" value="email" checked> Email Notifications</label>
                                <label><input type="checkbox" value="sms"> SMS Alerts</label>
                                <label><input type="checkbox" value="dashboard"> Dashboard Alerts</label>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Report Templates</label>
                            <select class="form-control" id="reportTemplate">
                                <option value="standard">Standard Template</option>
                                <option value="detailed">Detailed Template</option>
                                <option value="executive">Executive Summary</option>
                                <option value="custom">Custom Template</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-primary" onclick="app.saveProjectSettings('${projectId}')">
                            <i class="fas fa-save"></i> Save Settings
                        </button>
                        <button class="btn btn-secondary" onclick="this.closest('.project-settings-modal').remove()">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    saveProjectSettings(projectId) {
        const distributionList = document.getElementById('distributionList').value;
        const reportTemplate = document.getElementById('reportTemplate').value;
        
        this.showNotification('Project settings saved successfully!', 'success');
        
        // Remove modal
        const modal = document.getElementById('projectSettingsModal');
        if (modal) {
            modal.remove();
        }
    }

    activateMonitoringAgent(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Show monitoring agent overlay
        const modalHTML = `
            <div class="monitoring-agent-overlay" id="monitoringAgentOverlay">
                <div class="monitoring-agent-container">
                    <div class="monitoring-agent-header">
                        <h3><i class="fas fa-robot"></i> Monitoring Agent</h3>
                        <p>Initializing monitoring system for ${project.name}...</p>
                    </div>
                    <div class="monitoring-progress-container">
                        <div class="monitoring-progress-bar">
                            <div class="monitoring-progress-fill" id="monitoringProgressFill"></div>
                        </div>
                        <div class="monitoring-progress-message" id="monitoringProgressMessage">Initializing...</div>
                    </div>
                    <div class="monitoring-steps">
                        <div class="monitoring-step active" id="monitoringStep1">
                            <i class="fas fa-database"></i>
                            <span>Accessing Project Details</span>
                        </div>
                        <div class="monitoring-step" id="monitoringStep2">
                            <i class="fas fa-search"></i>
                            <span>Analyzing Project Details</span>
                        </div>
                        <div class="monitoring-step" id="monitoringStep3">
                            <i class="fas fa-cog"></i>
                            <span>Setting Monitoring Parameters</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Start monitoring agent workflow
        this.startMonitoringAgentWorkflow(projectId);
    }

    startMonitoringAgentWorkflow(projectId) {
        const progressFill = document.getElementById('monitoringProgressFill');
        const progressMessage = document.getElementById('monitoringProgressMessage');
        const steps = ['monitoringStep1', 'monitoringStep2', 'monitoringStep3'];
        const messages = [
            'Accessing project details...',
            'Analyzing project details...',
            'Setting monitoring parameters...'
        ];

        let currentStep = 0;
        let progress = 0;

        const updateProgress = () => {
            if (currentStep >= steps.length) {
                // Workflow complete
                setTimeout(() => {
                    this.completeMonitoringAgentWorkflow(projectId);
                }, 1000);
                return;
            }

            // Update step
            steps.forEach((stepId, index) => {
                const step = document.getElementById(stepId);
                if (step) {
                    if (index < currentStep) {
                        step.classList.remove('active');
                        step.classList.add('completed');
                    } else if (index === currentStep) {
                        step.classList.add('active');
                        step.classList.remove('completed');
                    } else {
                        step.classList.remove('active', 'completed');
                    }
                }
            });

            // Update progress bar
            const stepProgress = (currentStep / steps.length) * 100;
            if (progressFill) {
                progressFill.style.width = stepProgress + '%';
            }

            // Update message
            if (progressMessage) {
                progressMessage.textContent = messages[currentStep];
            }

            // Move to next step after 2 seconds
            setTimeout(() => {
                currentStep++;
                updateProgress();
            }, 2000);
        };

        // Start the workflow
        updateProgress();
    }

    completeMonitoringAgentWorkflow(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        // Update progress message
        const progressMessage = document.getElementById('monitoringProgressMessage');
        if (progressMessage) {
            progressMessage.textContent = 'Monitoring agent activated successfully!';
        }

        // Show completion notification
        this.showNotification(`Monitoring agent activated for ${project.name}!`, 'success');

        // Close the overlay after 2 seconds
        setTimeout(() => {
            const overlay = document.getElementById('monitoringAgentOverlay');
            if (overlay) {
                overlay.remove();
            }
        }, 2000);
    }

    // User Profile Management
    initializeUserProfile() {
        // Set initial user data
        this.currentUser = {
            name: 'Dr. Sarah Johnson',
            designation: 'Senior Climate Analyst',
            email: 'sarah.johnson@gcf.org',
            role: 'analyst'
        };
        
        this.updateUserDisplay();
    }

    updateUserDisplay() {
        const userNameElement = document.querySelector('.user-name');
        const userDesignationElement = document.querySelector('.user-designation');
        
        if (userNameElement) {
            userNameElement.textContent = this.currentUser.name;
        }
        if (userDesignationElement) {
            userDesignationElement.textContent = this.currentUser.designation;
        }
    }

    openUserSettings() {
        this.showNotification('User settings panel will open here', 'info');
        this.hideUserDropdown();
    }

    switchUser() {
        this.showNotification('User switching functionality will be implemented here', 'info');
        this.hideUserDropdown();
    }

    logoutUser() {
        if (confirm('Are you sure you want to logout?')) {
            this.showNotification('Logging out...', 'info');
            setTimeout(() => {
                this.showNotification('Successfully logged out!', 'success');
                // Here you would typically redirect to login page or clear session
            }, 1000);
        }
        this.hideUserDropdown();
    }

    hideUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ClimateProjectManager();
});

// Global functions for onclick handlers
function showTab(tabName) {
    if (window.app) {
        window.app.showTab(tabName);
    }
}

function searchProjects() {
    if (window.app) {
        window.app.searchProjects();
    }
}

function viewProjectDetails(projectId) {
    if (window.app) {
        window.app.viewProjectDetails(projectId);
    }
}

function editProject(projectId) {
    if (window.app) {
        window.app.editProject(projectId);
    }
}

function generateReport() {
    if (window.app) {
        window.app.generateReport();
    }
}

// AI Agent Functions
function activateAIAgent() {
    // Validate form data
    const projectName = document.getElementById('projectName').value;
    const projectCountry = document.getElementById('projectCountry').value;
    const projectSector = document.getElementById('projectSector').value;
    const projectFunding = document.getElementById('projectFunding').value;
    const projectDescription = document.getElementById('projectDescription').value;

    if (!projectName || !projectCountry || !projectSector || !projectFunding || !projectDescription) {
        if (window.app) {
            window.app.showNotification('Please fill in all required fields before activating the AI agent.', 'warning');
        }
        return;
    }

    // Show agent overlay
    const agentOverlay = document.getElementById('agentOverlay');
    if (agentOverlay) {
        agentOverlay.classList.add('active');
    }

    // Start AI agent workflow
    startAIAgentWorkflow();
}

function startAIAgentWorkflow() {
    const progressBar = document.getElementById('agentProgressBar');
    const progressMessage = document.getElementById('progressMessage');
    const steps = ['step1', 'step2', 'step3'];

    let currentStep = 0;
    let progress = 0;

    const updateProgress = () => {
        if (currentStep >= steps.length) {
            // Workflow complete
            setTimeout(() => {
                hideAgentOverlay();
                showRiskAssessmentResults();
            }, 1000);
            return;
        }

        // Update step
        steps.forEach((stepId, index) => {
            const step = document.getElementById(stepId);
            if (step) {
                if (index < currentStep) {
                    step.classList.remove('active');
                    step.classList.add('completed');
                } else if (index === currentStep) {
                    step.classList.add('active');
                    step.classList.remove('completed');
                } else {
                    step.classList.remove('active', 'completed');
                }
            }
        });

        // Update progress bar
        const stepProgress = (currentStep / steps.length) * 100;
        if (progressBar) {
            progressBar.style.width = stepProgress + '%';
        }

        // Update message
        const messages = [
            'Capturing project details...',
            'Analyzing project documents...',
            'Generating risk assessment...'
        ];

        if (progressMessage) {
            progressMessage.textContent = messages[currentStep];
        }

        // Move to next step after 3 seconds
        setTimeout(() => {
            currentStep++;
            updateProgress();
        }, 3000);
    };

    // Start the workflow
    updateProgress();
}

function hideAgentOverlay() {
    const agentOverlay = document.getElementById('agentOverlay');
    if (agentOverlay) {
        agentOverlay.classList.remove('active');
    }
}

function showRiskAssessmentResults() {
    // Generate AI risk assessment based on form data
    const riskAssessment = generateAIRiskAssessment();
    
    // Populate risk content
    const riskContent = document.getElementById('riskContent');
    if (riskContent) {
        riskContent.textContent = riskAssessment;
    }

    // Show risk overlay
    const riskOverlay = document.getElementById('riskOverlay');
    if (riskOverlay) {
        riskOverlay.classList.add('active');
    }
}

function generateAIRiskAssessment() {
    const projectName = document.getElementById('projectName').value;
    const projectCountry = document.getElementById('projectCountry').value;
    const projectSector = document.getElementById('projectSector').value;
    const projectFunding = document.getElementById('projectFunding').value;
    const projectDescription = document.getElementById('projectDescription').value;
    const projectStartDate = document.getElementById('projectStartDate').value;
    const projectEndDate = document.getElementById('projectEndDate').value;

    // Calculate project duration
    const startDate = new Date(projectStartDate);
    const endDate = new Date(projectEndDate);
    const durationMonths = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24 * 30));

    // Generate sector-specific risks
    let sectorRisks = '';
    switch (projectSector) {
        case 'renewable-energy':
            sectorRisks = '• Technology obsolescence and rapid innovation cycles\n• Grid integration challenges and infrastructure limitations\n• Weather dependency and seasonal variations\n• Supply chain disruptions for specialized components';
            break;
        case 'forestry':
            sectorRisks = '• Illegal logging and poaching activities\n• Climate change impacts on forest ecosystems\n• Community resistance to land use changes\n• Long-term commitment requirements for forest growth';
            break;
        case 'water':
            sectorRisks = '• Extreme weather events and climate variability\n• Political conflicts over water resources\n• Infrastructure vulnerability to natural disasters\n• Regulatory changes in water management policies';
            break;
        case 'agriculture':
            sectorRisks = '• Climate variability affecting crop yields\n• Market price fluctuations for agricultural products\n• Traditional farming resistance to new practices\n• Soil degradation and water scarcity issues';
            break;
        case 'coastal':
            sectorRisks = '• Rising sea levels and coastal erosion\n• Extreme weather events and storm surges\n• Community displacement and social conflicts\n• Complex regulatory frameworks for coastal development';
            break;
        default:
            sectorRisks = '• Sector-specific risks to be assessed based on project scope';
    }

    // Generate comprehensive risk assessment
    const riskAssessment = `AI-GENERATED RISK ASSESSMENT FOR: ${projectName.toUpperCase()}

PROJECT OVERVIEW:
• Country: ${projectCountry}
• Sector: ${this.formatSector(projectSector)}
• Funding: $${this.formatCurrency(parseFloat(projectFunding))}
• Duration: ${durationMonths} months
• Start Date: ${projectStartDate}
• End Date: ${projectEndDate}

HIGH-RISK FACTORS:
• Large-scale funding requirement ($${this.formatCurrency(parseFloat(projectFunding))}) increases financial exposure
• Extended project timeline (${durationMonths} months) increases uncertainty
• Complex multi-stakeholder coordination required

SECTOR-SPECIFIC RISKS:
${sectorRisks}

OPERATIONAL RISKS:
• Project management complexity and coordination challenges
• Resource availability and skilled personnel requirements
• Regulatory compliance and permitting delays
• Stakeholder engagement and community acceptance

FINANCIAL RISKS:
• Currency fluctuations affecting project costs
• Inflation and cost escalation over project duration
• Funding disbursement delays and cash flow issues
• Budget overruns due to scope creep or unforeseen challenges

ENVIRONMENTAL RISKS:
• Climate change impacts on project viability
• Natural disasters and extreme weather events
• Environmental degradation and ecosystem impacts
• Compliance with environmental regulations and standards

MITIGATION STRATEGIES:
• Implement robust project management frameworks
• Establish clear communication channels with stakeholders
• Develop contingency plans for key risk areas
• Regular monitoring and adaptive management approaches
• Insurance coverage for major risk categories

RISK RATING: ${this.getRiskRating(parseFloat(projectFunding), durationMonths, projectSector)}

RECOMMENDATIONS:
• Conduct detailed feasibility studies before project initiation
• Establish strong governance and oversight mechanisms
• Implement comprehensive monitoring and evaluation systems
• Develop stakeholder engagement and communication strategies
• Consider phased implementation to reduce overall risk exposure`;

    return riskAssessment;
}

function formatCurrency(amount) {
    if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1) + 'M';
    } else if (amount >= 1000) {
        return (amount / 1000).toFixed(1) + 'K';
    }
    return amount.toLocaleString();
}

function formatSector(sector) {
    const sectors = {
        'renewable-energy': 'Renewable Energy',
        'forestry': 'Forestry',
        'water': 'Water Management',
        'agriculture': 'Agriculture',
        'coastal': 'Coastal Protection'
    };
    return sectors[sector] || sector;
}

function getRiskRating(funding, duration, sector) {
    let riskScore = 0;
    
    // Funding risk (higher funding = higher risk)
    if (funding > 100000000) riskScore += 3;
    else if (funding > 50000000) riskScore += 2;
    else if (funding > 10000000) riskScore += 1;
    
    // Duration risk (longer duration = higher risk)
    if (duration > 60) riskScore += 3;
    else if (duration > 36) riskScore += 2;
    else if (duration > 24) riskScore += 1;
    
    // Sector risk
    if (sector === 'coastal') riskScore += 2;
    else if (sector === 'renewable-energy') riskScore += 1;
    
    if (riskScore >= 6) return 'HIGH';
    else if (riskScore >= 4) return 'MEDIUM-HIGH';
    else if (riskScore >= 2) return 'MEDIUM';
    else return 'LOW';
}

function acceptRiskAssessment() {
    // Populate the risk assessment textarea
    const riskTextarea = document.getElementById('projectRisks');
    const riskContent = document.getElementById('riskContent');
    
    if (riskTextarea && riskContent) {
        riskTextarea.value = riskContent.textContent;
    }
    
    // Hide risk overlay
    const riskOverlay = document.getElementById('riskOverlay');
    if (riskOverlay) {
        riskOverlay.classList.remove('active');
    }
    
    // Show success notification
    if (window.app) {
        window.app.showNotification('Risk assessment accepted and populated!', 'success');
    }
}

function rejectRiskAssessment() {
    // Hide risk overlay
    const riskOverlay = document.getElementById('riskOverlay');
    if (riskOverlay) {
        riskOverlay.classList.remove('active');
    }
    
    // Show notification
    if (window.app) {
        window.app.showNotification('Risk assessment rejected. You can edit the textarea manually.', 'info');
    }
}

// Document upload helper function
function updateUploadedFilesDisplay() {
    if (window.app) {
        window.app.updateUploadedFilesDisplay();
    }
}

// Chatbot functions
function toggleChatbot() {
    const chatbotWindow = document.getElementById('chatbotWindow');
    if (chatbotWindow) {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active')) {
            // Focus on input when opening
            setTimeout(() => {
                const input = document.getElementById('chatbotInput');
                if (input) input.focus();
            }, 300);
        }
    }
}

function sendChatbotMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userMessage = {
        type: 'user',
        text: message
    };
    
    if (window.app) {
        window.app.addChatbotMessage(userMessage);
        window.app.processUserMessage(message);
    }
    
    // Clear input
    input.value = '';
    
    // Disable send button temporarily
    const sendButton = document.getElementById('chatbotSend');
    if (sendButton) {
        sendButton.disabled = true;
        setTimeout(() => {
            sendButton.disabled = false;
        }, 1000);
    }
}

function handleChatbotKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatbotMessage();
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Global functions for user dropdown
function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    const userInfo = document.querySelector('.user-info');
    
    if (dropdown && userInfo) {
        // Get the position of the user info button
        const rect = userInfo.getBoundingClientRect();
        
        // Position the dropdown directly adjacent to the user info button with no gap
        dropdown.style.top = rect.bottom + 'px';
        dropdown.style.right = (window.innerWidth - rect.right) + 'px';
        
        dropdown.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userProfile = document.querySelector('.user-profile-section');
    const dropdown = document.getElementById('userDropdown');
    
    if (userProfile && !userProfile.contains(event.target) && dropdown) {
        dropdown.classList.remove('show');
    }
});

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    app = new ClimateApp();
    app.initialize();
    app.initializeUserProfile();
});