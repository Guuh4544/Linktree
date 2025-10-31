// Page animations and interactions
document.addEventListener("DOMContentLoaded", () => {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1"
                entry.target.style.transform = "translateY(0)"
            }
        })
    }, observerOptions)

    // Observe all cards and items
    const animatedElements = document.querySelectorAll(
        ".project-card, .peripheral-item, .course-card, .topic-item, .apostila-preview, .apostila-topics",
    )

    animatedElements.forEach((el, index) => {
        el.style.opacity = "0"
        el.style.transform = "translateY(30px)"
        el.style.transition = `all 0.6s ease ${index * 0.1}s`
        observer.observe(el)
    })

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll(".course-button, .download-button, .project-link, .peripheral-link")

    buttons.forEach((button) => {
        button.addEventListener("click", function (e) {
            const ripple = document.createElement("span")
            const rect = this.getBoundingClientRect()
            const size = Math.max(rect.width, rect.height)
            const x = e.clientX - rect.left - size / 2
            const y = e.clientY - rect.top - size / 2

            ripple.style.width = ripple.style.height = size + "px"
            ripple.style.left = x + "px"
            ripple.style.top = y + "px"
            ripple.classList.add("ripple")

            this.appendChild(ripple)

            setTimeout(() => {
                ripple.remove()
            }, 600)
        })
    })

    // Add hover sound effect (visual feedback)
    const interactiveElements = document.querySelectorAll(
        ".project-card, .peripheral-item, .course-card, .back-button, .tag",
    )

    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", function () {
            this.style.transition = "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
        })
    })

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault()
            const target = document.querySelector(this.getAttribute("href"))
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                })
            }
        })
    })

    // Add parallax effect to page header
    const pageHeader = document.querySelector(".page-header")
    if (pageHeader) {
        window.addEventListener("scroll", () => {
            const scrolled = window.pageYOffset
            pageHeader.style.transform = `translateY(${scrolled * 0.5}px)`
        })
    }

    // Add loading animation
    document.body.style.opacity = "0"
    setTimeout(() => {
        document.body.style.transition = "opacity 0.5s ease"
        document.body.style.opacity = "1"
    }, 100)
})

// Add ripple CSS dynamically
const style = document.createElement("style")
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }

    a, button {
        position: relative;
        overflow: hidden;
    }
`
document.head.appendChild(style)
