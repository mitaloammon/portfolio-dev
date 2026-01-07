        const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const targetId = link.getAttribute('href').replace('#','');
                const el = document.getElementById(targetId);
                if (el) {
                window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                }
            });
        });

        // highlight on scroll
        const sections = document.querySelectorAll('section, header');
            function updateActive() {
            const scrollY = window.scrollY + 120;
            sections.forEach(sec => {
                if (!sec.id) return;
                const top = sec.offsetTop;
                const bottom = top + sec.offsetHeight;
                const link = document.querySelector('.nav-link[href="#'+sec.id+'"]');
                if (link) {
                if (scrollY >= top && scrollY < bottom) link.classList.add('active');
                else link.classList.remove('active');
                }
            });
        }
            updateActive();
            window.addEventListener('scroll', updateActive);

        // populate year
        document.getElementById('year').innerText = new Date().getFullYear();

        // Fade-in observer for elements
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        
        document.querySelectorAll('section, header', 'footer').forEach(el => {
            el.classList.add('fade-in');
            io.observe(el);
        });

        /* === Projects from GitHub === */
        (async function loadProjects(){
            const projects = [
                {
                    name: "Desafio REST API Open Food",
                    description: "Projeto de backend para consumo e cadastro de alimentos utilizando uma REST API pública.",
                    link: "https://github.com/mitaloammon/products-parser-20230105",
                    tags: ["PHP", "REST API", "Open Food Facts"]
                },
                {
                    name: "Sistema de Tabelamento para Campeonato de Surf",
                    description: "API em Laravel para gerenciar e tabular dados de um campeonato de surf, demonstrando lógica de negócios e estruturação de rotas.",
                    link: "https://github.com/mitaloammon/hands-on-laravel-API-circuito-de-Surf",
                    tags: ["Laravel", "API", "PHP", "MySQL"]
                },
                {
                    name: "Desafio CRUD com CodeIgniter",
                    description: "Criação de um sistema de cadastro de clientes completo (CRUD) usando CodeIgniter para backend e JavaScript para front-end.",
                    link: "https://github.com/mitaloammon/desafio-flash-crud-CodeIginiter",
                    tags: ["CodeIgniter", "PHP", "JavaScript"]
                },
                {
                    name: "Desafio de Intenção de Compra",
                    description: "Aplicação full-stack que simula a intenção de compra de um usuário, desenvolvida com Laravel no backend e Vue.js no frontend.",
                    link: "https://github.com/mitaloammon/mono-challenge-intention",
                    tags: ["Laravel", "Vue.js", "PHP", "JavaScript"]
                },
                {
                    name: "Clone do App Finclass",
                    description: "Uma recriação das funcionalidades de um aplicativo de educação financeira.",
                    link: "https://github.com/mitaloammon/finclass-clone-app",
                    tags: ["HTML", "CSS", "JavaScript"]
                }
            ];
            
            const container = document.getElementById('projectsGrid');
            if(!container) return;
            
            container.innerHTML = '';
            
            projects.forEach(project => {
                const card = document.createElement('article');
                card.className = 'glass p-6 project-card';

                const tagsHtml = project.tags.map(tag => `<span class="chip">${escapeHtml(tag)}</span>`).join('');
                
                card.innerHTML = `
                    <div class="flex items-start justify-between">
                        <h3 class="text-lg font-semibold">${escapeHtml(project.name)}</h3>
                    </div>
                    <p class="text-gray-700 mt-3 text-sm leading-relaxed">${escapeHtml(project.description)}</p>
                    <div class="mt-4 flex items-center justify-between">
                        <div class="flex flex-wrap items-center space-x-2">
                            ${tagsHtml}
                        </div>
                        <div>
                            <a href="${escapeHtml(project.link)}" target="_blank" class="inline-flex items-center px-3 py-1 rounded-md border glass text-sm hover:cta-green">
                                Abrir
                            </a>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
            
            function escapeHtml(str = '') {
                return str.replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
            }
        })();

    // === MENU MOBILE ===
    document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOpen = document.getElementById('mobileOpen');
    const mobileClose = document.getElementById('mobileClose');
    const mobileLinks = document.querySelectorAll('#mobileMenu a');

    // Abre o menu
    mobileOpen.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden'; // trava scroll
    });

    // Fecha o menu
    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = ''; // libera scroll
    });

    // Fecha e rola até a seção
    mobileLinks.forEach(link => {
        link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').replace('#', '');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';

            setTimeout(() => {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            }, 300);
        }
        });
    });
    });