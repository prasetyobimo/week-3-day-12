
let projects = []; // Simpan sementara, hilang saat refresh

function addProject(name, desc, imageUrl) {
  const project = { name, desc, imageUrl };
  projects.push(project);
  renderProjects();
}

// --- Render Semua Projects ---
function renderProjects() {
  projectsContainer.innerHTML = projects.map((project, index) => `
    <div class="card" data-index="${index}">
      <img src="${project.imageUrl}" alt="${project.name}" width="150">
      <h3>${project.name}</h3>
      <p>${project.desc}</p>
      <button class="delete-btn" data-index="${index}">Delete</button>
    </div>
  `).join('');

  projectsContainer.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', e => {
      const index = parseInt(card.dataset.index);
      if (e.target.classList.contains('delete-btn')) {
        e.stopPropagation();
        deleteProject(index);
      } else {
        showDetail(index);
      }
    });
  });
}

// --- Delete Project ---
function deleteProject(index) {
  projects.splice(index, 1);
  renderProjects();
}

// --- Tampilkan Detail Project ---
function showDetail(index) {
  const project = projects[index];
  sessionStorage.setItem('selectedProject', JSON.stringify(project));
  window.location.href = 'detail-project';
}


// --- Kembali ke Daftar Project ---
function backToList() {
  detailSection.style.display = 'none';
  listSection.style.display = 'block';
}
