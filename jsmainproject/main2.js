const dropArea = document.getElementById('dropArea');
    const fileInput = document.getElementById('fileInput');
    const fileDetails = document.getElementById('fileDetails');
    const preview = document.getElementById('preview');
    const uploadBtn = document.getElementById('uploadBtn');
    let selectedFile;

    // Highlight area when file is dragged over
    ['dragenter', 'dragover'].forEach(eventName => {
      dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.add('highlight');
      });
    });

    // Remove highlight when drag leaves or drops
    ['dragleave', 'drop'].forEach(eventName => {
      dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.remove('highlight');
      });
    });

    // Handle file drop
    dropArea.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) handleFile(files[0]);
    });

    // Click to select file
    dropArea.addEventListener('click', () => fileInput.click());

    // Handle file selection
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) handleFile(fileInput.files[0]);
    });

    // Handle selected file
    function handleFile(file) {
      selectedFile = file;
      fileDetails.innerHTML = `
        <strong>File Name:</strong> ${file.name}<br>
        <strong>File Size:</strong> ${(file.size / 1024).toFixed(2)} KB
      `;
      uploadBtn.style.display = 'inline-block';

      // Show preview if it's an image
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          preview.src = e.target.result;
          preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
      } else {
        preview.style.display = 'none';
      }
    }

    // Simulate upload
    uploadBtn.addEventListener('click', () => {
      if (!selectedFile) return;
      uploadBtn.textContent = 'Uploading...';
      uploadBtn.classList.add('uploading');

      setTimeout(() => {
        uploadBtn.textContent = 'Upload Complete!';
        uploadBtn.classList.remove('uploading');
        uploadBtn.style.backgroundColor = '#28a745';
      }, 2000);
    });