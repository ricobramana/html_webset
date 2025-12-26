// Navigation
const navItems = document.querySelectorAll(".nav-item:not(.logout)")
const pages = document.querySelectorAll(".page")
const sidebar = document.querySelector(".sidebar")
const menuToggle = document.querySelector(".menu-toggle")
const logoutBtn = document.querySelector(".logout")

// Page Navigation
navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault()

    // Remove active from all nav items
    navItems.forEach((nav) => nav.classList.remove("active"))

    // Add active to clicked item
    item.classList.add("active")

    // Get page id
    const pageId = item.dataset.page

    // Update page title
    const titleMap = {
      dashboard: "Dashboard",
      wewenang: "Wewenang Akses",
      "daftar-pengguna": "Daftar Pengguna",
      profil: "Profil Saya",
      "ubah-profil": "Ubah Profil",
      "ubah-password": "Ubah Kata Sandi",
      "data-laporan": "Data Laporan",
      "arsip-laporan": "Arsip Laporan",
    }

    document.querySelector(".header h1").textContent = titleMap[pageId] || "Dashboard"

    // Hide all pages
    pages.forEach((page) => page.classList.remove("active"))

    // Show selected page
    document.getElementById(pageId).classList.add("active")

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("active")
    }
  })
})

// Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active")
})

// Logout
logoutBtn.addEventListener("click", (e) => {
  e.preventDefault()
  if (confirm("Apakah Anda yakin ingin keluar?")) {
    alert("Anda berhasil logout")
    // Redirect to login page
  }
})

// Form Submission
const forms = document.querySelectorAll(".form")
forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Data berhasil disimpan!")
  })
})

// Status Update
const statusSelects = document.querySelectorAll(".status-select")
statusSelects.forEach((select) => {
  select.addEventListener("change", function () {
    if (this.value !== "") {
      alert(`Status diubah menjadi: ${this.value}`)
    }
  })
})

// Simpan Button
const simpanButtons = document.querySelectorAll(".btn-primary")
simpanButtons.forEach((btn) => {
  if (btn.textContent.includes("Simpan")) {
    btn.addEventListener("click", function (e) {
      // Only prevent default if inside a form
      if (!this.form) {
        e.preventDefault()
      }
      alert("Data berhasil disimpan!")
    })
  }
})

// Pagination
const paginationBtns = document.querySelectorAll(".btn-pagination")
paginationBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    if (this.textContent !== "◀" && this.textContent !== "▶") {
      paginationBtns.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")
      alert("Halaman " + this.textContent + " dipilih")
    }
  })
})

// Search/Filter
const searchBtns = document.querySelectorAll(".btn-search")
searchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Mencari laporan...")
  })
})

// Close sidebar when clicking outside on mobile
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
      sidebar.classList.remove("active")
    }
  }
})
