/**
 * Dashboard interactivity for the Home Interior Design Consultation Portal
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. File Upload Interaction
    const fileUploadZone = document.querySelector('.file-upload');
    const fileInput = document.querySelector('.file-upload input[type="file"]');
    const fileLabel = document.querySelector('.file-upload span');

    if (fileUploadZone && fileInput && fileLabel) {
        // Trigger file input on clicking the upload zone
        fileUploadZone.addEventListener('click', (e) => {
            if (e.target !== fileInput) {
                fileInput.click();
            }
        });

        // Handle file selection
        fileInput.addEventListener('change', (e) => {
            if (fileInput.files && fileInput.files.length > 0) {
                const fileCount = fileInput.files.length;
                fileLabel.textContent = fileCount === 1 
                    ? fileInput.files[0].name 
                    : `${fileCount} photos selected`;
                
                fileUploadZone.style.borderColor = 'var(--color-accent)';
                fileUploadZone.style.background = 'rgba(176, 137, 104, 0.05)';
                
                // Show a brief success message
                setTimeout(() => {
                    alert('Photos uploaded successfully! Our design team has been notified.');
                }, 500);
            }
        });
    }

    // 2. View Proposal Button
    const viewProposalBtn = document.querySelector('a.btn-secondary[href="#"]');
    if (viewProposalBtn) {
        viewProposalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Opening Living Room Concept Proposal (PDF / Viewer)...');
            // In a real app, this would open a modal or navigate to a proposal page
        });
    }

    // 3. Approve Stage Button
    const approveStageBtn = document.querySelector('a.btn-primary[href="#"]');
    if (approveStageBtn) {
        approveStageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Confirm approval
            if (confirm('Are you sure you want to approve the "Awaiting Material Approval" stage?')) {
                // Update UI visually
                const activeStage = document.querySelector('.ri-time-line').parentElement;
                activeStage.innerHTML = '<i class="ri-checkbox-circle-fill" style="color:#2ecc71"></i> Material Approved';
                activeStage.style.color = 'var(--text-secondary)';
                
                const nextStage = activeStage.nextElementSibling;
                if (nextStage) {
                    nextStage.innerHTML = '<i class="ri-time-line" style="color:var(--color-accent)"></i> Final Delivery';
                    nextStage.style.color = 'var(--text-primary)';
                    nextStage.style.fontWeight = '600';
                }

                alert('Stage approved successfully! The project timeline has been updated.');
                approveStageBtn.style.display = 'none';
            }
        });
    }
});
