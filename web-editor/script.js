document.addEventListener('DOMContentLoaded', async () => {
    // --- SPA Routing Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            document.querySelectorAll('.view').forEach(v => v.classList.add('view-hidden'));
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('view-hidden');
            if (targetId === 'view-combos') renderCombosView();
            if (targetId === 'view-tapdances') renderTapDancesView();
            if (targetId === 'view-macros') renderMacrosView();
        });
    });

    // --- DOM Refs ---
    const homeServerStatus = document.getElementById('homeServerStatus');
    const homeLayerCount = document.getElementById('homeLayerCount');
    const homeComboCount = document.getElementById('homeComboCount');
    const homeTapDanceCount = document.getElementById('homeTapDanceCount');
    const homeMacroCount = document.getElementById('homeMacroCount');

    const keyboardLayout = document.getElementById('keyboardLayout');
    const layerList = document.getElementById('layerList');
    const advancedEditor = document.getElementById('advancedEditor');
    const noKeySelected = document.getElementById('noKeySelected');
    const selectedSlotBadge = document.getElementById('selectedSlotBadge');
    const captureKeyBtn = document.getElementById('captureKeyBtn');
    const behaviorSelect = document.getElementById('behaviorSelect');
    const behaviorParams = document.getElementById('behaviorParams');
    const keyEditorInput = document.getElementById('keyEditorInput');
    const keyEditorDesc = document.getElementById('keyEditorDesc');
    const keyEditorRaw = document.getElementById('keyEditorRaw');
    const autocompleteResults = document.getElementById('autocompleteResults');

    const paletteTabs = document.querySelectorAll('.palette-tab');
    const paletteContent = document.getElementById('paletteContent');

    // Eyelash Corne Physical Coordinates (48 matrix positions)
    const physicalCoords = [
        {"x": 28.0, "y": 49.0, "r": 0.0}, {"x": 84.0, "y": 49.0, "r": 0.0}, {"x": 140.0, "y": 35.0, "r": 0.0}, {"x": 196.0, "y": 28.0, "r": 0.0}, {"x": 252.0, "y": 35.0, "r": 0.0}, {"x": 308.0, "y": 41.0, "r": 0.0},
        {"x": 546.0, "y": 41.0, "r": 0.0},
        {"x": 672.0, "y": 41.0, "r": 0.0}, {"x": 728.0, "y": 35.0, "r": 0.0}, {"x": 784.0, "y": 28.0, "r": 0.0}, {"x": 840.0, "y": 35.0, "r": 0.0}, {"x": 896.0, "y": 49.0, "r": 0.0}, {"x": 952.0, "y": 49.0, "r": 0.0},
        {"x": 28.0, "y": 105.0, "r": 0.0}, {"x": 84.0, "y": 105.0, "r": 0.0}, {"x": 140.0, "y": 91.0, "r": 0.0}, {"x": 196.0, "y": 84.0, "r": 0.0}, {"x": 252.0, "y": 91.0, "r": 0.0}, {"x": 308.0, "y": 97.0, "r": 0.0},
        {"x": 490.0, "y": 97.0, "r": 0.0}, {"x": 546.0, "y": 97.0, "r": 0.0}, {"x": 602.0, "y": 97.0, "r": 0.0},
        {"x": 672.0, "y": 97.0, "r": 0.0}, {"x": 728.0, "y": 91.0, "r": 0.0}, {"x": 784.0, "y": 84.0, "r": 0.0}, {"x": 840.0, "y": 91.0, "r": 0.0}, {"x": 896.0, "y": 105.0, "r": 0.0}, {"x": 952.0, "y": 105.0, "r": 0.0},
        {"x": 28.0, "y": 161.0, "r": 0.0}, {"x": 84.0, "y": 161.0, "r": 0.0}, {"x": 140.0, "y": 147.0, "r": 0.0}, {"x": 196.0, "y": 140.0, "r": 0.0}, {"x": 252.0, "y": 147.0, "r": 0.0}, {"x": 308.0, "y": 153.0, "r": 0.0},
        {"x": 378.0, "y": 153.0, "r": 0.0},
        {"x": 546.0, "y": 153.0, "r": 0.0},
        {"x": 672.0, "y": 153.0, "r": 0.0}, {"x": 728.0, "y": 147.0, "r": 0.0}, {"x": 784.0, "y": 140.0, "r": 0.0}, {"x": 840.0, "y": 147.0, "r": 0.0}, {"x": 896.0, "y": 161.0, "r": 0.0}, {"x": 952.0, "y": 161.0, "r": 0.0},
        {"x": 224.0, "y": 203.0, "r": 0.0}, {"x": 285.0, "y": 209.0, "r": 12.0}, {"x": 348.0, "y": 226.0, "r": 24.0},
        {"x": 632.0, "y": 224.0, "r": -24.0}, {"x": 695.0, "y": 209.0, "r": -12.0}, {"x": 756.0, "y": 203.0, "r": 0.0}
    ];

    const HARDWARE_SLOTS = {
        6:  { name: '5-Way Up',    tag: '5W↑', cls: 'key-joystick' },
        19: { name: '5-Way Left',  tag: '5W←', cls: 'key-joystick' },
        20: { name: '5-Way Press', tag: '5W●', cls: 'key-joystick' },
        21: { name: '5-Way Right', tag: '5W→', cls: 'key-joystick' },
        35: { name: '5-Way Down',  tag: '5W↓', cls: 'key-joystick' },
        34: { name: 'Encoder Push', tag: 'ENC', cls: 'key-encoder-btn' }
    };

    // --- App State ---
    let currentSelectedLayer = null;
    let currentSelectedKeyIndex = null;
    let currentSelectedKeyElement = null;
    let activePaletteTab = 'basic';
    let isCapturingKey = false;

    let keymapData = null;
    let usingPersisted = false;
    let persistedSensors = null;
    let tapDances = [];
    let macros = [];
    let combos = [];

    async function tryLoadLayout(url) {
        try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return false;
            const data = await res.json();
            if (!data.layers || Object.keys(data.layers).length === 0) return false;
            keymapData = { layers: data.layers };
            if (data.sensors) persistedSensors = data.sensors;
            if (Array.isArray(data.tap_dances)) tapDances = data.tap_dances;
            if (Array.isArray(data.macros)) macros = data.macros;
            if (Array.isArray(data.combos)) combos = data.combos;
            usingPersisted = true;
            return true;
        } catch (e) {
            return false;
        }
    }

    if (!(await tryLoadLayout('/api/layout'))) {
        await tryLoadLayout('layout.json');
    }

    if (!usingPersisted) {
        try {
            const response = await fetch('eyelash_corne.yaml');
            if (!response.ok) throw new Error('YAML not found');
            const yamlText = await response.text();
            keymapData = jsyaml.load(yamlText);
        } catch (e) {
            console.error('Failed to load keymap.', e);
            keyboardLayout.innerHTML = `<div style="text-align:center;color:var(--text-secondary);padding:2rem;">Failed to load the keymap layout.</div>`;
            return;
        }
    }

    const mdiToZmk = {
        'arrow-up-bold': '&kp UP', 'arrow-down-bold': '&kp DOWN', 'arrow-left-bold': '&kp LEFT', 'arrow-right-bold': '&kp RIGHT',
        'keyboard-return': '&kp ENTER', 'backspace': '&kp BSPC', 'keyboard-tab': '&kp TAB', 'keyboard-esc': '&kp ESC',
        'keyboard-space': '&kp SPACE', 'apple-keyboard-control': '&kp LCTRL', 'apple-keyboard-option': '&kp LALT',
        'menu-up': '&kp UP', 'menu-down': '&kp DOWN', 'menu-left': '&kp LEFT', 'menu-right': '&kp RIGHT',
        'backspace-reverse-outline': '&kp DEL'
    };

    function cleanRawBinding(val) {
        if (!val) return '&trans';
        let s = typeof val === 'string' ? val : (val.t || val.type || val.h || '&trans');
        s = s.replace(/\$\$mdi:([a-zA-Z0-9-]+)\$\$/g, (m, icon) => mdiToZmk[icon] || m);
        return window.canonicalizeBinding ? window.canonicalizeBinding(s) : s.trim();
    }

    const layers = keymapData.layers || {};
    Object.keys(layers).forEach(layerName => {
        layers[layerName] = layers[layerName].map(cleanRawBinding);
    });

    let layerNames = Object.keys(layers);
    if (layerNames.length === 0) {
        layers['QWERTY'] = new Array(48).fill('&trans');
        layerNames = ['QWERTY'];
    }

    const sensors = {};
    if (usingPersisted && persistedSensors) {
        Object.keys(persistedSensors).forEach(layerName => {
            sensors[layerName] = {
                up: cleanRawBinding(persistedSensors[layerName].up),
                down: cleanRawBinding(persistedSensors[layerName].down)
            };
        });
    } else {
        layerNames.forEach(layerName => {
            sensors[layerName] = { up: '&kp C_VOL_UP', down: '&kp C_VOL_DN' };
        });
    }

    function updateDashboardStats() {
        if (homeLayerCount) homeLayerCount.textContent = layerNames.length;
        if (homeComboCount) homeComboCount.textContent = combos.length;
        if (homeTapDanceCount) homeTapDanceCount.textContent = tapDances.length;
        if (homeMacroCount) homeMacroCount.textContent = macros.length;
    }
    updateDashboardStats();

    // --- Helpers ---
    function isEncoderBehavior(code) {
        return code === '&scroll_encoder' || code === '&rgb_encoder';
    }

    function isEncoderSlot(index) {
        return index === 'encoder_up' || index === 'encoder_down';
    }

    function getSelectedCode() {
        if (!currentSelectedLayer || currentSelectedKeyIndex === null) return null;
        if (currentSelectedKeyIndex === 'encoder_up') return sensors[currentSelectedLayer]?.up || '&kp C_VOL_UP';
        if (currentSelectedKeyIndex === 'encoder_down') return sensors[currentSelectedLayer]?.down || '&kp C_VOL_DN';
        return layers[currentSelectedLayer][currentSelectedKeyIndex];
    }

    function applyKeyStyle(keyElement, rawCode) {
        const c = (rawCode || '').trim();
        let bgColor = 'rgba(0,0,0,0.42)';
        if (c.startsWith('&kp ')) bgColor = 'rgba(59, 130, 246, 0.28)';
        else if (c.startsWith('&mo ') || c.startsWith('&to ') || c.startsWith('&sl ')) bgColor = 'rgba(168, 85, 247, 0.30)';
        else if (c.startsWith('&tog ')) bgColor = 'rgba(234, 179, 8, 0.28)';
        else if (c.startsWith('&lt ')) bgColor = 'rgba(236, 72, 153, 0.30)';
        else if (c.startsWith('&mt ')) bgColor = 'rgba(16, 185, 129, 0.30)';
        else if (c.startsWith('&sk ') || c.startsWith('&kt ')) bgColor = 'rgba(20, 184, 166, 0.30)';
        else if (c.startsWith('&mkp ') || c.startsWith('&mmv ') || c.startsWith('&msc ') || c === '&scroll_encoder') bgColor = 'rgba(99, 102, 241, 0.32)';
        else if (c.startsWith('&rgb_ug ') || c.startsWith('&bl ') || c.startsWith('&ext_power ') || c === '&rgb_encoder') bgColor = 'rgba(249, 115, 22, 0.30)';
        else if (c.startsWith('&bt ') || c.startsWith('&out ')) bgColor = 'rgba(14, 165, 233, 0.30)';
        else if (c === '&bootloader' || c === '&sys_reset' || c === '&soft_off' || c === '&studio_unlock') bgColor = 'rgba(239, 68, 68, 0.28)';
        else if (c === '&none') bgColor = 'rgba(0, 0, 0, 0.65)';
        else if (c === '&trans') bgColor = 'rgba(255, 255, 255, 0.03)';
        else if (tapDances.some(td => `&${td.name}` === c)) bgColor = 'rgba(244, 114, 182, 0.30)';
        else if (macros.some(m => `&${m.name}` === c)) bgColor = 'rgba(250, 204, 21, 0.28)';
        keyElement.style.backgroundColor = bgColor;
    }

    function renderKeycapInner(keyElement, rawCode, slotIndex) {
        const disp = window.getKeycapDisplay(rawCode, layerNames);
        const hw = HARDWARE_SLOTS[slotIndex];
        let html = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;pointer-events:none;width:100%;">';
        if (disp.badge) {
            html += `<div class="key-badge"></div>`;
        }
        html += `<div class="key-label" style="font-weight:600;"></div>`;
        html += '</div>';
        if (hw) {
            html += `<span class="key-hw-tag">${hw.tag}</span>`;
        }
        keyElement.innerHTML = html;
        const badgeEl = keyElement.querySelector('.key-badge');
        if (badgeEl) badgeEl.textContent = disp.badge;
        keyElement.querySelector('.key-label').textContent = disp.main;
        keyElement.title = (hw ? `[${hw.name}] ` : '') + window.getZmkDescription(rawCode, layerNames) + ` (${rawCode})`;
        applyKeyStyle(keyElement, rawCode);
    }

    function stopCaptureMode() {
        isCapturingKey = false;
        if (captureKeyBtn) {
            captureKeyBtn.classList.remove('capturing');
            captureKeyBtn.textContent = '🎙 Capture';
        }
    }

    function clearSelection() {
        stopCaptureMode();
        if (currentSelectedKeyElement) currentSelectedKeyElement.classList.remove('key-selected');
        currentSelectedKeyIndex = null;
        currentSelectedKeyElement = null;
        if (advancedEditor) advancedEditor.style.display = 'none';
        if (noKeySelected) noKeySelected.style.display = 'flex';
        hideAutocomplete();
    }

    function selectKey(element, index) {
        stopCaptureMode();
        if (currentSelectedKeyElement) currentSelectedKeyElement.classList.remove('key-selected');
        element.classList.add('key-selected');
        currentSelectedKeyElement = element;
        currentSelectedKeyIndex = index;

        if (advancedEditor) advancedEditor.style.display = 'flex';
        if (noKeySelected) noKeySelected.style.display = 'none';

        if (selectedSlotBadge) {
            if (index === 'encoder_up') selectedSlotBadge.textContent = 'Left Encoder · Clockwise (▲)';
            else if (index === 'encoder_down') selectedSlotBadge.textContent = 'Left Encoder · Counter-Clockwise (▼)';
            else if (HARDWARE_SLOTS[index]) selectedSlotBadge.textContent = `Key #${index} · ${HARDWARE_SLOTS[index].name}`;
            else selectedSlotBadge.textContent = `Matrix Key #${index}`;
        }

        syncPropertiesPanel();
    }

    function setSelectedKey(rawCode, skipPanelSync = false) {
        if (!currentSelectedLayer || currentSelectedKeyIndex === null) return false;
        const code = cleanRawBinding(rawCode);

        if (isEncoderSlot(currentSelectedKeyIndex)) {
            if (!sensors[currentSelectedLayer]) {
                sensors[currentSelectedLayer] = { up: '&kp C_VOL_UP', down: '&kp C_VOL_DN' };
            }
            const s = sensors[currentSelectedLayer];
            const dir = currentSelectedKeyIndex === 'encoder_up' ? 'up' : 'down';
            const other = dir === 'up' ? 'down' : 'up';

            if (!code.startsWith('&kp ') && !isEncoderBehavior(code)) {
                if (keyEditorDesc) keyEditorDesc.textContent = 'Encoder directions must be a &kp key or an encoder behavior (&scroll_encoder / &rgb_encoder).';
                return false;
            }
            s[dir] = code;
            if (isEncoderBehavior(code) || isEncoderBehavior(s[other])) {
                s[other] = code;
            }
            renderLayer(currentSelectedLayer);
        } else {
            if (isEncoderBehavior(code)) {
                if (keyEditorDesc) keyEditorDesc.textContent = 'Encoder behaviors can only be assigned to the rotary encoder wheel.';
                return false;
            }
            layers[currentSelectedLayer][currentSelectedKeyIndex] = code;
            if (currentSelectedKeyElement) {
                renderKeycapInner(currentSelectedKeyElement, code, currentSelectedKeyIndex);
            }
        }

        if (!skipPanelSync) syncPropertiesPanel();
        else updateFooterReadout(code);
        return true;
    }

    function updateFooterReadout(code) {
        if (keyEditorRaw) keyEditorRaw.textContent = code;
        if (keyEditorDesc) keyEditorDesc.textContent = window.getZmkDescription(code, layerNames);
    }

    // --- Structured Key Properties Panel ---
    const SUB_OPTIONS = {
        '&mkp': [
            ['LCLK', 'Left Click'], ['RCLK', 'Right Click'], ['MCLK', 'Middle Click'],
            ['MB4', 'Mouse Button 4 (Back)'], ['MB5', 'Mouse Button 5 (Forward)']
        ],
        '&mmv': [
            ['MOVE_UP', 'Move Up'], ['MOVE_DOWN', 'Move Down'],
            ['MOVE_LEFT', 'Move Left'], ['MOVE_RIGHT', 'Move Right']
        ],
        '&msc': [
            ['SCRL_UP', 'Scroll Up'], ['SCRL_DOWN', 'Scroll Down'],
            ['SCRL_LEFT', 'Scroll Left'], ['SCRL_RIGHT', 'Scroll Right']
        ],
        '&out': [
            ['OUT_USB', 'Prefer USB'], ['OUT_BLE', 'Prefer Bluetooth'], ['OUT_TOG', 'Toggle USB / BLE']
        ],
        '&rgb_ug': [
            ['RGB_TOG', 'Toggle'], ['RGB_ON', 'On'], ['RGB_OFF', 'Off'],
            ['RGB_EFF', 'Next Effect'], ['RGB_EFR', 'Prev Effect'],
            ['RGB_HUI', 'Hue +'], ['RGB_HUD', 'Hue -'],
            ['RGB_SAI', 'Saturation +'], ['RGB_SAD', 'Saturation -'],
            ['RGB_BRI', 'Brightness +'], ['RGB_BRD', 'Brightness -'],
            ['RGB_SPI', 'Speed +'], ['RGB_SPD', 'Speed -']
        ],
        '&bl': [
            ['BL_TOG', 'Toggle'], ['BL_ON', 'On'], ['BL_OFF', 'Off'],
            ['BL_INC', 'Brightness +'], ['BL_DEC', 'Brightness -'], ['BL_CYCLE', 'Cycle']
        ],
        '&ext_power': [
            ['EP_ON', 'External Power On'], ['EP_OFF', 'External Power Off'], ['EP_TOG', 'Toggle External Power']
        ]
    };

    const HOLD_MODS = [
        ['LSHIFT', 'Left Shift'], ['LCTRL', 'Left Ctrl'], ['LALT', 'Left Alt'], ['LGUI', 'Left GUI'],
        ['RSHIFT', 'Right Shift'], ['RCTRL', 'Right Ctrl'], ['RALT', 'Right Alt'], ['RGUI', 'Right GUI']
    ];

    const KP_KEYS = (window.zmkKeycodes || []).filter(k => k.param);

    function populateBehaviorSelect(parsed) {
        if (!behaviorSelect) return;
        const enc = isEncoderSlot(currentSelectedKeyIndex);
        behaviorSelect.innerHTML = '';

        const addGroup = (label, options) => {
            if (!options.length) return;
            const og = document.createElement('optgroup');
            og.label = label;
            options.forEach(([val, text]) => {
                const opt = document.createElement('option');
                opt.value = val;
                opt.textContent = text;
                og.appendChild(opt);
            });
            behaviorSelect.appendChild(og);
        };

        if (enc) {
            addGroup('Encoder Bindings', [
                ['&kp', 'Key Press (&inc_dec_kp)'],
                ['&scroll_encoder', 'Mouse Scroll Wheel (&scroll_encoder)'],
                ['&rgb_encoder', 'RGB Brightness Wheel (&rgb_encoder)']
            ]);
        } else {
            addGroup('Key & Hold-Tap', [
                ['&kp', 'Key Press (&kp)'],
                ['&mt', 'Mod-Tap (&mt)'],
                ['&lt', 'Layer-Tap (&lt)'],
                ['&sk', 'Sticky Key (&sk)'],
                ['&kt', 'Key Toggle (&kt)'],
                ['&caps_word', 'Caps Word (&caps_word)'],
                ['&key_repeat', 'Key Repeat (&key_repeat)'],
                ['&gresc', 'Grave Escape (&gresc)']
            ]);
            addGroup('Layers', [
                ['&mo', 'Momentary Layer (&mo)'],
                ['&tog', 'Toggle Layer (&tog)'],
                ['&to', 'Switch To Layer (&to)'],
                ['&sl', 'Sticky Layer (&sl)'],
                ['&trans', 'Transparent (&trans)'],
                ['&none', 'None (&none)']
            ]);
            addGroup('Mouse / Pointing', [
                ['&mkp', 'Mouse Click (&mkp)'],
                ['&mmv', 'Mouse Move (&mmv)'],
                ['&msc', 'Mouse Scroll (&msc)']
            ]);
            addGroup('Hardware & Power', [
                ['&bt', 'Bluetooth (&bt)'],
                ['&out', 'Output USB/BLE (&out)'],
                ['&rgb_ug', 'RGB Underglow (&rgb_ug)'],
                ['&bl', 'Backlight (&bl)'],
                ['&ext_power', 'External Power (&ext_power)'],
                ['&soft_off', 'Soft Off / Deep Sleep (&soft_off)'],
                ['&bootloader', 'Bootloader (&bootloader)'],
                ['&sys_reset', 'System Reset (&sys_reset)'],
                ['&studio_unlock', 'ZMK Studio Unlock (&studio_unlock)']
            ]);
            if (tapDances.length) {
                addGroup('Tap-Dance', tapDances.map(td => [`&${td.name}`, `${td.display_name || td.name} (&${td.name})`]));
            }
            if (macros.length) {
                addGroup('Macros', macros.map(m => [`&${m.name}`, `${m.display_name || m.name} (&${m.name})`]));
            }
            addGroup('Advanced', [['custom', 'Custom / Raw ZMK']]);
        }

        // Select current behavior
        const targetVal = parsed.behavior === 'custom'
            ? (behaviorSelect.querySelector(`option[value="${CSS.escape(parsed.raw)}"]`) ? parsed.raw : 'custom')
            : parsed.behavior;
        behaviorSelect.value = targetVal;
    }

    function createKeyParamSelect(selectedParam, onChange) {
        const sel = document.createElement('select');
        sel.className = 'prop-select';
        const groups = {
            alpha: 'Letters', number: 'Numbers', symbol: 'Symbols', control: 'Controls',
            modifier: 'Modifiers', nav: 'Navigation', fkey: 'Function Keys', numpad: 'Numpad', media: 'Media'
        };
        let found = false;
        Object.entries(groups).forEach(([cat, title]) => {
            const items = KP_KEYS.filter(k => k.category === cat);
            if (!items.length) return;
            const og = document.createElement('optgroup');
            og.label = title;
            items.forEach(k => {
                const opt = document.createElement('option');
                opt.value = k.param;
                opt.textContent = `${k.label} (${k.param}) — ${k.desc}`;
                if (k.param === selectedParam) found = true;
                og.appendChild(opt);
            });
            sel.appendChild(og);
        });
        if (selectedParam && !found) {
            const opt = document.createElement('option');
            opt.value = selectedParam;
            opt.textContent = selectedParam;
            sel.insertBefore(opt, sel.firstChild);
        }
        sel.value = selectedParam || 'A';
        sel.addEventListener('change', () => onChange(sel.value));
        return sel;
    }

    function createModifierPills(activeMods, onToggle) {
        const wrap = document.createElement('div');
        wrap.className = 'prop-row';
        const lbl = document.createElement('label');
        lbl.textContent = 'Modifiers (Optional)';
        wrap.appendChild(lbl);

        const pills = document.createElement('div');
        pills.className = 'mod-pills';
        (window.MOD_WRAPPERS || []).forEach(mod => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mod-pill' + (activeMods.includes(mod) ? ' active' : '');
            btn.textContent = mod;
            btn.title = `Wrap key with ${mod}(...)`;
            btn.addEventListener('click', () => {
                const next = activeMods.includes(mod)
                    ? activeMods.filter(m => m !== mod)
                    : [...activeMods, mod];
                onToggle(next);
            });
            pills.appendChild(btn);
        });
        wrap.appendChild(pills);
        return wrap;
    }

    function createLayerSelect(selectedIdx, onChange) {
        const sel = document.createElement('select');
        sel.className = 'prop-select';
        layerNames.forEach((name, idx) => {
            const opt = document.createElement('option');
            opt.value = String(idx);
            opt.textContent = `Layer ${idx}: ${name}`;
            sel.appendChild(opt);
        });
        sel.value = String(Math.min(selectedIdx || 0, layerNames.length - 1));
        sel.addEventListener('change', () => onChange(parseInt(sel.value, 10)));
        return sel;
    }

    function renderBehaviorParams(parsed) {
        if (!behaviorParams) return;
        behaviorParams.innerHTML = '';
        const b = parsed.behavior;

        if (b === '&kp' || b === '&sk' || b === '&kt') {
            const row = document.createElement('div');
            row.className = 'prop-row';
            const lbl = document.createElement('label');
            lbl.textContent = 'Keycode';
            row.appendChild(lbl);
            row.appendChild(createKeyParamSelect(parsed.keyParam, (newParam) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, keyParam: newParam }));
            }));
            behaviorParams.appendChild(row);

            if (b === '&kp') {
                behaviorParams.appendChild(createModifierPills(parsed.mods || [], (nextMods) => {
                    setSelectedKey(window.formatZmkBinding({ ...parsed, mods: nextMods }));
                }));
            }
        } else if (b === '&mt') {
            const holdRow = document.createElement('div');
            holdRow.className = 'prop-row';
            holdRow.innerHTML = '<label>Hold Modifier</label>';
            const modSel = document.createElement('select');
            modSel.className = 'prop-select';
            HOLD_MODS.forEach(([val, txt]) => {
                const o = document.createElement('option');
                o.value = val; o.textContent = txt;
                modSel.appendChild(o);
            });
            modSel.value = parsed.holdMod || 'LSHIFT';
            modSel.addEventListener('change', () => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, holdMod: modSel.value }));
            });
            holdRow.appendChild(modSel);
            behaviorParams.appendChild(holdRow);

            const tapRow = document.createElement('div');
            tapRow.className = 'prop-row';
            tapRow.innerHTML = '<label>Tap Key</label>';
            tapRow.appendChild(createKeyParamSelect(parsed.keyParam, (newParam) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, keyParam: newParam }));
            }));
            behaviorParams.appendChild(tapRow);

            behaviorParams.appendChild(createModifierPills(parsed.mods || [], (nextMods) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, mods: nextMods }));
            }));
        } else if (b === '&lt') {
            const layerRow = document.createElement('div');
            layerRow.className = 'prop-row';
            layerRow.innerHTML = '<label>Hold Layer</label>';
            layerRow.appendChild(createLayerSelect(parsed.layerIndex, (idx) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, layerIndex: idx }));
            }));
            behaviorParams.appendChild(layerRow);

            const tapRow = document.createElement('div');
            tapRow.className = 'prop-row';
            tapRow.innerHTML = '<label>Tap Key</label>';
            tapRow.appendChild(createKeyParamSelect(parsed.keyParam, (newParam) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, keyParam: newParam }));
            }));
            behaviorParams.appendChild(tapRow);
        } else if (['&mo', '&tog', '&to', '&sl'].includes(b)) {
            const layerRow = document.createElement('div');
            layerRow.className = 'prop-row';
            layerRow.innerHTML = '<label>Target Layer</label>';
            layerRow.appendChild(createLayerSelect(parsed.layerIndex, (idx) => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, layerIndex: idx }));
            }));
            behaviorParams.appendChild(layerRow);
        } else if (SUB_OPTIONS[b]) {
            const row = document.createElement('div');
            row.className = 'prop-row';
            row.innerHTML = '<label>Action</label>';
            const sel = document.createElement('select');
            sel.className = 'prop-select';
            SUB_OPTIONS[b].forEach(([val, txt]) => {
                const o = document.createElement('option');
                o.value = val; o.textContent = `${txt} (${val})`;
                sel.appendChild(o);
            });
            sel.value = parsed.param || SUB_OPTIONS[b][0][0];
            sel.addEventListener('change', () => {
                setSelectedKey(window.formatZmkBinding({ ...parsed, param: sel.value }));
            });
            row.appendChild(sel);
            behaviorParams.appendChild(row);
        } else if (b === '&bt') {
            const actRow = document.createElement('div');
            actRow.className = 'prop-row';
            actRow.innerHTML = '<label>Bluetooth Action</label>';
            const actSel = document.createElement('select');
            actSel.className = 'prop-select';
            [
                ['BT_SEL', 'Select Profile (BT_SEL)'],
                ['BT_DISC', 'Disconnect Profile (BT_DISC)'],
                ['BT_NXT', 'Next Profile (BT_NXT)'],
                ['BT_PRV', 'Prev Profile (BT_PRV)'],
                ['BT_CLR', 'Clear Active Profile (BT_CLR)'],
                ['BT_CLR_ALL', 'Clear All Profiles (BT_CLR_ALL)']
            ].forEach(([val, txt]) => {
                const o = document.createElement('option');
                o.value = val; o.textContent = txt;
                actSel.appendChild(o);
            });
            actSel.value = parsed.param || 'BT_SEL';
            actSel.addEventListener('change', () => {
                const needsProfile = actSel.value === 'BT_SEL' || actSel.value === 'BT_DISC';
                setSelectedKey(window.formatZmkBinding({
                    behavior: '&bt',
                    param: actSel.value,
                    subParam: needsProfile ? (parsed.subParam || '0') : ''
                }));
            });
            actRow.appendChild(actSel);
            behaviorParams.appendChild(actRow);

            if (actSel.value === 'BT_SEL' || actSel.value === 'BT_DISC') {
                const profRow = document.createElement('div');
                profRow.className = 'prop-row';
                profRow.innerHTML = '<label>Profile Slot</label>';
                const profSel = document.createElement('select');
                profSel.className = 'prop-select';
                [0, 1, 2, 3, 4].forEach(n => {
                    const o = document.createElement('option');
                    o.value = String(n); o.textContent = `Profile ${n}`;
                    profSel.appendChild(o);
                });
                profSel.value = String(parsed.subParam ?? '0');
                profSel.addEventListener('change', () => {
                    setSelectedKey(window.formatZmkBinding({
                        behavior: '&bt',
                        param: actSel.value,
                        subParam: profSel.value
                    }));
                });
                profRow.appendChild(profSel);
                behaviorParams.appendChild(profRow);
            }
        }
    }

    function syncPropertiesPanel() {
        const code = getSelectedCode();
        if (!code) return;
        const parsed = window.parseZmkBinding(code);
        populateBehaviorSelect(parsed);
        renderBehaviorParams(parsed);
        if (keyEditorInput) keyEditorInput.value = code;
        updateFooterReadout(code);
    }

    if (behaviorSelect) {
        behaviorSelect.addEventListener('change', () => {
            const val = behaviorSelect.value;
            if (val === 'custom') {
                if (keyEditorInput) keyEditorInput.focus();
                return;
            }
            if (val === '&kp') setSelectedKey('&kp A');
            else if (val === '&mt') setSelectedKey('&mt LSHIFT A');
            else if (val === '&lt') setSelectedKey(`&lt ${layerNames.length > 1 ? 1 : 0} SPACE`);
            else if (val === '&sk') setSelectedKey('&sk LSHIFT');
            else if (val === '&kt') setSelectedKey('&kt LSHIFT');
            else if (['&mo', '&tog', '&to', '&sl'].includes(val)) setSelectedKey(`${val} ${layerNames.length > 1 ? 1 : 0}`);
            else if (SUB_OPTIONS[val]) setSelectedKey(`${val} ${SUB_OPTIONS[val][0][0]}`);
            else if (val === '&bt') setSelectedKey('&bt BT_SEL 0');
            else setSelectedKey(val);
        });
    }

    if (captureKeyBtn) {
        captureKeyBtn.addEventListener('click', () => {
            if (isCapturingKey) {
                stopCaptureMode();
            } else {
                isCapturingKey = true;
                captureKeyBtn.classList.add('capturing');
                captureKeyBtn.textContent = 'Press a key…';
            }
        });
    }

    // --- Layer Tabs ---
    function renderLayerTabs() {
        layerList.innerHTML = '';
        layerNames.forEach((layerName, index) => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';

            const nameWrap = document.createElement('span');
            const idxPill = document.createElement('span');
            idxPill.className = 'layer-idx-pill';
            idxPill.textContent = `[${index}]`;
            nameWrap.append(idxPill, document.createTextNode(layerName));
            li.appendChild(nameWrap);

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
                if (confirm(`Delete the '${layerName}' layer?\n\nNote: layers after it shift down by one, so &mo / &lt / &tog references to them may need updating.`)) {
                    delete layers[layerName];
                    delete sensors[layerName];
                    layerNames = Object.keys(layers);
                    if (currentSelectedLayer === layerName) currentSelectedLayer = layerNames[0];
                    clearSelection();
                    renderLayerTabs();
                    renderLayer(currentSelectedLayer);
                    if (activePaletteTab === 'layer') renderPalette('layer');
                }
            });
            li.appendChild(delBtn);

            li.addEventListener('click', () => {
                document.querySelectorAll('.layer-list li').forEach(l => l.classList.remove('active'));
                li.classList.add('active');
                currentSelectedLayer = layerName;
                clearSelection();
                renderLayer(layerName);
            });

            layerList.appendChild(li);
        });
        updateDashboardStats();
    }

    renderLayerTabs();

    const addLayerBtn = document.getElementById('addLayerBtn');
    if (addLayerBtn) {
        addLayerBtn.addEventListener('click', () => {
            const input = prompt('Enter new layer name (letters, numbers, spaces, _ or -):');
            if (input === null) return;
            const newName = input.trim();
            if (!/^[A-Za-z_][A-Za-z0-9 _-]{0,31}$/.test(newName)) {
                alert('Invalid layer name. Start with a letter or underscore; use only letters, numbers, spaces, _ or - (max 32 chars).');
                return;
            }
            if (layers[newName]) {
                alert(`A layer named '${newName}' already exists.`);
                return;
            }
            layers[newName] = new Array(48).fill('&trans');
            sensors[newName] = { up: '&kp PG_UP', down: '&kp PG_DN' };
            layerNames.push(newName);
            currentSelectedLayer = newName;
            clearSelection();
            renderLayerTabs();
            renderLayer(newName);
            if (activePaletteTab === 'layer') renderPalette('layer');
        });
    }

    // --- Keyboard Rendering ---
    function renderLayer(layerName) {
        if (!keyboardLayout || !layers[layerName]) return;
        keyboardLayout.innerHTML = '';
        currentSelectedLayer = layerName;
        currentSelectedKeyElement = null;

        layers[layerName].forEach((rawCode, index) => {
            if (index >= physicalCoords.length) return;
            const coord = physicalCoords[index];
            const key = document.createElement('div');
            key.className = 'key';
            if (HARDWARE_SLOTS[index]) key.classList.add(HARDWARE_SLOTS[index].cls);

            key.style.left = `${coord.x + 40}px`;
            key.style.top = `${coord.y + 56}px`;
            key.style.transform = `translate(-50%, -50%) rotate(${coord.r}deg)`;

            renderKeycapInner(key, rawCode, index);

            key.addEventListener('click', () => selectKey(key, index));

            if (currentSelectedKeyIndex === index) {
                key.classList.add('key-selected');
                currentSelectedKeyElement = key;
            }
            keyboardLayout.appendChild(key);
        });

        // Visual Rotary Encoder Wheel (CW / CCW)
        if (!sensors[layerName]) {
            sensors[layerName] = { up: '&kp C_VOL_UP', down: '&kp C_VOL_DN' };
        }
        const encoderGroup = document.createElement('div');
        encoderGroup.style.position = 'absolute';
        encoderGroup.style.left = '396px';
        encoderGroup.style.top = '72px';
        encoderGroup.style.display = 'flex';
        encoderGroup.style.flexDirection = 'column';
        encoderGroup.style.gap = '12px';

        ['up', 'down'].forEach(dir => {
            const btn = document.createElement('div');
            btn.className = 'key key-encoder-btn';
            btn.style.position = 'relative';
            btn.style.left = '0';
            btn.style.top = '0';
            btn.style.transform = 'none';
            btn.style.width = '46px';
            btn.style.height = '46px';
            btn.style.borderRadius = '50%';

            const rawCode = sensors[layerName][dir];
            const disp = window.getKeycapDisplay(rawCode, layerNames);

            btn.title = `Encoder ${dir === 'up' ? 'CW (Up)' : 'CCW (Down)'}: ` + window.getZmkDescription(rawCode, layerNames) + ` (${rawCode})`;
            btn.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;gap:1px;pointer-events:none;">
                    <div style="font-size:0.65rem;color:var(--amber);line-height:1;">${dir === 'up' ? '▲' : '▼'}</div>
                    <div class="key-label" style="font-weight:600;font-size:0.68rem;"></div>
                </div>
            `;
            btn.querySelector('.key-label').textContent = disp.badge ? `${disp.badge}+${disp.main}` : disp.main;
            applyKeyStyle(btn, rawCode);

            btn.addEventListener('click', () => selectKey(btn, 'encoder_' + dir));
            if (currentSelectedKeyIndex === 'encoder_' + dir) {
                btn.classList.add('key-selected');
                currentSelectedKeyElement = btn;
            }
            encoderGroup.appendChild(btn);
        });
        keyboardLayout.appendChild(encoderGroup);
    }

    renderLayer(layerNames[0]);

    // --- Autocomplete & Search ---
    let currentResults = [];

    function hideAutocomplete() {
        if (autocompleteResults) autocompleteResults.style.display = 'none';
        currentResults = [];
    }

    function searchAllOptions(query) {
        const q = query.trim().toLowerCase();
        if (!q) return [];
        const base = window.searchKeycodes(q);
        const dynamic = [];
        layerNames.forEach((name, idx) => {
            [
                { code: `&mo ${idx}`, label: `MO ${name}`, desc: `Momentary Layer ${idx} (${name})` },
                { code: `&tog ${idx}`, label: `TOG ${name}`, desc: `Toggle Layer ${idx} (${name})` },
                { code: `&to ${idx}`, label: `TO ${name}`, desc: `Switch To Layer ${idx} (${name})` },
                { code: `&sl ${idx}`, label: `SL ${name}`, desc: `Sticky Layer ${idx} (${name})` }
            ].forEach(item => {
                if (item.code.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.label.toLowerCase().includes(q)) {
                    dynamic.push(item);
                }
            });
        });
        tapDances.forEach(td => {
            const item = { code: `&${td.name}`, label: td.name, desc: `Tap-Dance: ${td.display_name}` };
            if (item.code.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)) dynamic.push(item);
        });
        macros.forEach(mc => {
            const item = { code: `&${mc.name}`, label: mc.name, desc: `Macro: ${mc.display_name}` };
            if (item.code.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)) dynamic.push(item);
        });
        return [...dynamic, ...base].slice(0, 10);
    }

    if (keyEditorInput) {
        keyEditorInput.addEventListener('input', (e) => {
            const query = e.target.value;
            if (!query.trim()) {
                hideAutocomplete();
                return;
            }
            currentResults = searchAllOptions(query);
            if (currentResults.length > 0 && autocompleteResults) {
                autocompleteResults.innerHTML = '';
                currentResults.forEach(res => {
                    const li = document.createElement('li');
                    const codeSpan = document.createElement('span');
                    codeSpan.className = 'autocomplete-code';
                    codeSpan.textContent = res.label || res.code;
                    const descSpan = document.createElement('span');
                    descSpan.className = 'autocomplete-desc';
                    descSpan.textContent = `${res.code} · ${res.desc}`;
                    li.append(codeSpan, descSpan);
                    li.addEventListener('click', () => {
                        setSelectedKey(res.code);
                        hideAutocomplete();
                    });
                    autocompleteResults.appendChild(li);
                });
                autocompleteResults.style.display = 'block';
            } else {
                hideAutocomplete();
            }
        });

        keyEditorInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const v = keyEditorInput.value.trim();
                let chosen = null;
                const exact = (window.zmkKeycodes || []).find(
                    k => k.code.toLowerCase() === v.toLowerCase() || k.label.toLowerCase() === v.toLowerCase() || (k.param && k.param.toLowerCase() === v.toLowerCase())
                );
                if (exact) chosen = exact.code;
                else if (/^&[A-Za-z0-9_]+( [A-Za-z0-9_(),]+)*$/.test(v)) chosen = v;
                else if (currentResults.length > 0) chosen = currentResults[0].code;

                if (chosen) {
                    setSelectedKey(chosen);
                    hideAutocomplete();
                } else if (keyEditorDesc) {
                    keyEditorDesc.textContent = "Unknown keycode. Pick a suggestion or type raw ZMK like '&kp LC(C)'.";
                }
            } else if (e.key === 'Escape') {
                hideAutocomplete();
                keyEditorInput.value = getSelectedCode() || '';
                keyEditorInput.blur();
            }
        });

        document.addEventListener('click', (e) => {
            if (e.target !== keyEditorInput && !(autocompleteResults && autocompleteResults.contains(e.target))) {
                hideAutocomplete();
            }
        });
    }

    // --- Palette Rendering ---
    function appendPaletteKey(code, label, desc) {
        const btn = document.createElement('div');
        btn.className = 'palette-key';
        btn.title = `${desc} (${code})`;
        const labelDiv = document.createElement('div');
        labelDiv.textContent = label || code;
        btn.appendChild(labelDiv);
        applyKeyStyle(btn, code);
        btn.addEventListener('click', () => {
            setSelectedKey(code);
        });
        paletteContent.appendChild(btn);
    }

    function appendPaletteSection(title) {
        const h = document.createElement('div');
        h.className = 'palette-section-title';
        h.textContent = title;
        paletteContent.appendChild(h);
    }

    function renderPalette(tabName) {
        if (!paletteContent) return;
        activePaletteTab = tabName;
        paletteContent.innerHTML = '';

        if (tabName === 'layer') {
            appendPaletteSection('Pass-through & Empty');
            appendPaletteKey('&trans', '▽ TRANS', 'Transparent (Pass-through)');
            appendPaletteKey('&none', 'NONE', 'No Action');

            appendPaletteSection('Momentary (&mo)');
            layerNames.forEach((n, i) => appendPaletteKey(`&mo ${i}`, `MO ${i}: ${n}`, `Momentary Layer ${i} (${n})`));

            appendPaletteSection('Toggle (&tog)');
            layerNames.forEach((n, i) => appendPaletteKey(`&tog ${i}`, `TOG ${i}: ${n}`, `Toggle Layer ${i} (${n})`));

            appendPaletteSection('Switch To (&to)');
            layerNames.forEach((n, i) => appendPaletteKey(`&to ${i}`, `TO ${i}: ${n}`, `Switch To Layer ${i} (${n})`));

            appendPaletteSection('Sticky Layer (&sl)');
            layerNames.forEach((n, i) => appendPaletteKey(`&sl ${i}`, `SL ${i}: ${n}`, `Sticky Layer ${i} (${n})`));
            return;
        }

        if (tabName === 'custom') {
            appendPaletteSection('Tap-Dances');
            if (tapDances.length === 0) {
                const p = document.createElement('p');
                p.style.cssText = 'color:var(--text-secondary);font-size:0.85rem;width:100%;';
                p.textContent = 'No tap-dances defined yet. Create one in the Tap-Dance tab.';
                paletteContent.appendChild(p);
            } else {
                tapDances.forEach(td => appendPaletteKey(`&${td.name}`, td.name, `Tap-Dance: ${td.display_name} (${td.bindings.join(', ')})`));
            }

            appendPaletteSection('Macros');
            if (macros.length === 0) {
                const p = document.createElement('p');
                p.style.cssText = 'color:var(--text-secondary);font-size:0.85rem;width:100%;';
                p.textContent = 'No macros defined yet. Create one in the Macros tab.';
                paletteContent.appendChild(p);
            } else {
                macros.forEach(mc => appendPaletteKey(`&${mc.name}`, mc.name, `Macro: ${mc.display_name} (${mc.bindings.join(' → ')})`));
            }
            return;
        }

        const catMap = {
            basic: ['alpha', 'number', 'control', 'modifier'],
            symbol: ['symbol'],
            nav: ['nav', 'fkey'],
            numpad: ['numpad'],
            media: ['media'],
            mouse: ['mouse'],
            hardware: ['hardware', 'encoder']
        };
        const cats = catMap[tabName] || [];
        (window.zmkKeycodes || []).filter(k => cats.includes(k.category)).forEach(k => {
            appendPaletteKey(k.code, k.label, k.desc);
        });
    }

    paletteTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            paletteTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderPalette(tab.dataset.tab);
        });
    });
    renderPalette('basic');

    // --- Global Key Capture & Type-to-Edit ---
    document.addEventListener('keydown', (e) => {
        if (isCapturingKey && currentSelectedKeyIndex !== null) {
            e.preventDefault();
            e.stopPropagation();
            if (e.key === 'Escape' && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey) {
                // Allow Escape to bind ESC only if user double-presses? No, bind ESC cleanly!
            }
            const captured = window.browserEventToZmkKey(e);
            if (captured) {
                const cur = window.parseZmkBinding(getSelectedCode());
                const capParsed = window.parseZmkBinding(captured);
                if ((cur.behavior === '&mt' || cur.behavior === '&lt') && capParsed.behavior === '&kp') {
                    setSelectedKey(window.formatZmkBinding({ ...cur, keyParam: capParsed.keyParam, mods: capParsed.mods }));
                } else {
                    setSelectedKey(captured);
                }
                stopCaptureMode();
            }
            return;
        }

        if (!currentSelectedKeyElement) return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        if (e.key === 'Escape') {
            clearSelection();
            return;
        }
        if (e.key.length === 1 && keyEditorInput) {
            keyEditorInput.value = '';
            keyEditorInput.focus();
        }
    });

    // --- Combos View + Interactive Key Position Picker ---
    const combosList = document.getElementById('combosList');
    const addComboBtn = document.getElementById('addComboBtn');
    const comboPickerOverlay = document.getElementById('comboPickerOverlay');
    const comboPickerBoard = document.getElementById('comboPickerBoard');
    const closeComboPickerBtn = document.getElementById('closeComboPickerBtn');
    let pickingComboIndex = null;

    function openComboPicker(comboIdx) {
        pickingComboIndex = comboIdx;
        renderComboPickerBoard();
        comboPickerOverlay.style.display = 'flex';
    }

    function renderComboPickerBoard() {
        if (pickingComboIndex === null || !combos[pickingComboIndex]) return;
        const cb = combos[pickingComboIndex];
        const baseLayer = layers[layerNames[0]] || [];
        comboPickerBoard.innerHTML = '';
        const board = document.createElement('div');
        board.className = 'mini-board';

        physicalCoords.forEach((coord, idx) => {
            const k = document.createElement('div');
            k.className = 'mini-key' + (cb.key_positions.includes(idx) ? ' picked' : '');
            k.style.left = `${coord.x + 40}px`;
            k.style.top = `${coord.y + 56}px`;
            k.style.transform = `translate(-50%, -50%) rotate(${coord.r}deg)`;
            const disp = window.getKeycapDisplay(baseLayer[idx] || '&trans', layerNames);
            k.innerHTML = `<span style="font-size:0.55rem;opacity:0.65;">#${idx}</span><strong>${disp.main}</strong>`;
            k.addEventListener('click', () => {
                if (cb.key_positions.includes(idx)) {
                    cb.key_positions = cb.key_positions.filter(p => p !== idx);
                } else {
                    cb.key_positions = [...cb.key_positions, idx].sort((a, b) => a - b);
                }
                renderComboPickerBoard();
                renderCombosView();
            });
            board.appendChild(k);
        });
        comboPickerBoard.appendChild(board);
    }

    if (closeComboPickerBtn) {
        closeComboPickerBtn.addEventListener('click', () => {
            comboPickerOverlay.style.display = 'none';
            pickingComboIndex = null;
        });
    }

    function renderCombosView() {
        if (!combosList) return;
        combosList.innerHTML = '';
        updateDashboardStats();
        const baseLayer = layers[layerNames[0]] || [];

        if (combos.length === 0) {
            combosList.innerHTML = '<p style="color:var(--text-secondary);">No combos configured yet. Click "+ Add Combo" to create one.</p>';
            return;
        }

        combos.forEach((cb, idx) => {
            const card = document.createElement('div');
            card.className = 'item-card';

            const header = document.createElement('div');
            header.className = 'item-card-header';
            header.innerHTML = `<span class="item-card-title">${cb.name}</span>`;
            const del = document.createElement('button');
            del.className = 'danger-btn';
            del.textContent = 'Delete';
            del.addEventListener('click', () => {
                combos.splice(idx, 1);
                renderCombosView();
            });
            header.appendChild(del);
            card.appendChild(header);

            const fields = document.createElement('div');
            fields.className = 'inline-fields';

            const nameRow = document.createElement('div');
            nameRow.className = 'prop-row';
            nameRow.innerHTML = '<label>Combo ID</label>';
            const nameIn = document.createElement('input');
            nameIn.className = 'prop-input';
            nameIn.value = cb.name;
            nameIn.addEventListener('change', () => {
                const v = nameIn.value.trim().replace(/[^A-Za-z0-9_]/g, '_');
                if (v) { cb.name = v; renderCombosView(); }
            });
            nameRow.appendChild(nameIn);

            const bindRow = document.createElement('div');
            bindRow.className = 'prop-row';
            bindRow.innerHTML = '<label>ZMK Binding</label>';
            const bindIn = document.createElement('input');
            bindIn.className = 'prop-input';
            bindIn.value = cb.binding;
            bindIn.placeholder = '&kp ESC';
            bindIn.addEventListener('change', () => { cb.binding = bindIn.value.trim() || '&none'; });
            bindRow.appendChild(bindIn);

            const toRow = document.createElement('div');
            toRow.className = 'prop-row';
            toRow.innerHTML = '<label>Timeout (ms)</label>';
            const toIn = document.createElement('input');
            toIn.type = 'number';
            toIn.className = 'prop-input';
            toIn.value = cb.timeout_ms ?? 50;
            toIn.addEventListener('change', () => { cb.timeout_ms = Math.max(10, parseInt(toIn.value, 10) || 50); });
            toRow.appendChild(toIn);

            fields.append(nameRow, bindRow, toRow);
            card.appendChild(fields);

            const posWrap = document.createElement('div');
            posWrap.className = 'prop-row';
            posWrap.innerHTML = '<label>Trigger Key Positions</label>';
            const chips = document.createElement('div');
            chips.className = 'pos-chips';
            cb.key_positions.forEach(p => {
                const chip = document.createElement('span');
                chip.className = 'pos-chip';
                const lbl = window.getKeycapDisplay(baseLayer[p] || '&trans', layerNames).main;
                chip.textContent = `#${p} (${lbl})`;
                chips.appendChild(chip);
            });
            const pickBtn = document.createElement('button');
            pickBtn.className = 'secondary-btn';
            pickBtn.textContent = 'Pick Keys on Board';
            pickBtn.addEventListener('click', () => openComboPicker(idx));
            chips.appendChild(pickBtn);
            posWrap.appendChild(chips);
            card.appendChild(posWrap);

            combosList.appendChild(card);
        });
    }

    if (addComboBtn) {
        addComboBtn.addEventListener('click', () => {
            combos.push({
                name: `combo_${combos.length + 1}`,
                key_positions: [1, 2],
                binding: '&kp ESC',
                timeout_ms: 50,
                layers: []
            });
            renderCombosView();
        });
    }

    // --- Tap-Dance View ---
    const tapDancesList = document.getElementById('tapDancesList');
    const addTapDanceBtn = document.getElementById('addTapDanceBtn');

    function renderTapDancesView() {
        if (!tapDancesList) return;
        tapDancesList.innerHTML = '';
        updateDashboardStats();

        if (tapDances.length === 0) {
            tapDancesList.innerHTML = '<p style="color:var(--text-secondary);">No tap-dances configured yet. Click "+ Add Tap-Dance" to create one.</p>';
            return;
        }

        tapDances.forEach((td, idx) => {
            const card = document.createElement('div');
            card.className = 'item-card';

            const header = document.createElement('div');
            header.className = 'item-card-header';
            header.innerHTML = `<div><span class="item-card-title">${td.display_name || td.name}</span> <span class="item-card-code">&amp;${td.name}</span></div>`;
            const del = document.createElement('button');
            del.className = 'danger-btn';
            del.textContent = 'Delete';
            del.addEventListener('click', () => {
                tapDances.splice(idx, 1);
                renderTapDancesView();
                if (activePaletteTab === 'custom') renderPalette('custom');
            });
            header.appendChild(del);
            card.appendChild(header);

            const fields = document.createElement('div');
            fields.className = 'inline-fields';

            const idRow = document.createElement('div');
            idRow.className = 'prop-row';
            idRow.innerHTML = '<label>Behavior ID</label>';
            const idIn = document.createElement('input');
            idIn.className = 'prop-input';
            idIn.value = td.name;
            idIn.addEventListener('change', () => {
                const v = idIn.value.trim().replace(/[^A-Za-z0-9_]/g, '_');
                if (v) { td.name = v; renderTapDancesView(); if (activePaletteTab === 'custom') renderPalette('custom'); }
            });
            idRow.appendChild(idIn);

            const dispRow = document.createElement('div');
            dispRow.className = 'prop-row';
            dispRow.innerHTML = '<label>Display Name</label>';
            const dispIn = document.createElement('input');
            dispIn.className = 'prop-input';
            dispIn.value = td.display_name || td.name;
            dispIn.addEventListener('change', () => { td.display_name = dispIn.value.trim() || td.name; });
            dispRow.appendChild(dispIn);

            const termRow = document.createElement('div');
            termRow.className = 'prop-row';
            termRow.innerHTML = '<label>Tapping Term (ms)</label>';
            const termIn = document.createElement('input');
            termIn.type = 'number';
            termIn.className = 'prop-input';
            termIn.value = td.tapping_term_ms ?? 200;
            termIn.addEventListener('change', () => { td.tapping_term_ms = Math.max(50, parseInt(termIn.value, 10) || 200); });
            termRow.appendChild(termIn);

            fields.append(idRow, dispRow, termRow);
            card.appendChild(fields);

            const stepsWrap = document.createElement('div');
            stepsWrap.className = 'prop-row';
            stepsWrap.innerHTML = '<label>Tap Sequence (1st tap, 2nd tap, ...)</label>';
            const stepList = document.createElement('div');
            stepList.className = 'step-list';

            td.bindings.forEach((b, sIdx) => {
                const row = document.createElement('div');
                row.className = 'step-row';
                const num = document.createElement('span');
                num.style.cssText = 'font-size:0.78rem;color:var(--text-secondary);min-width:45px;';
                num.textContent = `Tap ${sIdx + 1}:`;
                const inp = document.createElement('input');
                inp.className = 'prop-input';
                inp.value = b;
                inp.addEventListener('change', () => { td.bindings[sIdx] = inp.value.trim() || '&none'; });
                row.append(num, inp);
                if (td.bindings.length > 2) {
                    const rm = document.createElement('button');
                    rm.className = 'danger-btn';
                    rm.textContent = '×';
                    rm.addEventListener('click', () => { td.bindings.splice(sIdx, 1); renderTapDancesView(); });
                    row.appendChild(rm);
                }
                stepList.appendChild(row);
            });

            const addStep = document.createElement('button');
            addStep.className = 'secondary-btn';
            addStep.style.alignSelf = 'flex-start';
            addStep.textContent = '+ Add Tap Step';
            addStep.addEventListener('click', () => { td.bindings.push('&kp A'); renderTapDancesView(); });
            stepsWrap.append(stepList, addStep);
            card.appendChild(stepsWrap);

            tapDancesList.appendChild(card);
        });
    }

    if (addTapDanceBtn) {
        addTapDanceBtn.addEventListener('click', () => {
            const nextNum = tapDances.length;
            tapDances.push({
                name: `td${nextNum}`,
                display_name: `Tap Dance ${nextNum}`,
                tapping_term_ms: 200,
                bindings: ['&kp LSHIFT', '&kp CAPS']
            });
            renderTapDancesView();
            if (activePaletteTab === 'custom') renderPalette('custom');
        });
    }

    // --- Macros View ---
    const macrosList = document.getElementById('macrosList');
    const addMacroBtn = document.getElementById('addMacroBtn');

    function renderMacrosView() {
        if (!macrosList) return;
        macrosList.innerHTML = '';
        updateDashboardStats();

        if (macros.length === 0) {
            macrosList.innerHTML = '<p style="color:var(--text-secondary);">No macros configured yet. Click "+ Add Macro" to create a keystroke sequence.</p>';
            return;
        }

        macros.forEach((mc, idx) => {
            const card = document.createElement('div');
            card.className = 'item-card';

            const header = document.createElement('div');
            header.className = 'item-card-header';
            header.innerHTML = `<div><span class="item-card-title">${mc.display_name || mc.name}</span> <span class="item-card-code">&amp;${mc.name}</span></div>`;
            const del = document.createElement('button');
            del.className = 'danger-btn';
            del.textContent = 'Delete';
            del.addEventListener('click', () => {
                macros.splice(idx, 1);
                renderMacrosView();
                if (activePaletteTab === 'custom') renderPalette('custom');
            });
            header.appendChild(del);
            card.appendChild(header);

            const fields = document.createElement('div');
            fields.className = 'inline-fields';

            const idRow = document.createElement('div');
            idRow.className = 'prop-row';
            idRow.innerHTML = '<label>Macro ID</label>';
            const idIn = document.createElement('input');
            idIn.className = 'prop-input';
            idIn.value = mc.name;
            idIn.addEventListener('change', () => {
                const v = idIn.value.trim().replace(/[^A-Za-z0-9_]/g, '_');
                if (v) { mc.name = v; renderMacrosView(); if (activePaletteTab === 'custom') renderPalette('custom'); }
            });
            idRow.appendChild(idIn);

            const waitRow = document.createElement('div');
            waitRow.className = 'prop-row';
            waitRow.innerHTML = '<label>Wait (ms)</label>';
            const waitIn = document.createElement('input');
            waitIn.type = 'number';
            waitIn.className = 'prop-input';
            waitIn.value = mc.wait_ms ?? 30;
            waitIn.addEventListener('change', () => { mc.wait_ms = Math.max(0, parseInt(waitIn.value, 10) || 0); });
            waitRow.appendChild(waitIn);

            const tapRow = document.createElement('div');
            tapRow.className = 'prop-row';
            tapRow.innerHTML = '<label>Tap (ms)</label>';
            const tapIn = document.createElement('input');
            tapIn.type = 'number';
            tapIn.className = 'prop-input';
            tapIn.value = mc.tap_ms ?? 30;
            tapIn.addEventListener('change', () => { mc.tap_ms = Math.max(0, parseInt(tapIn.value, 10) || 0); });
            tapRow.appendChild(tapIn);

            fields.append(idRow, waitRow, tapRow);
            card.appendChild(fields);

            const stepsWrap = document.createElement('div');
            stepsWrap.className = 'prop-row';
            stepsWrap.innerHTML = '<label>Binding Steps</label>';
            const stepList = document.createElement('div');
            stepList.className = 'step-list';

            mc.bindings.forEach((b, sIdx) => {
                const row = document.createElement('div');
                row.className = 'step-row';
                const num = document.createElement('span');
                num.style.cssText = 'font-size:0.78rem;color:var(--text-secondary);min-width:24px;';
                num.textContent = `${sIdx + 1}.`;
                const inp = document.createElement('input');
                inp.className = 'prop-input';
                inp.value = b;
                inp.addEventListener('change', () => { mc.bindings[sIdx] = inp.value.trim() || '&none'; });
                row.append(num, inp);
                if (mc.bindings.length > 1) {
                    const rm = document.createElement('button');
                    rm.className = 'danger-btn';
                    rm.textContent = '×';
                    rm.addEventListener('click', () => { mc.bindings.splice(sIdx, 1); renderMacrosView(); });
                    row.appendChild(rm);
                }
                stepList.appendChild(row);
            });

            const addStep = document.createElement('button');
            addStep.className = 'secondary-btn';
            addStep.style.alignSelf = 'flex-start';
            addStep.textContent = '+ Add Step';
            addStep.addEventListener('click', () => { mc.bindings.push('&kp A'); renderMacrosView(); });
            stepsWrap.append(stepList, addStep);
            card.appendChild(stepsWrap);

            macrosList.appendChild(card);
        });
    }

    if (addMacroBtn) {
        addMacroBtn.addEventListener('click', () => {
            const n = macros.length + 1;
            macros.push({
                name: `macro_${n}`,
                display_name: `Macro ${n}`,
                wait_ms: 30,
                tap_ms: 30,
                bindings: ['&kp H', '&kp I']
            });
            renderMacrosView();
            if (activePaletteTab === 'custom') renderPalette('custom');
        });
    }

    // --- Export / Compile / Transfer ---
    const exportBtn = document.getElementById('exportBtn');
    const compileBtn = document.getElementById('compileBtn');
    const logsOverlay = document.getElementById('logsOverlay');
    const closeLogsBtn = document.getElementById('closeLogsBtn');
    const buildOutput = document.getElementById('buildOutput');
    const transferBtn = document.getElementById('transferBtn');

    function getPayload() {
        return {
            layers,
            sensors,
            tap_dances: tapDances,
            macros,
            combos
        };
    }

    let serverAvailable = false;

    if (exportBtn) {
        exportBtn.addEventListener('click', async () => {
            const payload = getPayload();
            if (!serverAvailable) {
                // Cloud mode: download layout JSON
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'eyelash_corne_layout.json';
                a.click();
                URL.revokeObjectURL(url);
                return;
            }

            const originalText = exportBtn.textContent;
            exportBtn.textContent = 'Exporting...';
            exportBtn.disabled = true;
            exportBtn.style.opacity = '0.7';

            try {
                const res = await fetch('/api/export', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (res.ok) {
                    exportBtn.textContent = 'Success!';
                    exportBtn.style.background = 'var(--success)';
                } else {
                    const errText = await res.text();
                    console.error('Export failed:', errText);
                    alert('Export failed:\n' + errText);
                    exportBtn.textContent = 'Failed';
                    exportBtn.style.background = 'var(--error)';
                }
            } catch (e) {
                exportBtn.textContent = 'Error';
                exportBtn.style.background = 'var(--error)';
            }

            setTimeout(() => {
                exportBtn.textContent = originalText;
                exportBtn.disabled = false;
                exportBtn.style.opacity = '1';
                exportBtn.style.background = '';
            }, 2500);
        });
    }

    if (compileBtn) {
        compileBtn.addEventListener('click', async () => {
            logsOverlay.style.display = 'flex';
            buildOutput.textContent = 'Starting local build...\nPlease wait...\n\n';
            compileBtn.disabled = true;
            compileBtn.textContent = 'Compiling...';

            try {
                const res = await fetch('/api/compile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(getPayload())
                });
                if (!res.ok) throw new Error('Server error: ' + res.status);
                const data = await res.json();
                buildOutput.textContent += data.output;
                buildOutput.textContent += data.status === 'success'
                    ? '\n\n✅ BUILD COMPLETE! Check the firmware/ folder.'
                    : '\n\n❌ BUILD FAILED.';
            } catch (e) {
                buildOutput.textContent += "\n\nError connecting to local server. Make sure you are running './start_server.sh'.\n" + e.message;
            } finally {
                compileBtn.disabled = false;
                compileBtn.textContent = 'Compile Firmware';
            }
        });
    }

    if (closeLogsBtn) {
        closeLogsBtn.addEventListener('click', () => { logsOverlay.style.display = 'none'; });
    }

    let firmwareIsCompiled = false;
    let keyboardDrive = null;

    function applyServerStatus(data) {
        firmwareIsCompiled = data.compiled;
        keyboardDrive = data.drive;
        if (!transferBtn) return;
        if (firmwareIsCompiled && keyboardDrive) {
            transferBtn.disabled = false;
            transferBtn.style.opacity = '1';
            transferBtn.style.cursor = 'pointer';
            transferBtn.title = `Transfer to ${keyboardDrive}`;
        } else {
            transferBtn.disabled = true;
            transferBtn.style.opacity = '0.5';
            transferBtn.style.cursor = 'not-allowed';
            transferBtn.title = !firmwareIsCompiled ? 'Compile firmware first.' : 'Waiting for keyboard bootloader mode...';
        }
    }

    async function probeServer() {
        try {
            const res = await fetch('/api/status', { cache: 'no-store' });
            if (!res.ok) return false;
            applyServerStatus(await res.json());
            return true;
        } catch (e) {
            return false;
        }
    }

    serverAvailable = await probeServer();
    if (homeServerStatus) {
        homeServerStatus.textContent = serverAvailable ? 'Online 🟢' : 'Offline (Cloud) ☁️';
        homeServerStatus.style.color = serverAvailable ? '#10b981' : '#94a3b8';
    }
    if (!serverAvailable) {
        if (exportBtn) {
            exportBtn.textContent = 'Download JSON';
            exportBtn.title = 'Download layout JSON (local server offline)';
        }
        if (compileBtn) {
            compileBtn.disabled = true;
            compileBtn.title = 'Requires the local server (./start_server.sh)';
        }
    }

    if (transferBtn) {
        if (serverAvailable) setInterval(probeServer, 2000);
        transferBtn.addEventListener('click', async () => {
            logsOverlay.style.display = 'flex';
            buildOutput.textContent = 'Initiating firmware transfer to ' + keyboardDrive + '...\n';
            transferBtn.disabled = true;
            transferBtn.textContent = 'Transferring...';
            try {
                const res = await fetch('/api/transfer', { method: 'POST' });
                if (!res.ok) throw new Error('Server error: ' + res.status);
                const data = await res.json();
                buildOutput.textContent += data.output;
                buildOutput.textContent += data.status === 'success'
                    ? '\n\n✅ TRANSFER COMPLETE!\nThe keyboard will now automatically restart.'
                    : '\n\n❌ TRANSFER FAILED.';
            } catch (e) {
                buildOutput.textContent += '\n\nError transferring: ' + e.message;
            } finally {
                transferBtn.textContent = 'Transfer Firmware';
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
        if (e.target.closest('.key') || e.target.closest('button') || e.target.closest('input')) return;
        isPanning = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        keyboardView.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isPanning) return;
        panX = Math.max(-800, Math.min(800, e.clientX - startX));
        panY = Math.max(-600, Math.min(600, e.clientY - startY));
        updateTransform();
    });

    window.addEventListener('mouseup', () => {
        isPanning = false;
        keyboardView.style.cursor = 'grab';
    });

    keyboardView.addEventListener('wheel', (e) => {
        e.preventDefault();
        scale = Math.max(0.3, Math.min(2.5, scale - e.deltaY * 0.0015));
        updateTransform();
    }, { passive: false });

    updateTransform();
});
