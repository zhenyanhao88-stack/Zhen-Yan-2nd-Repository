document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const previewSection = document.getElementById('preview-section');
    const previewImg = document.getElementById('preview-img');
    const qualityRange = document.getElementById('quality-range');
    const qualityValue = document.getElementById('quality-value');
    const convertBtn = document.getElementById('convert-btn');
    const resetBtn = document.getElementById('reset-btn');

    let currentFile = null;

    // Trigger file input
    dropZone.addEventListener('click', () => fileInput.click());

    // Drag and drop handlers
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('drag-over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type === 'image/png') {
            handleFile(files[0]);
        } else {
            alert('请上传 PNG 格式的图片！');
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Quality range update
    qualityRange.addEventListener('input', () => {
        qualityValue.textContent = qualityRange.value;
    });

    function handleFile(file) {
        currentFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            dropZone.classList.add('hidden');
            previewSection.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }

    resetBtn.addEventListener('click', () => {
        currentFile = null;
        fileInput.value = '';
        previewSection.classList.add('hidden');
        dropZone.classList.remove('hidden');
    });

    convertBtn.addEventListener('click', () => {
        if (!currentFile) return;

        const img = new Image();
        img.src = previewImg.src;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;

            const ctx = canvas.getContext('2d');
            
            // Fill with white background (PNG might have transparency)
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.drawImage(img, 0, 0);

            const quality = parseInt(qualityRange.value) / 100;
            const dataUrl = canvas.toDataURL('image/jpeg', quality);

            // Create download link
            const link = document.createElement('a');
            const originalName = currentFile.name.substring(0, currentFile.name.lastIndexOf('.')) || 'image';
            link.download = `${originalName}.jpg`;
            link.href = dataUrl;
            link.click();

            // Visual feedback
            const originalText = convertBtn.innerHTML;
            convertBtn.innerHTML = '✨ 转换成功！';
            convertBtn.style.background = 'var(--success)';
            setTimeout(() => {
                convertBtn.innerHTML = originalText;
                convertBtn.style.background = 'var(--primary)';
            }, 2000);
        };
    });
});
