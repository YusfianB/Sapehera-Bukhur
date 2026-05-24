/* ========================================
   TESTIMONIAL.JS - Sapehèra Bukhur
   Upload Testimonials & LocalStorage
   ======================================== */

const Testimonial = {
    testimonials: [],
    
    // Initialize
    init() {
        this.load();
        this.render();
        this.setupForm();
    },
    
    // Load from localStorage
    load() {
        const saved = BukhurUtils.getFromStorage('testimonials');
        if (saved) {
            this.testimonials = saved;
        } else {
            // Default testimonials
            this.testimonials = [
                {
                    id: 1,
                    name: 'Sarah Mitchell',
                    role: 'Yoga Instructor, Jakarta',
                    text: 'The Lavender Sapehèra Bukhur has completely transformed my evening routine. The soothing aroma helps me unwind after teaching classes all day. My sleep quality has improved dramatically!',
                    rating: 5,
                    image: 'assets/images/bg.jpeg',
                    date: '2024-01-15',
                    approved: true
                },
                {
                    id: 2,
                    name: 'David Chen',
                    role: 'Business Owner, Surabaya',
                    text: 'I use the Orange Leaf variant in my office. It keeps the space fresh and helps my team stay focused throughout the day. Highly recommend for work environments!',
                    rating: 5,
                    image: 'assets/images/bg.jpeg',
                    date: '2024-01-20',
                    approved: true
                },
                {
                    id: 3,
                    name: 'Fatima Rahman',
                    role: 'Community Leader, Madura',
                    text: 'The Turmeric Sapehèra Bukhur is perfect for our spiritual gatherings. The authentic aroma creates such a peaceful atmosphere. It is truly a blessing for our community!',
                    rating: 5,
                    image: 'assets/images/bg.jpeg',
                    date: '2024-02-01',
                    approved: true
                },
                {
                    id: 4,
                    name: 'Michael Anderson',
                    role: 'Hotel Manager, Bali',
                    text: 'We use Sapehèra Bukhur in our spa and guest rooms. Clients love the natural, calming scent. It adds an authentic Indonesian touch to their experience.',
                    rating: 5,
                    image: 'assets/images/bg.jpeg',
                    date: '2024-02-05',
                    approved: true
                {
                    id: 6,
                    name: 'Robert Williams',
                    role: 'Writer, Yogyakarta',
                    text: 'As someone who works from home, Sapehèra Bukhur has become essential to my daily routine. It helps me transition between work and rest, and the quality is outstanding.',
                    rating: 5,
                    image: 'assets/images/bg.jpeg',
                    date: '2024-02-15',
                    approved: true
                }
            ];
        }
    },
    
    // Save ke localStorage
    save() {
        BukhurUtils.saveToStorage('testimonials', this.testimonials);
    },
    
    // Render testimonials
    render(containerId = 'testimonialsGrid') {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const approved = this.testimonials.filter(t => t.approved);
        
        if (approved.length === 0) {
            container.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No testimonials yet. Be the first!</p>';
            return;
        }
        
        container.innerHTML = approved.map(t => `
            <div class="testimonial-card reveal-fade">
                <div class="rating">
                    ${'★'.repeat(t.rating)}${'☆'.repeat(5-t.rating)}
                </div>
                <div class="testimonial-image">
                    <img src="${t.image || 'assets/images/bg.jpeg'}" alt="${t.name}">
                </div>
                <p class="testimonial-text">"${t.text}"</p>
                <div class="testimonial-author">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
            </div>
        `).join('');
    },
    
    // Setup upload form
    setupForm() {
        const form = document.getElementById('testimonialForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitTestimonial(form);
        });
        
        // Preview image
        const imageInput = document.getElementById('testimonialImage');
        if (imageInput) {
            imageInput.addEventListener('change', (e) => {
                this.previewImage(e.target.files[0]);
            });
        }
    },
    
    // Preview uploaded image
    previewImage(file) {
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            let preview = document.getElementById('imagePreview');
            if (!preview) {
                preview = document.createElement('div');
                preview.id = 'imagePreview';
                preview.style.cssText = 'margin-top: 1rem; text-align: center;';
                document.getElementById('testimonialImage').parentElement.appendChild(preview);
            }
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Preview" 
                     style="max-width: 200px; height: 200px; object-fit: cover; border-radius: 50%; border: 4px solid var(--primary-green-lighter);">
            `;
        };
        reader.readAsDataURL(file);
    },
    
    // Submit new testimonial
    submitTestimonial(form) {
        const formData = new FormData(form);
        
        // Validate
        const name = formData.get('name');
        const role = formData.get('role');
        const text = formData.get('testimonial');
        const rating = parseInt(formData.get('rating'));
        const permission = formData.get('permission');
        
        if (!name || !role || !text || !rating) {
            BukhurUtils.showNotification('Mohon lengkapi semua field', 'error');
            return;
        }
        
        if (!permission) {
            BukhurUtils.showNotification('Mohon centang persetujuan penggunaan testimoni', 'error');
            return;
        }
        
        // Get image
        const imageFile = formData.get('image');
        let imageDataUrl = 'assets/images/bg.jpeg';
        
        if (imageFile && imageFile.size > 0) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imageDataUrl = e.target.result;
                this.saveTestimonial(name, role, text, rating, imageDataUrl);
            };
            reader.readAsDataURL(imageFile);
        } else {
            this.saveTestimonial(name, role, text, rating, imageDataUrl);
        }
    },
    
    // Save testimonial
    saveTestimonial(name, role, text, rating, image) {
        const newTestimonial = {
            id: Date.now(),
            name: name,
            role: role,
            text: text,
            rating: rating,
            image: image,
            date: new Date().toISOString(),
            approved: false // Needs admin approval
        };
        
        this.testimonials.unshift(newTestimonial);
        this.save();
        
        // Show success message
        BukhurUtils.showNotification('Terima kasih! Testimoni Anda akan ditampilkan setelah disetujui.', 'success');
        
        // Reset form
        document.getElementById('testimonialForm')?.reset();
        const preview = document.getElementById('imagePreview');
        if (preview) preview.remove();
        
        // For demo purpose, auto-approve
        setTimeout(() => {
            newTestimonial.approved = true;
            this.save();
            this.render();
            BukhurUtils.showNotification('Testimoni Anda telah disetujui dan ditampilkan!', 'success');
        }, 2000);
    },
    
    // Admin: Approve testimonial
    approve(id) {
        const testimonial = this.testimonials.find(t => t.id === id);
        if (testimonial) {
            testimonial.approved = true;
            this.save();
            this.render();
            BukhurUtils.showNotification('Testimoni disetujui', 'success');
        }
    },
    
    // Admin: Delete testimonial
    delete(id) {
        if (confirm('Yakin ingin menghapus testimoni ini?')) {
            this.testimonials = this.testimonials.filter(t => t.id !== id);
            this.save();
            this.render();
            BukhurUtils.showNotification('Testimoni dihapus', 'success');
        }
    },
    
    // Get pending testimonials (for admin)
    getPending() {
        return this.testimonials.filter(t => !t.approved);
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    Testimonial.init();
    console.log('Testimonial Module Initialized ✓');
});

// Export
window.Testimonial = Testimonial;
