// App Store Search JavaScript Functionality

document.addEventListener('DOMContentLoaded', function () {
  // Search functionality
  const searchInput = document.querySelector('.search-input');
  const appItems = document.querySelectorAll('.app-item');
  const discoverItems = document.querySelectorAll('.discover-item');

  // Search input event listener
  searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();

    appItems.forEach((item) => {
      const appName = item.querySelector('.app-name').textContent.toLowerCase();
      const appCategory = item.querySelector('.app-category').textContent.toLowerCase();

      if (appName.includes(searchTerm) || appCategory.includes(searchTerm)) {
        item.style.display = 'flex';
      } else {
        item.style.display = searchTerm === '' ? 'flex' : 'none';
      }
    });
  });

  // Discover items click functionality
  discoverItems.forEach((item) => {
    item.addEventListener('click', function () {
      const searchTerm = this.textContent;
      searchInput.value = searchTerm;
      searchInput.dispatchEvent(new Event('input'));
    });
  });

  // App item click functionality
  appItems.forEach((item) => {
    item.addEventListener('click', function () {
      const appName = this.querySelector('.app-name').textContent;
      const price = this.querySelector('.price-button').textContent;

      // Simulate app download/install
      showInstallModal(appName, price);
    });
  });

  // Price button click functionality
  const priceButtons = document.querySelectorAll('.price-button');
  priceButtons.forEach((button) => {
    button.addEventListener('click', function (e) {
      e.stopPropagation(); // Prevent app item click
      const appName = this.closest('.app-item').querySelector('.app-name').textContent;
      const price = this.textContent;

      showInstallModal(appName, price);
    });
  });

  // Bottom navigation functionality
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach((item) => {
    item.addEventListener('click', function () {
      // Remove active class from all items
      navItems.forEach((nav) => nav.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');

      const navLabel = this.querySelector('.nav-label').textContent;
      showNavigationMessage(navLabel);
    });
  });

  // Profile picture click functionality
  const profilePic = document.querySelector('.profile-pic');
  profilePic.addEventListener('click', function () {
    showProfileModal();
  });

  // Simulate real-time time update
  updateTime();
  setInterval(updateTime, 60000); // Update every minute
});

// Show install modal
function showInstallModal(appName, price) {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Install ${appName}</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <p>Would you like to install <strong>${appName}</strong}?</p>
                <p class="price-info">Price: ${price}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary cancel-btn">Cancel</button>
                <button class="btn btn-primary install-btn">Install</button>
            </div>
        </div>
    `;

  // Add modal styles
  const modalStyles = document.createElement('style');
  modalStyles.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background-color: #1c1c1e;
            border-radius: 12px;
            padding: 20px;
            max-width: 300px;
            width: 90%;
            animation: slideUp 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }
        
        .modal-header h3 {
            color: #fff;
            font-size: 18px;
            font-weight: 600;
        }
        
        .close-btn {
            background: none;
            border: none;
            color: #8e8e93;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-body {
            margin-bottom: 20px;
        }
        
        .modal-body p {
            color: #fff;
            margin-bottom: 10px;
        }
        
        .price-info {
            color: #007aff;
            font-weight: 600;
        }
        
        .modal-footer {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
        }
        
        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        
        .btn-secondary {
            background-color: #2c2c2e;
            color: #fff;
        }
        
        .btn-secondary:hover {
            background-color: #3a3a3c;
        }
        
        .btn-primary {
            background-color: #007aff;
            color: #fff;
        }
        
        .btn-primary:hover {
            background-color: #0056b3;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(20px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

  document.head.appendChild(modalStyles);
  document.body.appendChild(modal);

  // Close modal functionality
  const closeBtn = modal.querySelector('.close-btn');
  const cancelBtn = modal.querySelector('.cancel-btn');
  const installBtn = modal.querySelector('.install-btn');

  function closeModal() {
    modal.remove();
    modalStyles.remove();
  }

  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  installBtn.addEventListener('click', function () {
    showInstallSuccess(appName);
    closeModal();
  });

  // Close modal when clicking outside
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Show install success message
function showInstallSuccess(appName) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = `${appName} installed successfully!`;

  const toastStyles = document.createElement('style');
  toastStyles.textContent = `
        .toast {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: #34c759;
            color: #fff;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            z-index: 1001;
            animation: toastSlide 0.3s ease;
        }
        
        @keyframes toastSlide {
            from { 
                opacity: 0;
                transform: translate(-50%, -60px);
            }
            to { 
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
    `;

  document.head.appendChild(toastStyles);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
    toastStyles.remove();
  }, 2000);
}

// Show navigation message
function showNavigationMessage(navLabel) {
  const toast = document.createElement('div');
  toast.className = 'nav-toast';
  toast.textContent = `Navigating to ${navLabel}...`;

  const toastStyles = document.createElement('style');
  toastStyles.textContent = `
        .nav-toast {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #007aff;
            color: #fff;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            z-index: 1001;
            animation: navToastSlide 0.3s ease;
        }
        
        @keyframes navToastSlide {
            from { 
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to { 
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;

  document.head.appendChild(toastStyles);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
    toastStyles.remove();
  }, 1500);
}

// Show profile modal
function showProfileModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Profile</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="profile-info">
                    <div class="profile-avatar">👨</div>
                    <h4>User Profile</h4>
                    <p>Welcome to the App Store!</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary close-btn">Close</button>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('.close-btn');
  closeBtn.addEventListener('click', function () {
    modal.remove();
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// Update time display
function updateTime() {
  const timeElement = document.querySelector('.time');
  if (timeElement) {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const timeString = `${hours}:${minutes.toString().padStart(2, '0')}`;
    timeElement.textContent = timeString;
  }
}

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function () {
  // Add hover effects to app items
  const appItems = document.querySelectorAll('.app-item');
  appItems.forEach((item) => {
    item.addEventListener('mouseenter', function () {
      this.style.transform = 'translateX(5px)';
      this.style.transition = 'transform 0.2s ease';
    });

    item.addEventListener('mouseleave', function () {
      this.style.transform = 'translateX(0)';
    });
  });

  // Add click animation to buttons
  const buttons = document.querySelectorAll('.price-button, .discover-item, .nav-item');
  buttons.forEach((button) => {
    button.addEventListener('mousedown', function () {
      this.style.transform = 'scale(0.95)';
    });

    button.addEventListener('mouseup', function () {
      this.style.transform = 'scale(1)';
    });

    button.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1)';
    });
  });
});
