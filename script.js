let hasUnreadSaved = false;

        window.addEventListener('load', () => {
            loadFavoritesState();
            checkLinkStatuses();
            setupSearchFilter();
            updateSavedBadgeState();
            updateTotalToolsCounter();
            initTypewriterEraserEffect();
            loadSavedFontPreference();
            loadSavedThemePreference();
            loadSavedAccentColor();
        });

        /* ANTI-CODE EXTRACTION & PROTECTION SCRIPT */
        document.addEventListener('contextmenu', e => e.preventDefault());
        document.addEventListener('keydown', e => {
            if (e.keyCode === 123 || 
                (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) || 
                (e.ctrlKey && e.keyCode === 85)) {
                e.preventDefault();
                showToast('Source Code Protected 🔒');
                return false;
            }
        });

        /* CORNER MENU TOGGLE */
        function toggleCornerMenu() {
            const dropdown = document.getElementById('corner-menu-dropdown');
            if(dropdown) {
                dropdown.classList.toggle('active');
            }
        }

        // Close corner menu when clicking outside
        window.addEventListener('click', function(e) {
            const container = document.querySelector('.corner-menu-container');
            const dropdown = document.getElementById('corner-menu-dropdown');
            if(container && dropdown && !container.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });

        /* MULTI-STATE THEME SWITCHER LOGIC */
        function toggleMultiTheme() {
            const body = document.body;
            const themeIcon = document.getElementById('theme-toggle');
            
            // Check current theme state
            if (!body.classList.contains('theme-day') && 
                !body.classList.contains('theme-golden') && 
                !body.classList.contains('theme-golden-black') && 
                !body.classList.contains('theme-white-black')) {
                // State 1 (Night/Black) -> State 2 (Day/Light Mode with Sun)
                body.classList.add('theme-day');
                if(themeIcon) {
                    themeIcon.className = 'fa-solid fa-sun';
                }
                localStorage.setItem('hassan_theme_state', 'day');
                showToast('Day Mode Activated ☀️');
            } else if (body.classList.contains('theme-day')) {
                // State 2 (Day) -> State 3 (Golden Theme)
                body.classList.remove('theme-day');
                body.classList.add('theme-golden');
                if(themeIcon) {
                    themeIcon.className = 'fa-solid fa-sun';
                }
                localStorage.setItem('hassan_theme_state', 'golden');
                showToast('Golden Theme Activated ✨');
            } else if (body.classList.contains('theme-golden')) {
                // State 3 (Golden) -> State 4 (Golden + Black)
                body.classList.remove('theme-golden');
                body.classList.add('theme-golden-black');
                if(themeIcon) {
                    themeIcon.className = 'fa-solid fa-sun';
                }
                localStorage.setItem('hassan_theme_state', 'golden-black');
                showToast('Golden + Black Theme Activated 🌟');
            } else if (body.classList.contains('theme-golden-black')) {
                // State 4 (Golden + Black) -> State 5 (White + Black)
                body.classList.remove('theme-golden-black');
                body.classList.add('theme-white-black');
                if(themeIcon) {
                    themeIcon.className = 'fa-solid fa-sun';
                }
                localStorage.setItem('hassan_theme_state', 'white-black');
                showToast('White + Black Theme Activated 🖤🤍');
            } else {
                // State 5 (White + Black) -> Reset back to Normal Night Mode with Moon
                body.classList.remove('theme-white-black');
                if(themeIcon) {
                    themeIcon.className = 'fa-solid fa-moon';
                }
                localStorage.setItem('hassan_theme_state', 'night');
                showToast('Normal Night Mode Activated 🌙');
            }
        }

        function loadSavedThemePreference() {
            const savedState = localStorage.getItem('hassan_theme_state');
            const body = document.body;
            const themeIcon = document.getElementById('theme-toggle');
            if(!savedState) return;

            body.classList.remove('theme-day', 'theme-golden', 'theme-golden-black', 'theme-white-black');
            if(savedState === 'day') {
                body.classList.add('theme-day');
                if(themeIcon) themeIcon.className = 'fa-solid fa-sun';
            } else if(savedState === 'golden') {
                body.classList.add('theme-golden');
                if(themeIcon) themeIcon.className = 'fa-solid fa-sun';
            } else if(savedState === 'golden-black') {
                body.classList.add('theme-golden-black');
                if(themeIcon) themeIcon.className = 'fa-solid fa-sun';
            } else if(savedState === 'white-black') {
                body.classList.add('theme-white-black');
                if(themeIcon) themeIcon.className = 'fa-solid fa-sun';
            } else {
                if(themeIcon) themeIcon.className = 'fa-solid fa-moon';
            }
        }

        /* CUSTOM ACCENT COLOR PALETTE HANDLER */
        function setCustomAccentColor(colorHex) {
            document.documentElement.style.setProperty('--accent-orange', colorHex);
            localStorage.setItem('hassan_custom_accent', colorHex);
            showToast('Accent Color Updated 🎨');
        }

        function loadSavedAccentColor() {
            const savedColor = localStorage.getItem('hassan_custom_accent');
            if(savedColor) {
                document.documentElement.style.setProperty('--accent-orange', savedColor);
            }
        }

        /* GLOBAL FONT SELECTION HANDLER */
        function changeGlobalFont(fontFamily) {
            document.documentElement.style.setProperty('--active-font-family', fontFamily);
            localStorage.setItem('hassan_selected_font', fontFamily);
            showToast('Toolkit Font Updated 🔤');
        }

        function loadSavedFontPreference() {
            const savedFont = localStorage.getItem('hassan_selected_font');
            if(savedFont) {
                document.documentElement.style.setProperty('--active-font-family', savedFont);
                const selectElem = document.getElementById('font-family-select');
                if(selectElem) selectElem.value = savedFont;
            }
        }

        function initTypewriterEraserEffect() {
            const el = document.getElementById('typewriter-title');
            if(!el) return;
            const phrases = [
                "HASSAN FF",
                "TOOLKIT",
                "FOR TOOLS",
                "VISIT MY SITE",
                "CONTACT FOR MORE WEBSITES FOR YOU",
                "WITHOUT ANY COST",
                "FREE!!!!"
            ];
            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typeSpeed = 100;

            function typeLoop() {
                const currentPhrase = phrases[phraseIndex];
                if(isDeleting) {
                    el.innerText = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                    typeSpeed = 50;
                } else {
                    el.innerText = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                    typeSpeed = 100;
                }

                if(!isDeleting && charIndex === currentPhrase.length) {
                    isDeleting = true;
                    typeSpeed = 1500;
                } else if(isDeleting && charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typeSpeed = 500;
                }
                setTimeout(typeLoop, typeSpeed);
            }
            typeLoop();
        }

        function toggleFuturisticUpdates() {
            const body = document.getElementById('futuristic-toggle-content');
            const icon = document.getElementById('futuristic-toggle-icon');
            if(!body) return;
            if(body.style.display === 'none') {
                body.style.display = 'block';
                if(icon) icon.className = 'fa-solid fa-chevron-down';
            } else {
                body.style.display = 'none';
                if(icon) icon.className = 'fa-solid fa-chevron-up';
            }
        }

        /* DYNAMIC REAL-TIME TOOLS COUNTER FIX */
        function updateTotalToolsCounter() {
            const allCards = document.querySelectorAll('.tools-grid .tool-card');
            const totalToolsElem = document.getElementById('total-tools-count');
            if(totalToolsElem) {
                totalToolsElem.innerText = allCards.length;
            }
        }

        function closeIntroScreen() {
            const intro = document.getElementById('intro-screen');
            if(intro) { intro.style.display = 'none'; }
        }

        function toggle3DotsModal() {
            const modal = document.getElementById('dots-modal');
            if(!modal) return;
            modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
        }

        function toggleFaq(questionElem) {
            const answer = questionElem.nextElementSibling;
            const icon = questionElem.querySelector('i');
            if(answer.style.display === 'block') {
                answer.style.display = 'none';
                icon.className = 'fa-solid fa-chevron-down';
            } else {
                answer.style.display = 'block';
                icon.className = 'fa-solid fa-chevron-up';
            }
        }

        function showToast(message) {
            const toast = document.getElementById('custom-toast');
            if(!toast) return;
            toast.querySelector('#toast-message').innerText = message;
            toast.classList.add('show');
            setTimeout(() => { toast.classList.remove('show'); }, 3000);
        }

        function setupSearchFilter() {
            const searchInput = document.getElementById('tool-search-input');
            if(!searchInput) return;
            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase().trim();
                document.querySelectorAll('.tool-card').forEach(card => {
                    const titleText = card.querySelector('.tool-title')?.textContent.toLowerCase() || '';
                    const descText = card.querySelector('.tool-desc')?.textContent.toLowerCase() || '';
                    card.style.display = (titleText.includes(query) || descText.includes(query)) ? 'flex' : 'none';
                });
            });
        }

        async function checkLinkStatuses() {
            document.querySelectorAll('.link-status').forEach(async (el) => {
                const url = el.getAttribute('data-url');
                try {
                    await fetch(url, { method: 'HEAD', mode: 'no-cors' });
                    el.innerHTML = `<span style="color:#27c93f;">● Online</span>`;
                } catch (err) {
                    el.innerHTML = `<span style="color:#ffbd2e;">⚠️ Ready</span>`;
                }
            });
        }

        function updateSavedBadgeState() {
            const badge = document.getElementById('saved-badge');
            if(!badge) return;
            let favorites = JSON.parse(localStorage.getItem('hassan_favorites')) || [];
            if(favorites.length > 0 && hasUnreadSaved) { badge.classList.add('unread'); } 
            else { badge.classList.remove('unread'); }
        }

        function toggleFavorites() {
            const dropdown = document.getElementById('fav-dropdown');
            if(dropdown) dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            hasUnreadSaved = false;
            updateSavedBadgeState();
            renderFavoritesList();
        }

        function toggleFavorite(starElem, title, target, isExternal = false) {
            let favorites = JSON.parse(localStorage.getItem('hassan_favorites')) || [];
            const index = favorites.findIndex(item => item.title === title);
            if(index > -1) {
                favorites.splice(index, 1);
                starElem.classList.remove('fa-solid', 'favorited');
                starElem.classList.add('fa-regular');
                showToast(`Removed from Saved`);
            } else {
                favorites.push({ title, target, isExternal });
                starElem.classList.remove('fa-regular');
                starElem.classList.add('fa-solid', 'favorited');
                hasUnreadSaved = true;
                showToast(`Saved to Favorites!`);
            }
            localStorage.setItem('hassan_favorites', JSON.stringify(favorites));
            updateSavedBadgeState();
        }

        function loadFavoritesState() {
            let favorites = JSON.parse(localStorage.getItem('hassan_favorites')) || [];
            document.querySelectorAll('.star-icon').forEach(star => {
                const onclickAttr = star.getAttribute('onclick');
                favorites.forEach(fav => {
                    if(onclickAttr && onclickAttr.includes(fav.title)) {
                        star.classList.remove('fa-regular');
                        star.classList.add('fa-solid', 'favorited');
                    }
                });
            });
        }

        function renderFavoritesList() {
            let favorites = JSON.parse(localStorage.getItem('hassan_favorites')) || [];
            const listContainer = document.getElementById('fav-list');
            if(!listContainer) return;
            if(favorites.length === 0) {
                listContainer.innerHTML = `<p style="font-size:12px; color:var(--subtext-color); text-align:center; padding:10px;">No favorite tools saved yet.</p>`;
                return;
            }
            let html = '';
            favorites.forEach(fav => {
                let action = fav.isExternal ? `window.open('${fav.target}', '_blank')` : `openModal('${fav.target}'); toggleFavorites();`;
                html += `<div class="notif-item" style="cursor:pointer; display:flex; justify-content:space-between; align-items:center;" onclick="${action}"><span><i class="fa-solid fa-star" style="color:#ffd700; margin-right:5px;"></i> ${fav.title}</span><i class="fa-solid fa-chevron-right" style="font-size:10px; color:var(--subtext-color);"></i></div>`;
            });
            listContainer.innerHTML = html;
        }

        function openModal(modalId) { const m = document.getElementById(modalId); if(m) m.style.display = 'block'; }
        function closeModal(modalId) { const m = document.getElementById(modalId); if(m) m.style.display = 'none'; }

        /* ADVANCED TIKTOK FETCH WITH THUMBNAIL, NO-WM, WM & MP3 AUDIO */
        async function fetchTikTokData() {
            const url = document.getElementById('tt-url').value.trim();
            const loader = document.getElementById('tt-loader');
            const resBox = document.getElementById('tt-results');
            if(!url) { alert('Please enter a valid TikTok Video URL!'); return; }
            
            loader.style.display = 'block'; 
            resBox.style.display = 'none';
            resBox.innerHTML = '';

            try {
                const response = await fetch(`https://tikwm.com/api/?url=${encodeURIComponent(url)}`);
                const res = await response.json();
                loader.style.display = 'none';
                
                if(res.code !== 0 || !res.data) { 
                    alert('Failed to fetch TikTok video. Check the link!'); 
                    return; 
                }

                const data = res.data;
                const coverImg = data.cover || data.origin_cover;
                const videoTitle = data.title || 'TikTok Video';
                const noWatermarkUrl = data.play;
                const watermarkUrl = data.wmplay || data.play;
                const musicUrl = data.music || data.music_info?.play;

                resBox.style.display = 'block';
                resBox.innerHTML = `
                    <div class="tt-preview-card">
                        <img src="${coverImg}" class="tt-thumb-img" alt="TikTok Cover">
                        <div class="tt-video-title"><strong>${videoTitle}</strong></div>
                        <div class="tt-download-actions">
                            <a href="${noWatermarkUrl}" target="_blank" download class="btn-dl-opt btn-dl-nwm">
                                <i class="fa-solid fa-circle-down"></i> Download Without Watermark
                            </a>
                            <a href="${watermarkUrl}" target="_blank" download class="btn-dl-opt btn-dl-wm">
                                <i class="fa-solid fa-video"></i> Download With Watermark
                            </a>
                            ${musicUrl ? `
                            <a href="${musicUrl}" target="_blank" download class="btn-dl-opt btn-dl-mp3">
                                <i class="fa-solid fa-music"></i> Download Audio MP3
                            </a>
                            ` : ''}
                        </div>
                    </div>
                `;
            } catch(e) { 
                loader.style.display = 'none'; 
                alert('Network or server error while fetching TikTok video.'); 
            }
        }

        /* HASSANMODS / FETCHER TAB SWITCHING */
        function switchHassanTab(tab) {
            document.querySelectorAll('.hassanmods-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.hm-tab-section').forEach(s => s.classList.remove('active'));

            if(tab === 'gh') {
                document.getElementById('hm-btn-gh').classList.add('active');
                document.getElementById('hm-tab-gh').classList.add('active');
            } else {
                document.getElementById('hm-btn-yt').classList.add('active');
                document.getElementById('hm-tab-yt').classList.add('active');
            }
        }

        /* GITHUB FETCH FUNCTION */
        async function fetchHassanGitHub() {
            const username = document.getElementById('hm-gh-username').value.trim();
            const loader = document.getElementById('hm-gh-loader');
            const resBox = document.getElementById('hm-gh-results');

            if(!username) { alert('GitHub Username enter karein!'); return; }

            loader.style.display = 'block';
            resBox.innerHTML = '';

            try {
                const userRes = await fetch(`https://api.github.com/users/${username}`);
                const userData = await userRes.json();

                if(userData.message === "Not Found") {
                    loader.style.display = 'none';
                    resBox.innerHTML = `<p style="color:#ff4757; text-align:center; font-size:12px;">User Nahi Mila!</p>`;
                    return;
                }

                const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
                const reposData = await repoRes.json();

                loader.style.display = 'none';

                let repoListHtml = '';
                if(Array.isArray(reposData)) {
                    reposData.forEach(repo => {
                        repoListHtml += `
                            <a href="${repo.html_url}" target="_blank" class="gh-repo-item-link">
                                <span><i class="fa-regular fa-bookmark"></i> ${repo.name}</span>
                                <span style="font-size:10px; color:#888;"><i class="fa-regular fa-star"></i> ${repo.stargazers_count} | <i class="fa-solid fa-code-fork"></i> ${repo.forks_count}</span>
                            </a>
                        `;
                    });
                }

                resBox.innerHTML = `
                    <div class="gh-profile-card">
                        <img src="${userData.avatar_url}" class="gh-avatar-img">
                        <h3 style="font-size:16px; color:#fff; font-weight:bold;">${userData.name || userData.login}</h3>
                        <p style="font-size:11px; color:#888;">@${userData.login}</p>
                        <p style="font-size:11px; color:#ccc; margin-top:6px;">${userData.bio || 'No bio available.'}</p>
                        <p style="font-size:10px; color:#666; margin-top:4px;"><i class="fa-solid fa-location-dot"></i> ${userData.location || 'N/A'} | <i class="fa-solid fa-calendar"></i> Joined: ${new Date(userData.created_at).toLocaleDateString()}</p>
                        
                        <div class="gh-grid-stats">
                            <div class="gh-stat-box">
                                <h4>${userData.followers}</h4>
                                <p>FOLLOWERS</p>
                            </div>
                            <div class="gh-stat-box">
                                <h4>${userData.public_repos}</h4>
                                <p>REPOS</p>
                            </div>
                        </div>
                    </div>

                    <h4 style="font-size:12px; color:#aaa; margin:12px 0 8px 0;"><i class="fa-solid fa-book-bookmark"></i> Top Repositories</h4>
                    ${repoListHtml}
                `;
            } catch(e) {
                loader.style.display = 'none';
                alert('GitHub data fetch karne me error aya!');
            }
        }

        /* YOUTUBE FETCH & INLINE PLAYER */
        async function fetchHassanYT() {
            const url = document.getElementById('hm-yt-url').value.trim();
            const loader = document.getElementById('hm-yt-loader');
            const resBox = document.getElementById('hm-yt-results');
            const inlineBox = document.getElementById('hm-inline-video-box');

            if(!url) { alert('YouTube Video Link enter karein!'); return; }

            let videoId = '';
            if(url.includes('v=')) { videoId = url.split('v=')[1].split('&')[0]; }
            else if(url.includes('youtu.be/')) { videoId = url.split('youtu.be/')[1].split('?')[0]; }

            if(!videoId) { alert('Invalid YouTube Link!'); return; }

            loader.style.display = 'block';
            resBox.innerHTML = '';
            inlineBox.style.display = 'none';
            inlineBox.innerHTML = '';

            try {
                const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
                const data = await res.json();
                loader.style.display = 'none';

                resBox.innerHTML = `
                    <div class="yt-video-card">
                        <div class="yt-thumb-box">
                            <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg">
                        </div>
                        <h4 style="font-size:13px; color:#fff; font-weight:bold; margin-bottom:4px;">${data.title}</h4>
                        <p style="font-size:11px; color:#888; margin-bottom:12px;">Author: ${data.author_name}</p>

                        <button class="btn-terminal" style="background: linear-gradient(90deg, #27c93f, #11998e);" onclick="playHassanInlineVideo('${videoId}')">
                            <i class="fa-solid fa-play"></i> Inline Play
                        </button>
                    </div>
                `;
            } catch(e) {
                loader.style.display = 'none';
                alert('YouTube data fetch karne me error aya!');
            }
        }

        /* Trigger Embedded Inline Video Screen */
        function playHassanInlineVideo(vId) {
            const inlineBox = document.getElementById('hm-inline-video-box');
            inlineBox.style.display = 'block';
            inlineBox.innerHTML = `
                <div class="inline-player-wrapper">
                    <iframe src="https://www.youtube.com/embed/${vId}?autoplay=1" allowfullscreen allow="autoplay"></iframe>
                </div>
            `;
            inlineBox.scrollIntoView({ behavior: 'smooth' });
        }
