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
    
    // Editor State
    const advancedEditor = document.getElementById('advancedEditor');
    const keyEditorInput = document.getElementById('keyEditorInput');
    const noKeySelected = document.getElementById('noKeySelected');
    
    let currentSelectedLayer = null;
    let currentSelectedKeyIndex = null;
    let currentSelectedKeyElement = null;
    
    // Eyelash Corne Physical Coordinates (Extracted from SVG)
    const physicalCoords = [{"x": 28.0, "y": 49.0, "r": 0.0}, {"x": 84.0, "y": 49.0, "r": 0.0}, {"x": 140.0, "y": 35.0, "r": 0.0}, {"x": 196.0, "y": 28.0, "r": 0.0}, {"x": 252.0, "y": 35.0, "r": 0.0}, {"x": 308.0, "y": 41.0, "r": 0.0}, {"x": 546.0, "y": 41.0, "r": 0.0}, {"x": 672.0, "y": 41.0, "r": 0.0}, {"x": 728.0, "y": 35.0, "r": 0.0}, {"x": 784.0, "y": 28.0, "r": 0.0}, {"x": 840.0, "y": 35.0, "r": 0.0}, {"x": 896.0, "y": 49.0, "r": 0.0}, {"x": 952.0, "y": 49.0, "r": 0.0}, {"x": 28.0, "y": 105.0, "r": 0.0}, {"x": 84.0, "y": 105.0, "r": 0.0}, {"x": 140.0, "y": 91.0, "r": 0.0}, {"x": 196.0, "y": 84.0, "r": 0.0}, {"x": 252.0, "y": 91.0, "r": 0.0}, {"x": 308.0, "y": 97.0, "r": 0.0}, {"x": 490.0, "y": 97.0, "r": 0.0}, {"x": 546.0, "y": 97.0, "r": 0.0}, {"x": 602.0, "y": 97.0, "r": 0.0}, {"x": 672.0, "y": 97.0, "r": 0.0}, {"x": 728.0, "y": 91.0, "r": 0.0}, {"x": 784.0, "y": 84.0, "r": 0.0}, {"x": 840.0, "y": 91.0, "r": 0.0}, {"x": 896.0, "y": 105.0, "r": 0.0}, {"x": 952.0, "y": 105.0, "r": 0.0}, {"x": 28.0, "y": 161.0, "r": 0.0}, {"x": 84.0, "y": 161.0, "r": 0.0}, {"x": 140.0, "y": 147.0, "r": 0.0}, {"x": 196.0, "y": 140.0, "r": 0.0}, {"x": 252.0, "y": 147.0, "r": 0.0}, {"x": 308.0, "y": 153.0, "r": 0.0}, {"x": 378.0, "y": 153.0, "r": 0.0}, {"x": 546.0, "y": 153.0, "r": 0.0}, {"x": 672.0, "y": 153.0, "r": 0.0}, {"x": 728.0, "y": 147.0, "r": 0.0}, {"x": 784.0, "y": 140.0, "r": 0.0}, {"x": 840.0, "y": 147.0, "r": 0.0}, {"x": 896.0, "y": 161.0, "r": 0.0}, {"x": 952.0, "y": 161.0, "r": 0.0}, {"x": 224.0, "y": 203.0, "r": 0.0}, {"x": 285.0, "y": 209.0, "r": 12.0}, {"x": 348.0, "y": 226.0, "r": 24.0}, {"x": 632.0, "y": 224.0, "r": -24.0}, {"x": 695.0, "y": 209.0, "r": -12.0}, {"x": 756.0, "y": 203.0, "r": 0.0}];

    let keymapData = null;
    let usingPersisted = false;
    let persistedSensors = null;
    
    // 1. Try loading persisted layout from previous compile
    try {
        const res = await fetch('/api/layout');
        if (res.ok) {
            const data = await res.json();
            if (data.layers) {
                keymapData = { layers: data.layers };
                if (data.sensors) persistedSensors = data.sensors;
                usingPersisted = true;
                console.log("Loaded persisted layout!");
            }
        }
    } catch(e) {}
    
    // 2. Fallback to YAML
    if (!usingPersisted) {
        try {
            const response = await fetch('eyelash_corne.yaml');
            if (!response.ok) throw new Error('YAML not found. Status: ' + response.status);
            const yamlText = await response.text();
            keymapData = jsyaml.load(yamlText);
            console.log("Loaded fallback YAML layout!");
        } catch (e) {
            console.error("Failed to load keymap.", e);
            keyboardLayout.innerHTML = `<div style="grid-column: span 13; text-align: center; color: var(--text-secondary); padding: 2rem;">
                Failed to load <code>eyelash_corne.yaml</code> or persisted layout.
            </div>`;
            return;
        }
    }

    const layers = keymapData.layers || {};
    
    function zmkToId(zmkString) {
        if (!zmkString) return "";
        const mdiToZmk = {
            'arrow-up-bold': '&kp UP', 'arrow-down-bold': '&kp DOWN', 'arrow-left-bold': '&kp LEFT', 'arrow-right-bold': '&kp RIGHT',
            'keyboard-return': '&kp ENTER', 'backspace': '&kp BSPC', 'keyboard-tab': '&kp TAB', 'keyboard-esc': '&kp ESC',
            'keyboard-space': '&kp SPACE', 'apple-keyboard-control': '&kp LCTRL', 'apple-keyboard-option': '&kp LALT',
            'menu-up': '&kp UP', 'menu-down': '&kp DOWN', 'menu-left': '&kp LEFT', 'menu-right': '&kp RIGHT',
            'backspace-reverse-outline': '&kp DEL'
        };
        zmkString = zmkString.replace(/\$\$mdi:([a-zA-Z0-9-]+)\$\$/g, (match, iconName) => mdiToZmk[iconName] || match);
        
        if (window.zmkKeycodes) {
            const exact = window.zmkKeycodes.find(k => k.code === zmkString);
            if (exact) return exact.id;
        }
        return zmkString;
    }

    function idToZmk(idString) {
        if (!idString) return "";
        if (window.zmkKeycodes) {
            const exact = window.zmkKeycodes.find(k => k.id === idString);
            if (exact) return exact.code;
        }
        return idString;
    }

    function getKeyDesc(idString) {
        if (!idString) return "";
        if (window.zmkKeycodes) {
            const exact = window.zmkKeycodes.find(k => k.id === idString);
            if (exact) return exact.desc || exact.label;
        }
        return "";
    }

    // Convert raw keymap data to IDs
    Object.keys(layers).forEach(layerName => {
        layers[layerName] = layers[layerName].map(keyObj => {
            let originalValue = "";
            if (typeof keyObj === 'string') {
                originalValue = keyObj;
            } else if (typeof keyObj === 'object' && keyObj !== null) {
                originalValue = keyObj.t || keyObj.type || keyObj.h || JSON.stringify(keyObj);
            }
            return zmkToId(originalValue);
        });
    });

    let layerNames = Object.keys(layers);
    
    // Empty Layer Fix: If no layers exist, create a default one
    if (layerNames.length === 0) {
        layers["QWERTY"] = new Array(48).fill("trans");
        layerNames = ["QWERTY"];
    }
    
    // Initialize sensors state
    const sensors = {};
    if (usingPersisted && persistedSensors) {
        Object.keys(persistedSensors).forEach(layerName => {
            sensors[layerName] = {
                up: zmkToId(persistedSensors[layerName].up),
                down: zmkToId(persistedSensors[layerName].down)
            };
        });
    } else {
        layerNames.forEach(layerName => {
            if (layerName === 'adjust_layer') {
                sensors[layerName] = { up: 'rgb_encoder', down: 'rgb_encoder' };
            } else if (layerName === 'default_layer') {
                sensors[layerName] = { up: 'c_vol_up', down: 'c_vol_dn' };
            } else {
                sensors[layerName] = { up: 'pg_up', down: 'pg_dn' };
            }
        });
    }

    // Update Home Page Stats
    if (homeLayerCount) homeLayerCount.textContent = layerNames.length;

    if (layerNames.length === 0) return;

    // Build the dynamic sidebar
    function renderLayerTabs() {
        layerList.innerHTML = '';
        layerNames.forEach((layerName, index) => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';
            
            const nameSpan = document.createElement('span');
            nameSpan.textContent = layerName;
            li.appendChild(nameSpan);
            
            if (currentSelectedLayer === layerName || (index === 0 && !currentSelectedLayer)) {
                li.classList.add('active');
                if (!currentSelectedLayer) currentSelectedLayer = layerName;
            }
            
            const delBtn = document.createElement('span');
            delBtn.textContent = '×';
            delBtn.style.color = 'var(--text-secondary)';
            delBtn.style.cursor = 'pointer';
            delBtn.style.padding = '0 5px';
            delBtn.title = 'Delete Layer';
            
            delBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (layerNames.length === 1) {
                    alert('Cannot delete the last layer!');
                    return;
                }
                if (confirm(`Are you sure you want to delete the '${layerName}' layer?`)) {
                    delete layers[layerName];
                    delete sensors[layerName];
                    layerNames = Object.keys(layers);
                    if (currentSelectedLayer === layerName) {
                        currentSelectedLayer = layerNames[0];
                    }
                    renderLayerTabs();
                    renderLayer(currentSelectedLayer);
                }
            });
            li.appendChild(delBtn);
            
            li.addEventListener('click', () => {
                document.querySelectorAll('.layer-list li').forEach(l => l.classList.remove('active'));
                li.classList.add('active');
                currentSelectedLayer = layerName;
                
                // Clear selection
                if (advancedEditor) advancedEditor.style.display = 'none';
                if (noKeySelected) noKeySelected.style.display = 'block';
                if (currentSelectedKeyElement) currentSelectedKeyElement.style.borderColor = 'var(--key-border)';
                currentSelectedKeyIndex = null;
                currentSelectedKeyElement = null;
                
                renderLayer(layerName);
            });
            
            layerList.appendChild(li);
        });
        if (homeLayerCount) homeLayerCount.textContent = layerNames.length;
    }
    
    renderLayerTabs();
    
    const addLayerBtn = document.getElementById('addLayerBtn');
    if (addLayerBtn) {
        addLayerBtn.addEventListener('click', () => {
            const newName = prompt('Enter new layer name:');
            if (newName && !layers[newName]) {
                layers[newName] = new Array(48).fill('trans');
                sensors[newName] = { up: 'pg_up', down: 'pg_dn' };
                layerNames.push(newName);
                currentSelectedLayer = newName;
                renderLayerTabs();
                renderLayer(newName);
            }
        });
    }

    function getShortLabel(idString) {
        if (!idString) return "";
        if (window.zmkKeycodes) {
            const exact = window.zmkKeycodes.find(k => k.id === idString);
            if (exact && exact.label) return exact.label;
        }
        const rawZmk = idToZmk(idString);
        if (rawZmk.startsWith("&")) return rawZmk.substring(1);
        return rawZmk;
    }

    function applyKeyStyle(keyElement, idString) {
        const rawZmk = idToZmk(idString);
        let bgColor = "rgba(0,0,0,0.4)"; // default
        if (rawZmk.startsWith("&kp ")) bgColor = "rgba(59, 130, 246, 0.3)";
        else if (rawZmk.startsWith("&mo ")) bgColor = "rgba(168, 85, 247, 0.3)";
        else if (rawZmk.startsWith("&tog ")) bgColor = "rgba(234, 179, 8, 0.3)";
        else if (rawZmk.startsWith("&lt ")) bgColor = "rgba(236, 72, 153, 0.3)";
        else if (rawZmk.startsWith("&mt ")) bgColor = "rgba(16, 185, 129, 0.3)";
        else if (rawZmk.startsWith("&rgb_ug ")) bgColor = "rgba(249, 115, 22, 0.3)";
        else if (rawZmk.startsWith("&bt ") || rawZmk.startsWith("&out ")) bgColor = "rgba(14, 165, 233, 0.3)";
        else if (rawZmk.startsWith("&none")) bgColor = "rgba(0, 0, 0, 0.6)";
        else if (rawZmk.startsWith("&trans")) bgColor = "transparent";
        keyElement.style.backgroundColor = bgColor;
    }

    function renderLayer(layerName) {
        if (!keyboardLayout || !layers[layerName]) return;
        keyboardLayout.innerHTML = '';
        currentSelectedLayer = layerName;
        currentSelectedKeyElement = null;

        layers[layerName].forEach((idString, index) => {
            if (index >= physicalCoords.length) return;

            const coord = physicalCoords[index];
            const key = document.createElement('div');
            key.className = 'key';
            
            const absX = coord.x + 40;
            const absY = coord.y + 56;
            
            key.style.left = `${absX}px`;
            key.style.top = `${absY}px`;
            key.style.transform = `translate(-50%, -50%) rotate(${coord.r}deg)`;
            
            let topLabel = getShortLabel(idString);

            key.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none;">
                    <div class="key-label" style="font-weight: 600;">${topLabel}</div>
                </div>
            `;
            
            applyKeyStyle(key, idString);
            
            key.addEventListener('click', () => {
                if (currentSelectedKeyElement) {
                    currentSelectedKeyElement.style.borderColor = 'var(--key-border)';
                }
                
                key.style.borderColor = 'var(--accent)';
                currentSelectedKeyElement = key;
                currentSelectedKeyIndex = index;
                
                if (advancedEditor) {
                    advancedEditor.style.display = 'flex';
                }
                
                if (noKeySelected) noKeySelected.style.display = 'none';
                
                keyEditorInput.value = topLabel;
                keyEditorInput.dataset.id = idString;
                
                const keyEditorDesc = document.getElementById('keyEditorDesc');
                if (keyEditorDesc) {
                    const rawZmk = idToZmk(idString);
                    keyEditorDesc.textContent = window.getZmkDescription ? window.getZmkDescription(rawZmk) : "";
                }
            });
            
            // Re-apply highlight if this key was previously selected before a re-render
            if (currentSelectedKeyIndex === index) {
                key.style.borderColor = 'var(--accent)';
                currentSelectedKeyElement = key;
            }
            
            keyboardLayout.appendChild(key);
        });
        
        // Add visual scroll wheel
        if (sensors[layerName]) {
            const encoderGroup = document.createElement('div');
            encoderGroup.style.position = 'absolute';
            encoderGroup.style.left = '420px';
            encoderGroup.style.top = '100px';
            encoderGroup.style.display = 'flex';
            encoderGroup.style.flexDirection = 'column';
            encoderGroup.style.gap = '15px';
            
            ['up', 'down'].forEach(dir => {
                const btn = document.createElement('div');
                btn.className = 'key';
                btn.style.position = 'relative';
                btn.style.left = '0';
                btn.style.top = '0';
                btn.style.transform = 'none';
                btn.style.width = '45px';
                btn.style.height = '45px';
                btn.style.borderRadius = '50%';
                
                const idString = sensors[layerName][dir];
                const topLabel = getShortLabel(idString);
                
                btn.title = getKeyDesc(idString);
                
                btn.innerHTML = `
                    <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none;">
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${dir === 'up' ? '▲' : '▼'}</div>
                        <div class="key-label" style="font-weight: 600; font-size: 0.75rem;">${topLabel}</div>
                    </div>
                `;
                
                applyKeyStyle(btn, idString);
                
                btn.addEventListener('click', () => {
                    if (currentSelectedKeyElement) {
                        currentSelectedKeyElement.style.borderColor = 'var(--key-border)';
                    }
                    
                    btn.style.borderColor = 'var(--accent)';
                    currentSelectedKeyElement = btn;
                    currentSelectedKeyIndex = 'encoder_' + dir;
                    
                    if (advancedEditor) advancedEditor.style.display = 'flex';
                    if (noKeySelected) noKeySelected.style.display = 'none';
                    
                    keyEditorInput.value = topLabel;
                    keyEditorInput.dataset.id = idString;
                    
                    const keyEditorDesc = document.getElementById('keyEditorDesc');
                    if (keyEditorDesc) {
                        const rawZmk = idToZmk(idString);
                        keyEditorDesc.textContent = window.getZmkDescription ? window.getZmkDescription(rawZmk) : "";
                    }
                });
                
                if (currentSelectedKeyIndex === 'encoder_' + dir) {
                    btn.style.borderColor = 'var(--accent)';
                    currentSelectedKeyElement = btn;
                }
                
                encoderGroup.appendChild(btn);
            });
            keyboardLayout.appendChild(encoderGroup);
        }
    }

    renderLayer(layerNames[0]);
    
    function updateKeyVisual(value) {
        if (!currentSelectedKeyElement) return;
        const labelEl = currentSelectedKeyElement.querySelector('.key-label');
        if (labelEl) {
            labelEl.textContent = getShortLabel(value);
        } else {
            const inner = currentSelectedKeyElement.querySelector('div');
            if (inner && inner.children.length > 0) {
                inner.children[0].textContent = getShortLabel(value);
                if (inner.children[1]) inner.children[1].textContent = '';
            }
        }
        currentSelectedKeyElement.title = getKeyDesc(value);
        applyKeyStyle(currentSelectedKeyElement, value);
    }

    // --- Autocomplete & Description Logic ---
    const autocompleteResults = document.getElementById('autocompleteResults');
    const keyEditorDesc = document.getElementById('keyEditorDesc');

    const keyBehaviorSelect = document.getElementById('keyBehaviorSelect');
    
    function applyEditorValue(value, isLabel = false) {
        if (!currentSelectedLayer || currentSelectedKeyIndex === null || currentSelectedKeyIndex === -1) return;
        
        let idString = value;
        // If the user typed a label or ZMK, try to resolve to an ID
        if (isLabel && window.zmkKeycodes) {
            const match = window.zmkKeycodes.find(k => k.label.toLowerCase() === value.toLowerCase() || k.code.toLowerCase() === value.toLowerCase());
            if (match) idString = match.id;
        }

        if (currentSelectedKeyIndex === 'encoder_up') {
            sensors[currentSelectedLayer].up = idString;
        } else if (currentSelectedKeyIndex === 'encoder_down') {
            sensors[currentSelectedLayer].down = idString;
        } else {
            layers[currentSelectedLayer][currentSelectedKeyIndex] = idString;
        }
        
        updateKeyVisual(idString);
        
        if (keyEditorDesc) {
            const rawZmk = idToZmk(idString);
            keyEditorDesc.textContent = window.getZmkDescription ? window.getZmkDescription(rawZmk) : "";
        }
        
        return idString;
    }

    if (keyEditorInput) {
        keyEditorInput.addEventListener('input', (e) => {
            const query = e.target.value;
            applyEditorValue(query, true); // apply best effort
            
            if (!query || query.length < 1 || !window.searchKeycodes) {
                if (autocompleteResults) autocompleteResults.style.display = 'none';
                return;
            }

            const results = window.searchKeycodes(query).slice(0, 8); // top 8
            if (results.length > 0 && autocompleteResults) {
                autocompleteResults.innerHTML = '';
                results.forEach(res => {
                    const li = document.createElement('li');
                    li.innerHTML = `<span class="autocomplete-code">${res.label}</span> <span class="autocomplete-desc">${res.desc}</span>`;
                    li.addEventListener('click', () => {
                        applyEditorValue(res.id);
                        keyEditorInput.value = res.label;
                        keyEditorInput.dataset.id = res.id;
                        autocompleteResults.style.display = 'none';
                    });
                    autocompleteResults.appendChild(li);
                });
                autocompleteResults.style.display = 'block';
            } else if (autocompleteResults) {
                autocompleteResults.style.display = 'none';
            }
        });

        // Hide autocomplete when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target !== keyEditorInput && e.target !== autocompleteResults) {
                if (autocompleteResults) autocompleteResults.style.display = 'none';
            }
        });

        // Use standard input focus/blur instead of keydown for keyboard-level intercepting later
        if (keyEditorInput) {
            keyEditorInput.focus();
        }
    }

    // --- Palette Logic ---
    const paletteTabs = document.querySelectorAll('.palette-tab');
    const paletteContent = document.getElementById('paletteContent');

    function renderPalette(categoryGroup) {
        if (!paletteContent) return;
        paletteContent.innerHTML = '';

        let categories = [];
        if (categoryGroup === 'basic') categories = ['alpha', 'number', 'symbol', 'control', 'modifier'];
        if (categoryGroup === 'nav') categories = ['nav', 'fkey', 'media', 'mouse'];
        if (categoryGroup === 'hardware') categories = ['hardware'];
        if (categoryGroup === 'layer') categories = ['layer'];

        const filteredKeys = window.zmkKeycodes ? window.zmkKeycodes.filter(k => categories.includes(k.category)) : [];
        
        filteredKeys.forEach(k => {
            const btn = document.createElement('div');
            btn.className = 'palette-key';
            btn.title = k.desc;
            
            btn.innerHTML = `<div style="font-weight: 600;">${k.label || k.code}</div>`;
            applyKeyStyle(btn, k.id);

            btn.addEventListener('click', () => {
                if (currentSelectedLayer && currentSelectedKeyIndex !== null && currentSelectedKeyIndex !== -1) {
                    if (currentSelectedKeyIndex === 'encoder_up') {
                        sensors[currentSelectedLayer].up = k.id;
                    } else if (currentSelectedKeyIndex === 'encoder_down') {
                        sensors[currentSelectedLayer].down = k.id;
                    } else {
                        layers[currentSelectedLayer][currentSelectedKeyIndex] = k.id;
                    }
                    
                    updateKeyVisual(k.id);
                    
                    if (keyEditorInput) keyEditorInput.value = k.label;
                    if (keyEditorDesc) keyEditorDesc.textContent = k.desc;
                }
            });
            
            paletteContent.appendChild(btn);
        });
    }

    if (paletteTabs) {
        paletteTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                paletteTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderPalette(tab.dataset.tab);
            });
        });
        renderPalette('basic');
    }

    // --- Global Type-to-Edit Logic ---
    document.addEventListener('keydown', (e) => {
        if (!currentSelectedKeyElement) return;
        // Ignore if user is already in an input field
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
        
        // Ignore meta/ctrl/alt key combinations
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        
        // Focus the editor input so typing just works
        if (keyEditorInput) {
            keyEditorInput.focus();
        }
    });

    // --- Compile Button Logic ---
    const exportBtn = document.getElementById('exportBtn');
    const compileBtn = document.getElementById('compileBtn');
    const logsOverlay = document.getElementById('logsOverlay');
    const closeLogsBtn = document.getElementById('closeLogsBtn');
    const buildOutput = document.getElementById('buildOutput');

    function getPayload() {
        const compileLayers = {};
        Object.keys(layers).forEach(layerName => {
            compileLayers[layerName] = layers[layerName].map(idString => idToZmk(idString));
        });
        
        const compileSensors = {};
        Object.keys(sensors).forEach(layerName => {
            compileSensors[layerName] = {
                up: idToZmk(sensors[layerName].up),
                down: idToZmk(sensors[layerName].down)
            };
        });
        
        return { layers: compileLayers, sensors: compileSensors };
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', async () => {
            const originalText = exportBtn.textContent;
            exportBtn.textContent = "Exporting...";
            exportBtn.disabled = true;
            exportBtn.style.opacity = '0.7';
            
            try {
                const res = await fetch('/api/export', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(getPayload())
                });
                
                if (res.ok) {
                    exportBtn.textContent = "Success!";
                    exportBtn.style.background = "var(--success)";
                } else {
                    exportBtn.textContent = "Failed";
                    exportBtn.style.background = "var(--error)";
                }
            } catch(e) {
                exportBtn.textContent = "Error";
            }
            
            setTimeout(() => {
                exportBtn.textContent = originalText;
                exportBtn.disabled = false;
                exportBtn.style.opacity = '1';
                exportBtn.style.background = '';
            }, 3000);
        });
    }

    if (compileBtn) {
        compileBtn.addEventListener('click', async () => {
            logsOverlay.style.display = 'flex';
            buildOutput.textContent = "Starting local build...\nThis may take a moment (especially on the first run as it updates Zephyr SDK).\nPlease wait...\n\n";
            compileBtn.disabled = true;
            compileBtn.textContent = "Compiling...";
            
            try {
                const res = await fetch('/api/compile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(getPayload())
                });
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

    // --- Transfer Button Logic ---
    const transferBtn = document.getElementById('transferBtn');
    let firmwareIsCompiled = false;
    let keyboardDrive = null;
    
    if (transferBtn) {
        // Polling loop to check status
        setInterval(async () => {
            try {
                const res = await fetch('/api/status');
                if (res.ok) {
                    const data = await res.json();
                    firmwareIsCompiled = data.compiled;
                    keyboardDrive = data.drive;
                    
                    if (firmwareIsCompiled && keyboardDrive) {
                        transferBtn.disabled = false;
                        transferBtn.style.opacity = '1';
                        transferBtn.style.cursor = 'pointer';
                        transferBtn.title = `Transfer to ${keyboardDrive}`;
                    } else {
                        transferBtn.disabled = true;
                        transferBtn.style.opacity = '0.5';
                        transferBtn.style.cursor = 'not-allowed';
                        if (!firmwareIsCompiled) {
                            transferBtn.title = "Compile firmware first.";
                        } else {
                            transferBtn.title = "Waiting for keyboard bootloader mode...";
                        }
                    }
                }
            } catch (e) {
                // Ignore network errors silently for polling
            }
        }, 2000);
        
        transferBtn.addEventListener('click', async () => {
            logsOverlay.style.display = 'flex';
            buildOutput.textContent = "Initiating firmware transfer to " + keyboardDrive + "...\n";
            transferBtn.disabled = true;
            transferBtn.textContent = "Transferring...";
            
            try {
                const res = await fetch('/api/transfer', { method: 'POST' });
                if (!res.ok) throw new Error("Server error: " + res.status);
                const data = await res.json();
                
                buildOutput.textContent += data.output;
                
                if (data.status === 'success') {
                    buildOutput.textContent += "\n\n✅ TRANSFER COMPLETE!\nThe keyboard will now automatically restart.";
                } else {
                    buildOutput.textContent += "\n\n❌ TRANSFER FAILED.";
                }
            } catch (e) {
                buildOutput.textContent += "\n\nError transferring: " + e.message;
            } finally {
                transferBtn.textContent = "Transfer Firmware";
            }
        });
    }

    // --- Pan and Zoom Logic ---
    const keyboardView = document.querySelector('.keyboard-view');
    let scale = 0.85;
    let panX = 0;
    let panY = 0;
    let isPanning = false;
    let startX = 0;
    let startY = 0;

    keyboardView.style.cursor = 'grab';

    function updateTransform() {
        if (keyboardLayout) {
            keyboardLayout.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
        }
    }

    keyboardView.addEventListener('mousedown', (e) => {
        // Don't pan if clicking on a key or interactive element
        if (e.target.closest('.key') || e.target.closest('button') || e.target.closest('input')) return;
        
        isPanning = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        keyboardView.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isPanning) return;
        
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        
        // Limits for pan
        const maxPanX = 800;
        const maxPanY = 600;
        if (panX > maxPanX) panX = maxPanX;
        if (panX < -maxPanX) panX = -maxPanX;
        if (panY > maxPanY) panY = maxPanY;
        if (panY < -maxPanY) panY = -maxPanY;

        updateTransform();
    });

    window.addEventListener('mouseup', () => {
        isPanning = false;
        keyboardView.style.cursor = 'grab';
    });

    keyboardView.addEventListener('wheel', (e) => {
        // Only prevent default if we're hovering the keyboard view to not break page scroll if it existed
        e.preventDefault();
        
        const zoomSensitivity = 0.0015;
        let delta = -e.deltaY * zoomSensitivity;
        scale += delta;

        // Limits for zoom
        const minScale = 0.3;
        const maxScale = 2.5;
        if (scale < minScale) scale = minScale;
        if (scale > maxScale) scale = maxScale;

        updateTransform();
    }, { passive: false });

    // Initial state
    updateTransform();
});
