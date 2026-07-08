const zmkKeycodes = [
    // --- Alphas ---
    { id: 'kp_a', code: '&kp A', label: 'A', desc: 'Letter A', category: 'alpha' },
    { id: 'kp_b', code: '&kp B', label: 'B', desc: 'Letter B', category: 'alpha' },
    { id: 'kp_c', code: '&kp C', label: 'C', desc: 'Letter C', category: 'alpha' },
    { id: 'kp_d', code: '&kp D', label: 'D', desc: 'Letter D', category: 'alpha' },
    { id: 'kp_e', code: '&kp E', label: 'E', desc: 'Letter E', category: 'alpha' },
    { id: 'kp_f', code: '&kp F', label: 'F', desc: 'Letter F', category: 'alpha' },
    { id: 'kp_g', code: '&kp G', label: 'G', desc: 'Letter G', category: 'alpha' },
    { id: 'kp_h', code: '&kp H', label: 'H', desc: 'Letter H', category: 'alpha' },
    { id: 'kp_i', code: '&kp I', label: 'I', desc: 'Letter I', category: 'alpha' },
    { id: 'kp_j', code: '&kp J', label: 'J', desc: 'Letter J', category: 'alpha' },
    { id: 'kp_k', code: '&kp K', label: 'K', desc: 'Letter K', category: 'alpha' },
    { id: 'kp_l', code: '&kp L', label: 'L', desc: 'Letter L', category: 'alpha' },
    { id: 'kp_m', code: '&kp M', label: 'M', desc: 'Letter M', category: 'alpha' },
    { id: 'kp_n', code: '&kp N', label: 'N', desc: 'Letter N', category: 'alpha' },
    { id: 'kp_o', code: '&kp O', label: 'O', desc: 'Letter O', category: 'alpha' },
    { id: 'kp_p', code: '&kp P', label: 'P', desc: 'Letter P', category: 'alpha' },
    { id: 'kp_q', code: '&kp Q', label: 'Q', desc: 'Letter Q', category: 'alpha' },
    { id: 'kp_r', code: '&kp R', label: 'R', desc: 'Letter R', category: 'alpha' },
    { id: 'kp_s', code: '&kp S', label: 'S', desc: 'Letter S', category: 'alpha' },
    { id: 'kp_t', code: '&kp T', label: 'T', desc: 'Letter T', category: 'alpha' },
    { id: 'kp_u', code: '&kp U', label: 'U', desc: 'Letter U', category: 'alpha' },
    { id: 'kp_v', code: '&kp V', label: 'V', desc: 'Letter V', category: 'alpha' },
    { id: 'kp_w', code: '&kp W', label: 'W', desc: 'Letter W', category: 'alpha' },
    { id: 'kp_x', code: '&kp X', label: 'X', desc: 'Letter X', category: 'alpha' },
    { id: 'kp_y', code: '&kp Y', label: 'Y', desc: 'Letter Y', category: 'alpha' },
    { id: 'kp_z', code: '&kp Z', label: 'Z', desc: 'Letter Z', category: 'alpha' },

    // --- Numbers ---
    { id: 'kp_n1', code: '&kp N1', label: '1', desc: 'Number 1 / Exclamation', category: 'number' },
    { id: 'kp_n2', code: '&kp N2', label: '2', desc: 'Number 2 / At', category: 'number' },
    { id: 'kp_n3', code: '&kp N3', label: '3', desc: 'Number 3 / Hash', category: 'number' },
    { id: 'kp_n4', code: '&kp N4', label: '4', desc: 'Number 4 / Dollar', category: 'number' },
    { id: 'kp_n5', code: '&kp N5', label: '5', desc: 'Number 5 / Percent', category: 'number' },
    { id: 'kp_n6', code: '&kp N6', label: '6', desc: 'Number 6 / Caret', category: 'number' },
    { id: 'kp_n7', code: '&kp N7', label: '7', desc: 'Number 7 / Ampersand', category: 'number' },
    { id: 'kp_n8', code: '&kp N8', label: '8', desc: 'Number 8 / Asterisk', category: 'number' },
    { id: 'kp_n9', code: '&kp N9', label: '9', desc: 'Number 9 / Left Parenthesis', category: 'number' },
    { id: 'kp_n0', code: '&kp N0', label: '0', desc: 'Number 0 / Right Parenthesis', category: 'number' },

    // --- Symbols ---
    { id: 'kp_minus', code: '&kp MINUS', label: '-', desc: 'Minus / Underscore', category: 'symbol' },
    { id: 'kp_equal', code: '&kp EQUAL', label: '=', desc: 'Equal / Plus', category: 'symbol' },
    { id: 'kp_lbkt', code: '&kp LBKT', label: '[', desc: 'Left Bracket / Brace', category: 'symbol' },
    { id: 'kp_rbkt', code: '&kp RBKT', label: ']', desc: 'Right Bracket / Brace', category: 'symbol' },
    { id: 'kp_bslh', code: '&kp BSLH', label: '\\', desc: 'Backslash / Pipe', category: 'symbol' },
    { id: 'kp_semi', code: '&kp SEMI', label: ';', desc: 'Semicolon / Colon', category: 'symbol' },
    { id: 'kp_sqt', code: '&kp SQT', label: "'", desc: 'Single Quote / Double Quote', category: 'symbol' },
    { id: 'kp_grave', code: '&kp GRAVE', label: '`', desc: 'Grave / Tilde', category: 'symbol' },
    { id: 'kp_comma', code: '&kp COMMA', label: ',', desc: 'Comma / Less Than', category: 'symbol' },
    { id: 'kp_dot', code: '&kp DOT', label: '.', desc: 'Period / Greater Than', category: 'symbol' },
    { id: 'kp_fslh', code: '&kp FSLH', label: '/', desc: 'Slash / Question Mark', category: 'symbol' },

    // --- Shifted Symbols (For Convenience) ---
    { id: 'kp_excl', code: '&kp EXCL', label: '!', desc: 'Exclamation', category: 'symbol' },
    { id: 'kp_at', code: '&kp AT', label: '@', desc: 'At Sign', category: 'symbol' },
    { id: 'kp_hash', code: '&kp HASH', label: '#', desc: 'Hash', category: 'symbol' },
    { id: 'kp_dllr', code: '&kp DLLR', label: '$', desc: 'Dollar', category: 'symbol' },
    { id: 'kp_prcnt', code: '&kp PRCNT', label: '%', desc: 'Percent', category: 'symbol' },
    { id: 'kp_caret', code: '&kp CARET', label: '^', desc: 'Caret', category: 'symbol' },
    { id: 'kp_amps', code: '&kp AMPS', label: '&', desc: 'Ampersand', category: 'symbol' },
    { id: 'kp_astrk', code: '&kp ASTRK', label: '*', desc: 'Asterisk', category: 'symbol' },
    { id: 'kp_lpar', code: '&kp LPAR', label: '(', desc: 'Left Parenthesis', category: 'symbol' },
    { id: 'kp_rpar', code: '&kp RPAR', label: ')', desc: 'Right Parenthesis', category: 'symbol' },
    { id: 'kp_under', code: '&kp UNDER', label: '_', desc: 'Underscore', category: 'symbol' },
    { id: 'kp_plus', code: '&kp PLUS', label: '+', desc: 'Plus', category: 'symbol' },
    { id: 'kp_lbrc', code: '&kp LBRC', label: '{', desc: 'Left Brace', category: 'symbol' },
    { id: 'kp_rbrc', code: '&kp RBRC', label: '}', desc: 'Right Brace', category: 'symbol' },
    { id: 'kp_pipe', code: '&kp PIPE', label: '|', desc: 'Pipe', category: 'symbol' },
    { id: 'kp_tilde', code: '&kp TILDE', label: '~', desc: 'Tilde', category: 'symbol' },

    // --- Controls & Modifiers ---
    { id: 'kp_esc', code: '&kp ESC', label: 'ESC', desc: 'Escape', category: 'control' },
    { id: 'kp_tab', code: '&kp TAB', label: 'TAB', desc: 'Tab', category: 'control' },
    { id: 'kp_ret', code: '&kp RET', label: 'ENTER', desc: 'Return / Enter', category: 'control' },
    { id: 'kp_enter', code: '&kp ENTER', label: 'ENTER', desc: 'Return / Enter', category: 'control' },
    { id: 'kp_space', code: '&kp SPACE', label: 'SPACE', desc: 'Spacebar', category: 'control' },
    { id: 'kp_bspc', code: '&kp BSPC', label: 'BACKSPACE', desc: 'Backspace', category: 'control' },
    { id: 'kp_del', code: '&kp DEL', label: 'DEL', desc: 'Delete', category: 'control' },
    { id: 'kp_lctrl', code: '&kp LCTRL', label: 'LCTRL', desc: 'Left Control', category: 'modifier' },
    { id: 'kp_rctrl', code: '&kp RCTRL', label: 'RCTRL', desc: 'Right Control', category: 'modifier' },
    { id: 'kp_lshift', code: '&kp LSHIFT', label: 'LSHIFT', desc: 'Left Shift', category: 'modifier' },
    { id: 'kp_rshift', code: '&kp RSHIFT', label: 'RSHIFT', desc: 'Right Shift', category: 'modifier' },
    { id: 'kp_lalt', code: '&kp LALT', label: 'LALT', desc: 'Left Alt', category: 'modifier' },
    { id: 'kp_ralt', code: '&kp RALT', label: 'RALT', desc: 'Right Alt', category: 'modifier' },
    { id: 'kp_lgui', code: '&kp LGUI', label: 'LGUI', desc: 'Left GUI / Win / Cmd', category: 'modifier' },
    { id: 'kp_rgui', code: '&kp RGUI', label: 'RGUI', desc: 'Right GUI / Win / Cmd', category: 'modifier' },
    { id: 'kp_caps', code: '&kp CAPS', label: 'CAPS', desc: 'Caps Lock', category: 'control' },
    { id: 'kp_printscreen', code: '&kp PRINTSCREEN', label: 'PRTSCN', desc: 'Print Screen', category: 'control' },
    { id: 'kp_scrolllock', code: '&kp SCROLLLOCK', label: 'SCRLK', desc: 'Scroll Lock', category: 'control' },
    { id: 'kp_pause_break', code: '&kp PAUSE_BREAK', label: 'PAUSE', desc: 'Pause / Break', category: 'control' },
    { id: 'kp_ins', code: '&kp INS', label: 'INS', desc: 'Insert', category: 'control' },
    { id: 'kp_home', code: '&kp HOME', label: 'HOME', desc: 'Home', category: 'nav' },
    { id: 'kp_end', code: '&kp END', label: 'END', desc: 'End', category: 'nav' },
    { id: 'kp_pg_up', code: '&kp PG_UP', label: 'PG UP', desc: 'Page Up', category: 'nav' },
    { id: 'kp_pg_dn', code: '&kp PG_DN', label: 'PG DN', desc: 'Page Down', category: 'nav' },
    { id: 'kp_up', code: '&kp UP', label: 'UP', desc: 'Up Arrow', category: 'nav' },
    { id: 'kp_down', code: '&kp DOWN', label: 'DOWN', desc: 'Down Arrow', category: 'nav' },
    { id: 'kp_left', code: '&kp LEFT', label: 'LEFT', desc: 'Left Arrow', category: 'nav' },
    { id: 'kp_right', code: '&kp RIGHT', label: 'RIGHT', desc: 'Right Arrow', category: 'nav' },

    // --- Function Keys ---
    { id: 'kp_f1', code: '&kp F1', label: 'F1', desc: 'F1', category: 'fkey' },
    { id: 'kp_f2', code: '&kp F2', label: 'F2', desc: 'F2', category: 'fkey' },
    { id: 'kp_f3', code: '&kp F3', label: 'F3', desc: 'F3', category: 'fkey' },
    { id: 'kp_f4', code: '&kp F4', label: 'F4', desc: 'F4', category: 'fkey' },
    { id: 'kp_f5', code: '&kp F5', label: 'F5', desc: 'F5', category: 'fkey' },
    { id: 'kp_f6', code: '&kp F6', label: 'F6', desc: 'F6', category: 'fkey' },
    { id: 'kp_f7', code: '&kp F7', label: 'F7', desc: 'F7', category: 'fkey' },
    { id: 'kp_f8', code: '&kp F8', label: 'F8', desc: 'F8', category: 'fkey' },
    { id: 'kp_f9', code: '&kp F9', label: 'F9', desc: 'F9', category: 'fkey' },
    { id: 'kp_f10', code: '&kp F10', label: 'F10', desc: 'F10', category: 'fkey' },
    { id: 'kp_f11', code: '&kp F11', label: 'F11', desc: 'F11', category: 'fkey' },
    { id: 'kp_f12', code: '&kp F12', label: 'F12', desc: 'F12', category: 'fkey' },

    // --- Media & Mouse ---
    { id: 'kp_c_mute', code: '&kp C_MUTE', label: 'MUTE', desc: 'Volume Mute', category: 'media' },
    { id: 'kp_c_vol_up', code: '&kp C_VOL_UP', label: 'VOL+', desc: 'Volume Up', category: 'media' },
    { id: 'kp_c_vol_dn', code: '&kp C_VOL_DN', label: 'VOL-', desc: 'Volume Down', category: 'media' },
    { id: 'kp_c_next', code: '&kp C_NEXT', label: 'NEXT', desc: 'Media Next Track', category: 'media' },
    { id: 'kp_c_prev', code: '&kp C_PREV', label: 'PREV', desc: 'Media Prev Track', category: 'media' },
    { id: 'kp_c_pp', code: '&kp C_PP', label: 'PLAY', desc: 'Media Play/Pause', category: 'media' },
    { id: 'kp_c_stop', code: '&kp C_STOP', label: 'STOP', desc: 'Media Stop', category: 'media' },
    { id: 'kp_c_bri_up', code: '&kp C_BRI_UP', label: 'BRI+', desc: 'Brightness Up', category: 'media' },
    { id: 'kp_c_bri_dn', code: '&kp C_BRI_DN', label: 'BRI-', desc: 'Brightness Down', category: 'media' },
    { id: 'mkp_lclk', code: '&mkp LCLK', label: 'LCLK', desc: 'Mouse Left Click', category: 'mouse' },
    { id: 'mkp_rclk', code: '&mkp RCLK', label: 'RCLK', desc: 'Mouse Right Click', category: 'mouse' },
    { id: 'mkp_mclk', code: '&mkp MCLK', label: 'MCLK', desc: 'Mouse Middle Click', category: 'mouse' },
    { id: 'mkp_mb4', code: '&mkp MB4', label: 'MB4', desc: 'Mouse Button 4 (Back)', category: 'mouse' },
    { id: 'mkp_mb5', code: '&mkp MB5', label: 'MB5', desc: 'Mouse Button 5 (Forward)', category: 'mouse' },

    // --- Hardware & System ---
    { id: 'bt_bt_clr', code: '&bt BT_CLR', label: 'BT CLR', desc: 'Clear Active Bluetooth Profile', category: 'hardware' },
    { id: 'bt_bt_clr_all', code: '&bt BT_CLR_ALL', label: 'BT CLR ALL', desc: 'Clear All Bluetooth Profiles', category: 'hardware' },
    { id: 'bt_bt_sel_0', code: '&bt BT_SEL 0', label: 'BT 0', desc: 'Bluetooth Profile 0', category: 'hardware' },
    { id: 'bt_bt_sel_1', code: '&bt BT_SEL 1', label: 'BT 1', desc: 'Bluetooth Profile 1', category: 'hardware' },
    { id: 'bt_bt_sel_2', code: '&bt BT_SEL 2', label: 'BT 2', desc: 'Bluetooth Profile 2', category: 'hardware' },
    { id: 'bt_bt_sel_3', code: '&bt BT_SEL 3', label: 'BT 3', desc: 'Bluetooth Profile 3', category: 'hardware' },
    { id: 'rgb_ug_rgb_on', code: '&rgb_ug RGB_ON', label: 'RGB ON', desc: 'RGB Underglow On', category: 'hardware' },
    { id: 'rgb_ug_rgb_off', code: '&rgb_ug RGB_OFF', label: 'RGB OFF', desc: 'RGB Underglow Off', category: 'hardware' },
    { id: 'rgb_ug_rgb_eff', code: '&rgb_ug RGB_EFF', label: 'RGB EFF', desc: 'RGB Next Effect', category: 'hardware' },
    { id: 'rgb_ug_rgb_efr', code: '&rgb_ug RGB_EFR', label: 'RGB EFR', desc: 'RGB Previous Effect', category: 'hardware' },
    { id: 'rgb_ug_rgb_spi', code: '&rgb_ug RGB_SPI', label: 'RGB SPI', desc: 'RGB Speed Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_bri', code: '&rgb_ug RGB_BRI', label: 'RGB BRI', desc: 'RGB Brightness Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_brd', code: '&rgb_ug RGB_BRD', label: 'RGB BRD', desc: 'RGB Brightness Decrease', category: 'hardware' },
    { id: 'out_out_usb', code: '&out OUT_USB', label: 'OUT USB', desc: 'Output USB', category: 'hardware' },
    { id: 'out_out_ble', code: '&out OUT_BLE', label: 'OUT BLE', desc: 'Output Bluetooth', category: 'hardware' },
    { id: 'bootloader', code: '&bootloader', label: 'BOOT', desc: 'Reset to Bootloader', category: 'hardware' },
    { id: 'sys_reset', code: '&sys_reset', label: 'RESET', desc: 'System Reset', category: 'hardware' },
    { id: 'studio_unlock', code: '&studio_unlock', label: 'UNLOCK', desc: 'ZMK Studio Unlock', category: 'hardware' },
    { id: 'soft_off', code: '&soft_off', label: 'OFF', desc: 'Soft Off', category: 'hardware' },

    // --- Layers & Meta ---
    { id: 'trans', code: '&trans', label: 'TRANS', desc: 'Transparent (Pass-through)', category: 'layer' },
    { id: 'none', code: '&none', label: 'NONE', desc: 'None (No Action)', category: 'layer' },
    { id: 'mo_1', code: '&mo 1', label: 'MO 1', desc: 'Momentary Layer 1', category: 'layer' },
    { id: 'mo_2', code: '&mo 2', label: 'MO 2', desc: 'Momentary Layer 2', category: 'layer' },
    { id: 'mo_3', code: '&mo 3', label: 'MO 3', desc: 'Momentary Layer 3', category: 'layer' },
    { id: 'lt_1_space', code: '&lt 1 SPACE', label: 'LT 1 SPACE', desc: 'Layer 1 / Space', category: 'layer' },
    { id: 'lt_2_space', code: '&lt 2 SPACE', label: 'LT 2 SPACE', desc: 'Layer 2 / Space', category: 'layer' },
    { id: 'lt_3_space', code: '&lt 3 SPACE', label: 'LT 3 SPACE', desc: 'Layer 3 / Space', category: 'layer' },
    { id: 'lt_3_enter', code: '&lt 3 ENTER', label: 'LT 3 ENTER', desc: 'Layer 3 / Enter', category: 'layer' },
    { id: 'td0', code: '&td0', label: 'TD0', desc: 'Tap Dance 0', category: 'layer' }
];

// Helper to find a keycode description
function getZmkDescription(code) {
    if (!code) return "Unknown Keycode";
    const exact = zmkKeycodes.find(k => k.code === code);
    if (exact) return exact.desc;
    
    // Fuzzy matching for arguments like &mo X or &lt X Y
    if (code.startsWith('&mo ')) {
        const layer = code.split(' ')[1];
        return "Momentary Layer " + layer;
    }
    if (code.startsWith('&lt ')) {
        const parts = code.split(' ');
        if (parts.length >= 3) {
            return "Layer " + parts[1] + " / " + parts.slice(2).join(' ');
        }
    }
    if (code.startsWith('&kp ')) {
        const param = code.substring(4);
        const match = zmkKeycodes.find(k => k.code === param);
        return match ? match.desc : "Key Press: " + param;
    }
    return "Custom Behavior";
}

// Helper to fuzzy search keycodes
function searchKeycodes(query) {
    query = query.toLowerCase();
    return zmkKeycodes.filter(k => 
        k.code.toLowerCase().includes(query) || 
        k.desc.toLowerCase().includes(query) || 
        k.label.toLowerCase().includes(query)
    );
}

// Export for usage if in module environment, otherwise global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { zmkKeycodes, getZmkDescription, searchKeycodes };
} else if (typeof window !== 'undefined') {
    window.zmkKeycodes = zmkKeycodes;
    window.getZmkDescription = getZmkDescription;
    window.searchKeycodes = searchKeycodes;
}
