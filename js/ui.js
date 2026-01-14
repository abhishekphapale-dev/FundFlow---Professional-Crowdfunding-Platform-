// Show create modal
function showCreateModal() {
    document.getElementById('createModal').classList.add('active');
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    if (modalId === 'projectModal') {
        document.getElementById('paymentForm').style.display = 'none';
        document.getElementById('pledgeAmount').value = '';
    }
}

// Show success message
function showSuccess(message) {
    const successEl = document.getElementById('successMessage');
    successEl.textContent = message;
    successEl.classList.add('show');
    setTimeout(() => {
        successEl.classList.remove('show');
    }, 3000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}