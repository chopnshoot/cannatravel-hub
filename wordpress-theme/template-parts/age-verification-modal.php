<!-- Age Verification Modal -->
<div class="modal fade" id="ageVerificationModal" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content bg-dark text-white border-success">
            <div class="modal-header border-success">
                <h5 class="modal-title">🌿 Age Verification Required</h5>
            </div>
            <div class="modal-body text-center py-4">
                <div class="mb-4">
                    <i class="fas fa-leaf text-success" style="font-size: 3rem;"></i>
                </div>
                <h6 class="mb-3">Cannabis Directory</h6>
                <p class="mb-4">
                    This website contains information about cannabis and cannabis-related products. 
                    You must be 21 years of age or older to enter this site.
                </p>
                <p class="small text-muted mb-4">
                    By entering this site, you certify that you are of legal age and that 
                    cannabis is legal in your jurisdiction.
                </p>
                <div class="d-grid gap-2">
                    <button type="button" class="btn btn-success btn-lg age-verify-yes">
                        ✓ I am 21 or older
                    </button>
                    <button type="button" class="btn btn-outline-light age-verify-no">
                        ✗ I am under 21
                    </button>
                </div>
            </div>
            <div class="modal-footer border-success justify-content-center">
                <p class="small text-muted mb-0">
                    Please consume cannabis responsibly and in accordance with local laws.
                </p>
            </div>
        </div>
    </div>
</div>

<style>
.age-verification-required {
    overflow: hidden;
}

.age-verification-required::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(10px);
    z-index: 1040;
}

#ageVerificationModal .modal-content {
    box-shadow: 0 20px 40px rgba(34, 197, 94, 0.3);
    border: 2px solid hsl(var(--cannabis-primary));
}

#ageVerificationModal .btn-success:hover {
    background-color: hsl(var(--cannabis-primary-dark));
    border-color: hsl(var(--cannabis-primary-dark));
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
}

#ageVerificationModal .modal-header {
    background: linear-gradient(135deg, hsl(var(--cannabis-primary)), hsl(var(--cannabis-primary-dark)));
}

@media (max-width: 576px) {
    #ageVerificationModal .modal-dialog {
        margin: 1rem;
    }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
    // Show modal if age not verified
    if (!document.cookie.includes('age_verified=1')) {
        document.body.classList.add('age-verification-required');
        
        // Show modal after slight delay for better UX
        setTimeout(function() {
            if (typeof bootstrap !== 'undefined') {
                new bootstrap.Modal(document.getElementById('ageVerificationModal')).show();
            }
        }, 500);
    }
});
</script>