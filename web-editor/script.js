document.addEventListener('DOMContentLoaded', async () => {

    // --- SPA Routing Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active nav state
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            // Hide all views
            document.querySelectorAll('.view').forEach(v => v.classList.add('view-hidden'));
            
            // Show target view
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('view-hidden');
        });
    });

    // Check Local Server Status for Home Dashboard
    const homeServerStatus = document.getElementById('homeServerStatus');
    if (homeServerStatus) {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            homeServerStatus.textContent = "Online 🟢";
            homeServerStatus.style.color = "#10b981";
        } else {
            homeServerStatus.textContent = "Offline (Cloud Mode) ☁️";
            homeServerStatus.style.color = "#94a3b8";
        }
    }

    // --- Editor Logic ---
    const keyboardLayout = document.getElementById('keyboardLayout');
    const layerList = document.getElementById('layerList');
    const homeLayerCount = document.getElementById('homeLayerCount');
    
    keyboardLayout.style.gridTemplateColumns = `repeat(13, 60px)`; 

    let keymapData = null;

    try {
        const response = await fetch('eyelash_corne.yaml');
        if (!response.ok) throw new Error('YAML not found. Status: ' + response.status);
        const yamlText = await response.text();
        keymapData = jsyaml.load(yamlText);
    } catch (e) {
        console.error("Failed to load live keymap.", e);
        keyboardLayout.innerHTML = `<div style="grid-column: span 13; text-align: center; color: var(--text-secondary); padding: 2rem;">
            Failed to load <code>eyelash_corne.yaml</code>.
        </div>`;
        return;
    }

    const layers = keymapData.layers || {};
    const layerNames = Object.keys(layers);
    
    // Update Home Page Stats
    if (homeLayerCount) homeLayerCount.textContent = layerNames.length;

    if (layerNames.length === 0) return;

    // Build the dynamic sidebar
    layerList.innerHTML = '';
    layerNames.forEach((layerName, index) => {
        const li = document.createElement('li');
        li.textContent = layerName;
        if (index === 0) li.classList.add('active');
        
        li.addEventListener('click', () => {
            document.querySelectorAll('.layer-list li').forEach(l => l.classList.remove('active'));
            li.classList.add('active');
            renderLayer(layerName);
        });
        
        layerList.appendChild(li);
    });

    function renderLayer(layerName) {
        keyboardLayout.innerHTML = '';
        const keys = layers[layerName] || [];
        
        let colCounter = 0;
        keys.forEach(keyObj => {
            if (colCounter === 6) {
                const gap = document.createElement('div');
                keyboardLayout.appendChild(gap);
                colCounter++;
            }

            const key = document.createElement('div');
            key.className = 'key';
            
            let topLabel = "";
            let bottomLabel = "";

            if (typeof keyObj === 'string') {
                topLabel = keyObj;
            } else if (typeof keyObj === 'object' && keyObj !== null) {
                topLabel = keyObj.t || keyObj.type || keyObj.h || "";
                bottomLabel = keyObj.s || "";
            }

            topLabel = topLabel.replace(/\$\$mdi:(.*?)\$\$/g, 'Icon');
            bottomLabel = bottomLabel.replace(/\$\$mdi:(.*?)\$\$/g, 'Icon');

            if (topLabel.length > 8) topLabel = topLabel.substring(0,6) + "..";

            key.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 4px;">
                    <div style="font-weight: 600;">${topLabel}</div>
                    <div style="font-size: 0.7em; color: var(--text-secondary);">${bottomLabel}</div>
                </div>
            `;
            
            key.addEventListener('click', () => {
                key.style.borderColor = 'var(--accent)';
                key.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    key.style.borderColor = 'var(--key-border)';
                    key.style.transform = 'scale(1)';
                }, 150);
            });
            
            keyboardLayout.appendChild(key);
            colCounter++;
            
            if (colCounter >= 13) colCounter = 0; 
        });
    }

    renderLayer(layerNames[0]);

    // --- Compile Button Logic ---
    const compileBtn = document.getElementById('compileBtn');
    const logsOverlay = document.getElementById('logsOverlay');
    const closeLogsBtn = document.getElementById('closeLogsBtn');
    const buildOutput = document.getElementById('buildOutput');

    if (compileBtn) {
        compileBtn.addEventListener('click', async () => {
            logsOverlay.style.display = 'flex';
            buildOutput.textContent = "Starting local build...\nThis may take a moment (especially on the first run as it updates Zephyr SDK).\nPlease wait...\n\n";
            compileBtn.disabled = true;
            compileBtn.textContent = "Compiling...";
            
            try {
                const res = await fetch('/api/compile', { method: 'POST' });
                if (!res.ok) throw new Error("Server error: " + res.status);
                const data = await res.json();
                
                buildOutput.textContent += data.output;
                
                if (data.status === 'success') {
                    buildOutput.textContent += "\n\n✅ BUILD COMPLETE! Check the firmware/ folder.";
                } else {
                    buildOutput.textContent += "\n\n❌ BUILD FAILED.";
                }
            } catch (e) {
                buildOutput.textContent += "\n\nError connecting to local server. Make sure you are running 'python3 editor_server.py'.\n" + e.message;
            } finally {
                compileBtn.disabled = false;
                compileBtn.textContent = "Compile Firmware";
            }
        });
    }

    if (closeLogsBtn) {
        closeLogsBtn.addEventListener('click', () => {
            logsOverlay.style.display = 'none';
        });
    }
});
