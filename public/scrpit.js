const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editRole = document.getElementById("editRole");
const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");
const modalBackdrop = document.getElementById("modalBackdrop");
let editingId = null;

async function loadStudents() {
  studentList.innerHTML = "";
  try {
    const res = await fetch("http://localhost:5000/url/singleid");
    const data = await res.json();
    data.forEach((student) => {
      const li = document.createElement("li");

      const infoSpan = document.createElement("span");
      infoSpan.className = "student-info";
      infoSpan.textContent = `${student.name} - ${student.role}`;

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "action-btn";
      editBtn.onclick = () => openEditModal(student);

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.className = "action-btn";
      delBtn.onclick = () => deleteStudent(student._id);

      li.appendChild(infoSpan);
      li.appendChild(editBtn);
      li.appendChild(delBtn);
      studentList.appendChild(li);
    });
  } catch (err) {
    console.error("Error loading students:", err);
  }
}

// Handle form submission (Add)
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;

  try {
    const res = await fetch("http://localhost:5000/url/endpoint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, role }),
    });
    if (res.ok) {
      form.reset();
      loadStudents();
    }
  } catch (err) {
    console.error("Error adding student:", err);
  }
});

// Modal logic
function openEditModal(student) {
  editingId = student._id;
  editName.value = student.name;
  editRole.value = student.role;
  editModal.style.display = "block";
  modalBackdrop.style.display = "block";
}

saveEdit.onclick = async function () {
  try {
    const res = await fetch(`http://localhost:5000/url/updateid/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editName.value,
        role: editRole.value,
      }),
    });
    if (res.ok) {
      closeEditModal();
      loadStudents();
    }
  } catch (err) {
    console.error("Error updating student:", err);
  }
};

cancelEdit.onclick = closeEditModal;
modalBackdrop.onclick = closeEditModal;

function closeEditModal() {
  editModal.style.display = "none";
  modalBackdrop.style.display = "none";
  editingId = null;
}

// Delete student
async function deleteStudent(id) {
  if (!confirm("Are you sure to delete this student?")) return;
  try {
    const res = await fetch(`http://localhost:5000/url/delte/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      loadStudents();
    }
  } catch (err) {
    console.error("Error deleting student:", err);
  }
}

// Initial load
loadStudents();
