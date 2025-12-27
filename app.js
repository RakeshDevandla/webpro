function createParticles() {
    const particles = document.getElementById('particles');
    if (!particles) return;
    for (let i = 0; i < 60; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 5 + 's';
        p.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particles.appendChild(p);
    }
}
createParticles();

function showLoader() {
    const overlay = document.getElementById('globalLoader');
    if (!overlay) return;
    overlay.classList.add('active');
}

function hideLoader() {
    const overlay = document.getElementById('globalLoader');
    if (!overlay) return;
    overlay.classList.remove('active');
}

const users = {
    karthik: { password: '31901', role: 'student', admission: '2500031901', year: '1st Year', branch: 'CSE', section: 'A' },
    sujith:  { password: '31904', role: 'student', admission: '2500031904', year: '1st Year', branch: 'CSE', section: 'A' },
    rakesh:  { password: '31730', role: 'student', admission: '2500031730', year: '1st Year', branch: 'ECE', section: 'B' },
    admin:   { password: '12345', role: 'admin',   name: 'Course Coordinator', dept: 'Computer Science', email: 'admin@abccollege.edu' }
};

let projects = [
    { id: 1, name: 'Online Library Management',  status: 'Completed',   deadline: '2025-12-30' },
    { id: 2, name: 'Smart Attendance System',    status: 'Pending',     deadline: '2026-01-10' },
    { id: 3, name: 'Campus Event Portal',        status: 'Pending',     deadline: '2026-01-20' },
    { id: 4, name: 'Peer Review Platform',       status: 'Completed',   deadline: '2025-12-28' },
    { id: 5, name: 'AI Chatbot for College',     status: 'Submitted',   deadline: '2026-02-01' },
    { id: 6, name: 'Online Exam System',         status: 'Submitted',   deadline: '2026-01-15' }
];

let submissions = [
    { project: 'Online Library Management', student: 'karthik', file: 'library_report.pdf', date: '2025-12-26 18:30' },
    { project: 'Smart Attendance System',   student: 'sujith',  file: 'attendance_doc.docx', date: '2025-12-26 19:10' },
    { project: 'Peer Review Platform',      student: 'rakesh',  file: 'peer_review_ppt.pptx', date: '2025-12-27 09:00' }
];

let feedbackData = [
    { project: 'Online Library Management', student: 'karthik', grade: 'A',  review: 'Excellent structure and clear modules.' },
    { project: 'Smart Attendance System',   student: 'sujith',  grade: 'B+', review: 'Good idea, improve UI consistency.' }
];

if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');
    const forgotToggle = document.getElementById('forgotToggle');
    const forgotPanel = document.getElementById('forgotPanel');

    forgotToggle.onclick = () => {
        forgotPanel.style.display = forgotPanel.style.display === 'block' ? 'none' : 'block';
    };

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const uname = document.getElementById('username').value.trim();
        const pwd = document.getElementById('password').value.trim();

        if (users[uname] && users[uname].password === pwd) {
            const role = users[uname].role;
            localStorage.setItem('currentUser', uname);
            showLoader();
            setTimeout(() => {
                if (role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'student.html';
                }
            }, 600);
        } else {
            alert('Invalid username or password.');
        }
    });

    window.addEventListener('load', hideLoader);
}

if (document.getElementById('studentContent')) {
    const currentUser = localStorage.getItem('currentUser') || 'karthik';
    const profileInitial = document.getElementById('studentProfileInitial');
    profileInitial.textContent = currentUser.charAt(0).toUpperCase();

    const tabs = document.querySelectorAll('#studentTabs .nav-tab');
    const content = document.getElementById('studentContent');

    function switchStudentTab(tab) {
        showLoader();
        setTimeout(() => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const id = tab.dataset.tab;
            if (id === 'student-projects') renderStudentProjects(currentUser, content);
            if (id === 'student-submissions') renderStudentSubmissions(currentUser, content);
            if (id === 'student-feedback') renderStudentFeedback(currentUser, content);
            if (id === 'student-profile') renderStudentProfile(currentUser, content);
            hideLoader();
        }, 400);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchStudentTab(tab));
    });

    switchStudentTab(document.querySelector('[data-tab="student-projects"]'));

    document.getElementById('studentProfileIcon').onclick = () => {
        const t = document.querySelector('[data-tab="student-profile"]');
        switchStudentTab(t);
    };

    document.getElementById('logoutStudent').onclick = () => {
        showLoader();
        setTimeout(() => {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }, 500);
    };

    window.addEventListener('load', hideLoader);
}

if (document.getElementById('adminContent')) {
    const tabs = document.querySelectorAll('#adminTabs .nav-tab');
    const content = document.getElementById('adminContent');

    function switchAdminTab(tab) {
        showLoader();
        setTimeout(() => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const id = tab.dataset.tab;
            if (id === 'admin-projects') renderAdminProjects(content);
            if (id === 'admin-submissions') renderAdminSubmissions(content);
            if (id === 'admin-feedback') renderAdminFeedback(content);
            if (id === 'admin-profile') renderAdminProfile(content);
            hideLoader();
        }, 400);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchAdminTab(tab));
    });

    switchAdminTab(document.querySelector('[data-tab="admin-projects"]'));

    document.getElementById('adminProfileIcon').onclick = () => {
        const t = document.querySelector('[data-tab="admin-profile"]');
        switchAdminTab(t);
    };

    document.getElementById('logoutAdmin').onclick = () => {
        showLoader();
        setTimeout(() => {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }, 500);
    };

    window.addEventListener('load', hideLoader);
}

function renderStudentProjects(user, container) {
    let html = `
        <h3>All Projects</h3>
        <p>View each project description, see whether it is Completed, Pending or Submitted, and note its deadline.</p>
        <div class="filter-row">
            <button class="filter-btn active" data-filter="all">All</button>
            <button class="filter-btn" data-filter="Completed">Completed</button>
            <button class="filter-btn" data-filter="Pending">Pending</button>
            <button class="filter-btn" data-filter="Submitted">Submitted</button>
        </div>
        <div class="projects-list" id="studentProjectsList">
    `;
    projects.forEach(p => {
        html += `
            <div class="project-item" data-id="${p.id}">
                <div>
                    <strong>${p.name}</strong>
                    <div style="font-size:12px;color:#666;">
                        ${p.status === 'Submitted' ? 'Status: Submitted' : 'Deadline: ' + p.deadline}
                    </div>
                </div>
                <span class="status-pill status-${p.status.toLowerCase()}">${p.status}</span>
            </div>
        `;
    });
    html += `</div><div class="project-details" id="projectDetails">Click a project to see details.</div>`;
    container.innerHTML = html;

    document.querySelectorAll('#studentProjectsList .project-item').forEach(item => {
        item.onclick = () => {
            const id = Number(item.dataset.id);
            showProjectDetails(id);
        };
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            filterStudentProjects(filter);
        };
    });
}

function filterStudentProjects(filter) {
    const list = document.getElementById('studentProjectsList');
    Array.from(list.children).forEach((item, index) => {
        const status = projects[index].status;
        item.style.display = (filter === 'all' || status === filter) ? 'flex' : 'none';
    });
}

function showProjectDetails(id) {
    const proj = projects.find(p => p.id === id);
    if (!proj) return;
    const box = document.getElementById('projectDetails');
    const statusText =
        proj.status === 'Submitted'
            ? 'You have submitted this project. No deadline is shown.'
            : `Status: ${proj.status}, Deadline: ${proj.deadline}`;
    box.innerHTML = `
        <h4>${proj.name}</h4>
        <p>This project is part of the structured peer review process to strengthen your technical and presentation skills.</p>
        <p><strong>${statusText}</strong></p>
    `;
}

function renderStudentSubmissions(user, container) {
    const availableProjects = projects.filter(p => p.status !== 'Submitted');
    let html = `
        <h3>Submissions</h3>
        <p>Upload your project work. Projects that are already submitted are not shown here.</p>
        <div style="margin-top:10px;">
            <label>Project:</label>
            <select id="submissionProject" style="margin-left:6px;padding:5px;border-radius:8px;">
                ${availableProjects.map(p => `<option value="${p.name}">${p.name}</option>`).join('')}
            </select>
            <div class="file-upload">
                <input type="file" id="submissionFile">
            </div>
            <button class="submit-btn" id="submitProjectBtn">Submit Project</button>
        </div>
        <div style="margin-top:18px;">
            <h4>Your previous submissions</h4>
            ${renderStudentSubmissionList(user)}
        </div>
    `;
    container.innerHTML = html;

    document.getElementById('submitProjectBtn').onclick = () => {
        submitProject(user);
    };
}

function renderStudentSubmissionList(user) {
    const mySubs = submissions.filter(s => s.student === user);
    if (mySubs.length === 0) return '<p style="font-size:13px;color:#777;">No submissions yet.</p>';
    let html = '<ul style="font-size:13px;">';
    mySubs.forEach(s => {
        html += `<li>${s.project} - ${s.file} (${s.date})</li>`;
    });
    html += '</ul>';
    return html;
}

function submitProject(user) {
    const projName = document.getElementById('submissionProject').value;
    const fileInput = document.getElementById('submissionFile');
    if (!fileInput.files[0]) {
        alert('Please choose a file to submit.');
        return;
    }
    const fileName = fileInput.files[0].name;
    const now = new Date();
    const dateStr = now.toISOString().slice(0,16).replace('T', ' ');
    submissions.push({ project: projName, student: user, file: fileName, date: dateStr });

    const proj = projects.find(p => p.name === projName);
    if (proj) proj.status = 'Submitted';

    alert('Submission recorded (demo).');
    const container = document.getElementById('studentContent');
    renderStudentSubmissions(user, container);
}

function renderStudentFeedback(user, container) {
    const myFeedback = feedbackData.filter(f => f.student === user);
    let html = `
        <h3>Feedback & Reviews</h3>
        <p>See grades and detailed comments for your projects. If there is no feedback yet, the review is still Pending.</p>
    `;
    if (myFeedback.length === 0) {
        html += `<p style="margin-top:10px;font-size:13px;color:#777;">No feedback yet. Status: Pending.</p>`;
    } else {
        myFeedback.forEach(f => {
            html += `
                <div style="margin-top:12px;padding:10px;border-radius:14px;background:#f3f7ff;">
                    <strong>${f.project}</strong><br>
                    Grade: <span class="badge">${f.grade}</span><br>
                    Review: ${f.review}
                </div>
            `;
        });
    }
    container.innerHTML = html;
}

function renderStudentProfile(user, container) {
    const u = users[user];
    container.innerHTML = `
        <h3>Student Profile</h3>
        <div class="profile-card">
            <div class="profile-avatar">${user.charAt(0).toUpperCase()}</div>
            <div class="profile-info">
                <p><strong>Name:</strong> ${user}</p>
                <p><strong>Admission Number:</strong> ${u.admission}</p>
                <p><strong>Year:</strong> ${u.year}</p>
                <p><strong>Branch:</strong> ${u.branch}</p>
                <p><strong>Section:</strong> ${u.section}</p>
                <p>
                    <span class="badge">ABC College</span>
                    <span class="badge">Formal Peer Review Member</span>
                </p>
            </div>
        </div>
    `;
}

function renderAdminProjects(container) {
    let html = `
        <h3>Projects</h3>
        <p>View all existing projects and add new ones with deadlines.</p>
        <div class="projects-list">
    `;
    projects.forEach(p => {
        html += `
            <div class="project-item">
                <div>
                    <strong>${p.name}</strong>
                    <div style="font-size:12px;color:#666;">Deadline: ${p.deadline}</div>
                </div>
            </div>
        `;
    });
    html += `
        </div>
        <div style="margin-top:18px;padding-top:10px;border-top:1px dashed #ddd;">
            <h4>Add Project</h4>
            <div style="margin-top:8px;">
                <input type="text" id="adminProjName" placeholder="Project name" style="padding:6px;border-radius:10px;border:1px solid #ccc;width:60%;max-width:280px;">
                <input type="date" id="adminProjDeadline" style="padding:6px;border-radius:10px;border:1px solid #ccc;margin-left:6px;">
            </div>
            <div style="margin-top:8px;">
                <textarea id="adminProjDesc" rows="3" style="width:100%;border-radius:10px;border:1px solid:#ccc;padding:8px;" placeholder="Description (for information only)"></textarea>
            </div>
            <button class="submit-btn" id="adminAddProjectBtn">Add Project</button>
        </div>
    `;
    container.innerHTML = html;
    document.getElementById('adminAddProjectBtn').onclick = () => {
        const name = document.getElementById('adminProjName').value.trim();
        const dl = document.getElementById('adminProjDeadline').value;
        if (!name || !dl) {
            alert('Enter project name and deadline.');
            return;
        }
        const id = projects.length ? projects[projects.length - 1].id + 1 : 1;
        projects.push({ id, name, status: 'Pending', deadline: dl });
        alert('Project added (demo).');
        renderAdminProjects(container);
    };
}

function renderAdminSubmissions(container) {
    let html = `
        <h3>Submissions</h3>
        <p>View all student submissions with project, name and submission time.</p>
        <div style="margin-top:10px;">
            <div class="table-header">
                <div>Project</div>
                <div>Student</div>
                <div>File</div>
                <div>Date & Time</div>
            </div>
    `;
    submissions.forEach(s => {
        html += `
            <div class="table-row">
                <div>${s.project}</div>
                <div>${s.student}</div>
                <div>${s.file}</div>
                <div>${s.date}</div>
            </div>
        `;
    });
    html += `</div>`;
    container.innerHTML = html;
}

function renderAdminFeedback(container) {
    const submittedKeys = submissions.map(s => s.project + '|' + s.student);
    const givenKeys = feedbackData.map(f => f.project + '|' + f.student);

    const pending = submittedKeys
        .filter(k => !givenKeys.includes(k))
        .map(k => {
            const [project, student] = k.split('|');
            return { project, student };
        });

    let html = `
        <h3>Feedback & Reviews</h3>
        <p>Review submitted projects. Given reviews and pending reviews are listed separately.</p>

        <div style="margin-top:12px;padding:10px;border-radius:14px;background:#f3f7ff;">
            <h4>Given Reviews</h4>
    `;
    if (feedbackData.length === 0) {
        html += `<p style="font-size:13px;color:#777;">No reviews given yet.</p>`;
    } else {
        feedbackData.forEach(f => {
            html += `
                <div style="margin-top:8px;padding:8px;border-radius:12px;background:#fff;">
                    <strong>${f.student}</strong> - ${f.project} |
                    Grade: <span class="badge">${f.grade}</span><br>
                    ${f.review}
                </div>
            `;
        });
    }
    html += `</div>`;

    html += `
        <div style="margin-top:12px;padding:10px;border-radius:14px;background:#f8f9ff;">
            <h4>Pending Reviews</h4>
    `;
    if (pending.length === 0) {
        html += `<p style="font-size:13px;color:#777;">No pending reviews. All submitted projects have feedback.</p>`;
    } else {
        html += `<ul id="pendingList" style="font-size:13px;">`;
        pending.forEach((p, idx) => {
            html += `
                <li style="margin-top:6px;cursor:pointer;" data-index="${idx}" class="pending-item">
                    ${p.student} - ${p.project}
                </li>
            `;
        });
        html += `</ul>`;
    }
    html += `</div>`;

    html += `
        <div id="reviewFormBlock" style="margin-top:16px;padding:10px;border-radius:14px;background:#eef3ff;display:none;">
            <h4>Give Review</h4>
            <div style="margin-top:8px;">
                <label>Student: </label>
                <input type="text" id="fbStudent" readonly style="padding:4px;border-radius:8px;border:1px solid #ccc;width:120px;background:#f9f9f9;">
                <label style="margin-left:8px;">Project: </label>
                <input type="text" id="fbProject" readonly style="padding:4px;border-radius:8px;border:1px solid #ccc;width:220px;background:#f9f9f9;">
            </div>
            <div style="margin-top:8px;">
                <label>Grade: </label>
                <input type="text" id="fbGrade" style="padding:4px;border-radius:8px;border:1px solid #ccc;width:80px;">
            </div>
            <div style="margin-top:8px;">
                <textarea id="fbReview" rows="3" style="width:100%;border-radius:10px;border:1px solid #ccc;padding:8px;" placeholder="Write review about the project..."></textarea>
            </div>
            <button class="submit-btn" id="fbSaveBtn">Save Feedback</button>
        </div>
    `;
    container.innerHTML = html;

    const pendingItems = container.querySelectorAll('.pending-item');
    const formBlock = document.getElementById('reviewFormBlock');
    let currentPending = null;

    pendingItems.forEach((li, i) => {
        li.onclick = () => {
            const p = pending[i];
            currentPending = p;
            document.getElementById('fbStudent').value = p.student;
            document.getElementById('fbProject').value = p.project;
            document.getElementById('fbGrade').value = '';
            document.getElementById('fbReview').value = '';
            formBlock.style.display = 'block';
        };
    });

    const saveBtn = document.getElementById('fbSaveBtn');
    if (saveBtn) {
        saveBtn.onclick = () => {
            if (!currentPending) {
                alert('Select a pending item first.');
                return;
            }
            const grade = document.getElementById('fbGrade').value.trim();
            const review = document.getElementById('fbReview').value.trim();
            if (!grade || !review) {
                alert('Enter grade and review.');
                return;
            }
            feedbackData.push({
                student: currentPending.student,
                project: currentPending.project,
                grade,
                review
            });
            alert('Feedback saved.');
            renderAdminFeedback(container);
        };
    }
}

function renderAdminProfile(container) {
    const u = users.admin;
    container.innerHTML = `
        <h3>Admin Profile</h3>
        <div class="profile-card">
            <div class="profile-avatar">A</div>
            <div class="profile-info">
                <p><strong>Name:</strong> ${u.name}</p>
                <p><strong>Role:</strong> Platform Administrator</p>
                <p><strong>Department:</strong> ${u.dept}</p>
                <p><strong>Email:</strong> ${u.email}</p>
                <p>
                    <span class="badge">ABC College</span>
                    <span class="badge">Formal Peer Review Coordinator</span>
                </p>
            </div>
        </div>
    `;
}