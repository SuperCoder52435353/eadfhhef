// ========== DASHBOARD ==========

function loadDashboard() {
    const mainContent = document.getElementById('mainContent');
    
    // Get user progress
    const progress = ProgressAnalyzer.getUserProgress(currentUser.username);
    
    mainContent.innerHTML = `
        <div class="page active">
            <div class="page-header">
                <h1>Welcome, ${currentUser.username}! 👋</h1>
                <p>Track your English learning journey</p>
            </div>
            
            <!-- Stats Grid -->
            <div class="stats-grid">
                <div class="stat-card" style="border-left: 4px solid #10b981;">
                    <div class="stat-icon">📚</div>
                    <div class="stat-value">${progress.totalReading}</div>
                    <div class="stat-label">Stories Read</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #6366f1;">
                    <div class="stat-icon">📝</div>
                    <div class="stat-value">${progress.totalTests}</div>
                    <div class="stat-label">Tests Completed</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #f59e0b;">
                    <div class="stat-icon">🎮</div>
                    <div class="stat-value">${progress.totalGames}</div>
                    <div class="stat-label">Games Played</div>
                </div>
                
                <div class="stat-card" style="border-left: 4px solid #ef4444;">
                    <div class="stat-icon">🎯</div>
                    <div class="stat-value">${progress.accuracy}%</div>
                    <div class="stat-label">Accuracy</div>
                </div>
            </div>
            
            <!-- Level Progress -->
            <div class="section-header">
                <h2>Your Level Progress</h2>
                <p>Track your progress across different levels</p>
            </div>
            
            <div class="level-progress-grid">
                ${generateLevelProgress()}
            </div>
            
            <!-- Quick Actions -->
            <div class="section-header">
                <h2>Quick Actions</h2>
                <p>Continue your learning journey</p>
            </div>
            
            <div class="quick-actions-grid">
                <div class="action-card" onclick="navigateTo('reading')">
                    <div class="action-icon">📚</div>
                    <h3>Start Reading</h3>
                    <p>Improve comprehension skills</p>
                </div>
                
                <div class="action-card" onclick="navigateTo('tests')">
                    <div class="action-icon">📝</div>
                    <h3>Take Tests</h3>
                    <p>Test your knowledge</p>
                </div>
                
                <div class="action-card" onclick="navigateTo('games')">
                    <div class="action-icon">🎮</div>
                    <h3>Play Games</h3>
                    <p>Learn through fun</p>
                </div>
                
                <div class="action-card" onclick="navigateTo('ai')">
                    <div class="action-icon">🤖</div>
                    <h3>AI Assistant</h3>
                    <p>Chat and practice</p>
                </div>
            </div>
            
            <!-- Recent Activity -->
            ${generateRecentActivity()}
        </div>
    `;
    
    addDashboardStyles();
}

function generateLevelProgress() {
    const stats = currentUser.stats;
    const levels = [
        { id: 'beginner', name: 'Beginner', color: '#10b981' },
        { id: 'b1', name: 'Intermediate (B1)', color: '#06b6d4' },
        { id: 'b2', name: 'Upper-Intermediate (B2)', color: '#6366f1' },
        { id: 'c1', name: 'Advanced (C1)', color: '#f59e0b' },
        { id: 'c2', name: 'Proficiency (C2)', color: '#ef4444' }
    ];
    
    return levels.map(level => {
        const reading = stats.reading[level.id] || 0;
        const tests = stats.tests[level.id] || 0;
        const games = stats.games[level.id] || 0;
        const total = reading + tests + games;
        
        return `
            <div class="level-card">
                <div class="level-header" style="border-bottom: 3px solid ${level.color};">
                    <h3>${level.name}</h3>
                    <span class="level-badge" style="background: ${level.color};">${total}</span>
                </div>
                <div class="level-stats">
                    <div class="level-stat">
                        <span class="stat-icon">📚</span>
                        <span>${reading} stories</span>
                    </div>
                    <div class="level-stat">
                        <span class="stat-icon">📝</span>
                        <span>${tests} tests</span>
                    </div>
                    <div class="level-stat">
                        <span class="stat-icon">🎮</span>
                        <span>${games} games</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function generateRecentActivity() {
    const testHistory = currentUser.testHistory || [];
    const recentTests = testHistory.slice(-5).reverse();
    
    if (recentTests.length === 0) {
        return `
            <div class="section-header">
                <h2>Recent Activity</h2>
            </div>
            <div class="empty-state">
                <div class="empty-icon">📊</div>
                <h3>No activity yet</h3>
                <p>Start learning to see your progress here</p>
            </div>
        `;
    }
    
    return `
        <div class="section-header">
            <h2>Recent Tests</h2>
            <a href="#" onclick="navigateTo('progress'); return false;">View All →</a>
        </div>
        
        <div class="activity-list">
            ${recentTests.map(test => `
                <div class="activity-item">
                    <div class="activity-icon" style="background: ${Utils.getLevelColor(test.level)};">
                        ${test.type === 'grammar' ? '📝' : '📖'}
                    </div>
                    <div class="activity-info">
                        <h4>${test.type === 'grammar' ? 'Grammar Test' : 'Vocabulary Test'}</h4>
                        <p>${Utils.getLevelName(test.level)} • ${Utils.formatDate(test.date)}</p>
                    </div>
                    <div class="activity-score">
                        <span class="score ${test.score >= 70 ? 'pass' : 'fail'}">${test.score}%</span>
                        <span class="score-detail">${test.correct}/${test.correct + test.wrong}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function addDashboardStyles() {
    if (document.getElementById('dashboardStyles')) return;
    
    const style = document.createElement('style');
    style.id = 'dashboardStyles';
    style.textContent = `
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 40px 0 20px;
        }
        
        .section-header h2 {
            font-size: 24px;
            font-weight: 700;
        }
        
        .section-header p {
            color: var(--text-secondary);
            font-size: 14px;
        }
        
        .section-header a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 600;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        
        .stat-card {
            background: var(--dark-light);
            padding: 24px;
            border-radius: 16px;
            border: 1px solid var(--border);
            transition: all 0.3s;
        }
        
        .stat-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
        }
        
        .stat-icon {
            font-size: 32px;
            margin-bottom: 12px;
        }
        
        .stat-value {
            font-size: 36px;
            font-weight: 700;
            margin-bottom: 8px;
        }
        
        .stat-label {
            color: var(--text-secondary);
            font-size: 14px;
        }
        
        .level-progress-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        
        .level-card {
            background: var(--dark-light);
            border-radius: 12px;
            border: 1px solid var(--border);
            overflow: hidden;
            transition: all 0.3s;
        }
        
        .level-card:hover {
            transform: translateY(-4px);
            border-color: var(--primary);
        }
        
        .level-header {
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .level-header h3 {
            font-size: 16px;
            font-weight: 600;
        }
        
        .level-badge {
            padding: 4px 12px;
            border-radius: 12px;
            color: white;
            font-weight: 700;
            font-size: 14px;
        }
        
        .level-stats {
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .level-stat {
            display: flex;
            align-items: center;
            gap: 12px;
            color: var(--text-secondary);
            font-size: 14px;
        }
        
        .quick-actions-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        
        .action-card {
            background: var(--dark-light);
            padding: 28px;
            border-radius: 16px;
            border: 2px solid var(--border);
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .action-card:hover {
            border-color: var(--primary);
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(99, 102, 241, 0.2);
        }
        
        .action-icon {
            font-size: 48px;
            margin-bottom: 16px;
        }
        
        .action-card h3 {
            font-size: 18px;
            margin-bottom: 8px;
        }
        
        .action-card p {
            color: var(--text-secondary);
            font-size: 14px;
        }
        
        .activity-list {
            display: grid;
            gap: 12px;
        }
        
        .activity-item {
            background: var(--dark-light);
            padding: 20px;
            border-radius: 12px;
            border: 1px solid var(--border);
            display: flex;
            align-items: center;
            gap: 16px;
            transition: all 0.2s;
        }
        
        .activity-item:hover {
            border-color: var(--primary);
        }
        
        .activity-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }
        
        .activity-info {
            flex: 1;
        }
        
        .activity-info h4 {
            font-size: 16px;
            margin-bottom: 4px;
        }
        
        .activity-info p {
            color: var(--text-secondary);
            font-size: 13px;
        }
        
        .activity-score {
            text-align: right;
        }
        
        .score {
            font-size: 20px;
            font-weight: 700;
            display: block;
            margin-bottom: 4px;
        }
        
        .score.pass {
            color: var(--success);
        }
        
        .score.fail {
            color: var(--danger);
        }
        
        .score-detail {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .empty-state {
            text-align: center;
            padding: 60px 20px;
        }
        
        .empty-icon {
            font-size: 64px;
            margin-bottom: 16px;
        }
        
        .empty-state h3 {
            font-size: 20px;
            margin-bottom: 8px;
        }
        
        .empty-state p {
            color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
            .stats-grid,
            .level-progress-grid,
            .quick-actions-grid {
                grid-template-columns: 1fr;
            }
            
            .section-header {
                flex-direction: column;
                align-items: flex-start;
                gap: 8px;
            }
        }
    `;
    
    document.head.appendChild(style);
}