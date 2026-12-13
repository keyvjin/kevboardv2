// Complete ZMK v0.3.0 Keycode & Behavior Library for Eyelash Corne

const zmkAliases = {
    'GUI': 'LGUI', 'LCMD': 'LGUI', 'LWIN': 'LGUI', 'LMETA': 'LGUI', 'LEFT_GUI': 'LGUI', 'LEFT_COMMAND': 'LGUI', 'LEFT_WIN': 'LGUI', 'LEFT_META': 'LGUI',
    'RCMD': 'RGUI', 'RWIN': 'RGUI', 'RMETA': 'RGUI', 'RIGHT_GUI': 'RGUI', 'RIGHT_COMMAND': 'RGUI', 'RIGHT_WIN': 'RGUI', 'RIGHT_META': 'RGUI',
    'LSHFT': 'LSHIFT', 'LEFT_SHIFT': 'LSHIFT',
    'RSHFT': 'RSHIFT', 'RIGHT_SHIFT': 'RSHIFT',
    'LCTL': 'LCTRL', 'LEFT_CONTROL': 'LCTRL',
    'RCTL': 'RCTRL', 'RIGHT_CONTROL': 'RCTRL',
    'LEFT_ALT': 'LALT', 'LOPT': 'LALT',
    'RIGHT_ALT': 'RALT', 'ROPT': 'RALT',
    'RET': 'ENTER', 'RETURN': 'ENTER',
    'ESCAPE': 'ESC',
    'BACKSPACE': 'BSPC',
    'DELETE': 'DEL',
    'INSERT': 'INS',
    'CAPSLOCK': 'CAPS', 'CLCK': 'CAPS',
    'PSCRN': 'PRINTSCREEN',
    'SLCK': 'SCROLLLOCK',
    'UP_ARROW': 'UP', 'DOWN_ARROW': 'DOWN', 'LEFT_ARROW': 'LEFT', 'RIGHT_ARROW': 'RIGHT',
    'PAGE_UP': 'PG_UP', 'PAGE_DOWN': 'PG_DN',
    'C_VOLUME_UP': 'C_VOL_UP', 'C_VOLUME_DOWN': 'C_VOL_DN',
    'C_PLAY_PAUSE': 'C_PP', 'C_MUTE': 'C_MUTE',
    'NUMBER_0': 'N0', 'NUMBER_1': 'N1', 'NUMBER_2': 'N2', 'NUMBER_3': 'N3', 'NUMBER_4': 'N4',
    'NUMBER_5': 'N5', 'NUMBER_6': 'N6', 'NUMBER_7': 'N7', 'NUMBER_8': 'N8', 'NUMBER_9': 'N9',
    'EXCLAMATION': 'EXCL', 'AT_SIGN': 'AT', 'POUND': 'HASH', 'DOLLAR': 'DLLR', 'PERCENT': 'PRCNT',
    'AMPERSAND': 'AMPS', 'ASTERISK': 'ASTRK', 'STAR': 'ASTRK',
    'LEFT_PARENTHESIS': 'LPAR', 'RIGHT_PARENTHESIS': 'RPAR',
    'LEFT_BRACKET': 'LBKT', 'RIGHT_BRACKET': 'RBKT',
    'LEFT_BRACE': 'LBRC', 'RIGHT_BRACE': 'RBRC',
    'BACKSLASH': 'BSLH', 'SLASH': 'FSLH', 'SEMICOLON': 'SEMI', 'SINGLE_QUOTE': 'SQT',
    'DOUBLE_QUOTES': 'DQT', 'UNDERSCORE': 'UNDER', 'PERIOD': 'DOT', 'QUESTION': 'QMARK',
    'LESS_THAN': 'LT', 'GREATER_THAN': 'GT', 'APOS': 'SQT'
};

function normalizeKeyParam(param) {
    if (!param) return '';
    const upper = param.trim().toUpperCase();
    return zmkAliases[upper] || upper;
}

const zmkKeycodes = [
    // --- Alphas ---
    { id: 'kp_a', code: '&kp A', param: 'A', label: 'A', desc: 'Letter A', category: 'alpha' },
    { id: 'kp_b', code: '&kp B', param: 'B', label: 'B', desc: 'Letter B', category: 'alpha' },
    { id: 'kp_c', code: '&kp C', param: 'C', label: 'C', desc: 'Letter C', category: 'alpha' },
    { id: 'kp_d', code: '&kp D', param: 'D', label: 'D', desc: 'Letter D', category: 'alpha' },
    { id: 'kp_e', code: '&kp E', param: 'E', label: 'E', desc: 'Letter E', category: 'alpha' },
    { id: 'kp_f', code: '&kp F', param: 'F', label: 'F', desc: 'Letter F', category: 'alpha' },
    { id: 'kp_g', code: '&kp G', param: 'G', label: 'G', desc: 'Letter G', category: 'alpha' },
    { id: 'kp_h', code: '&kp H', param: 'H', label: 'H', desc: 'Letter H', category: 'alpha' },
    { id: 'kp_i', code: '&kp I', param: 'I', label: 'I', desc: 'Letter I', category: 'alpha' },
    { id: 'kp_j', code: '&kp J', param: 'J', label: 'J', desc: 'Letter J', category: 'alpha' },
    { id: 'kp_k', code: '&kp K', param: 'K', label: 'K', desc: 'Letter K', category: 'alpha' },
    { id: 'kp_l', code: '&kp L', param: 'L', label: 'L', desc: 'Letter L', category: 'alpha' },
    { id: 'kp_m', code: '&kp M', param: 'M', label: 'M', desc: 'Letter M', category: 'alpha' },
    { id: 'kp_n', code: '&kp N', param: 'N', label: 'N', desc: 'Letter N', category: 'alpha' },
    { id: 'kp_o', code: '&kp O', param: 'O', label: 'O', desc: 'Letter O', category: 'alpha' },
    { id: 'kp_p', code: '&kp P', param: 'P', label: 'P', desc: 'Letter P', category: 'alpha' },
    { id: 'kp_q', code: '&kp Q', param: 'Q', label: 'Q', desc: 'Letter Q', category: 'alpha' },
    { id: 'kp_r', code: '&kp R', param: 'R', label: 'R', desc: 'Letter R', category: 'alpha' },
    { id: 'kp_s', code: '&kp S', param: 'S', label: 'S', desc: 'Letter S', category: 'alpha' },
    { id: 'kp_t', code: '&kp T', param: 'T', label: 'T', desc: 'Letter T', category: 'alpha' },
    { id: 'kp_u', code: '&kp U', param: 'U', label: 'U', desc: 'Letter U', category: 'alpha' },
    { id: 'kp_v', code: '&kp V', param: 'V', label: 'V', desc: 'Letter V', category: 'alpha' },
    { id: 'kp_w', code: '&kp W', param: 'W', label: 'W', desc: 'Letter W', category: 'alpha' },
    { id: 'kp_x', code: '&kp X', param: 'X', label: 'X', desc: 'Letter X', category: 'alpha' },
    { id: 'kp_y', code: '&kp Y', param: 'Y', label: 'Y', desc: 'Letter Y', category: 'alpha' },
    { id: 'kp_z', code: '&kp Z', param: 'Z', label: 'Z', desc: 'Letter Z', category: 'alpha' },

    // --- Numbers ---
    { id: 'kp_n1', code: '&kp N1', param: 'N1', label: '1', desc: 'Number 1 / !', category: 'number' },
    { id: 'kp_n2', code: '&kp N2', param: 'N2', label: '2', desc: 'Number 2 / @', category: 'number' },
    { id: 'kp_n3', code: '&kp N3', param: 'N3', label: '3', desc: 'Number 3 / #', category: 'number' },
    { id: 'kp_n4', code: '&kp N4', param: 'N4', label: '4', desc: 'Number 4 / $', category: 'number' },
    { id: 'kp_n5', code: '&kp N5', param: 'N5', label: '5', desc: 'Number 5 / %', category: 'number' },
    { id: 'kp_n6', code: '&kp N6', param: 'N6', label: '6', desc: 'Number 6 / ^', category: 'number' },
    { id: 'kp_n7', code: '&kp N7', param: 'N7', label: '7', desc: 'Number 7 / &', category: 'number' },
    { id: 'kp_n8', code: '&kp N8', param: 'N8', label: '8', desc: 'Number 8 / *', category: 'number' },
    { id: 'kp_n9', code: '&kp N9', param: 'N9', label: '9', desc: 'Number 9 / (', category: 'number' },
    { id: 'kp_n0', code: '&kp N0', param: 'N0', label: '0', desc: 'Number 0 / )', category: 'number' },

    // --- Symbols (Unshifted) ---
    { id: 'kp_minus', code: '&kp MINUS', param: 'MINUS', label: '-', desc: 'Minus / Underscore', category: 'symbol' },
    { id: 'kp_equal', code: '&kp EQUAL', param: 'EQUAL', label: '=', desc: 'Equal / Plus', category: 'symbol' },
    { id: 'kp_lbkt', code: '&kp LBKT', param: 'LBKT', label: '[', desc: 'Left Bracket / Brace', category: 'symbol' },
    { id: 'kp_rbkt', code: '&kp RBKT', param: 'RBKT', label: ']', desc: 'Right Bracket / Brace', category: 'symbol' },
    { id: 'kp_bslh', code: '&kp BSLH', param: 'BSLH', label: '\\', desc: 'Backslash / Pipe', category: 'symbol' },
    { id: 'kp_semi', code: '&kp SEMI', param: 'SEMI', label: ';', desc: 'Semicolon / Colon', category: 'symbol' },
    { id: 'kp_sqt', code: '&kp SQT', param: 'SQT', label: "'", desc: 'Single Quote / Double Quote', category: 'symbol' },
    { id: 'kp_grave', code: '&kp GRAVE', param: 'GRAVE', label: '`', desc: 'Grave / Tilde', category: 'symbol' },
    { id: 'kp_comma', code: '&kp COMMA', param: 'COMMA', label: ',', desc: 'Comma / Less Than', category: 'symbol' },
    { id: 'kp_dot', code: '&kp DOT', param: 'DOT', label: '.', desc: 'Period / Greater Than', category: 'symbol' },
    { id: 'kp_fslh', code: '&kp FSLH', param: 'FSLH', label: '/', desc: 'Slash / Question Mark', category: 'symbol' },
    { id: 'kp_non_us_bslh', code: '&kp NON_US_BSLH', param: 'NON_US_BSLH', label: 'ISO\\', desc: 'Non-US Backslash / Pipe', category: 'symbol' },
    { id: 'kp_non_us_hash', code: '&kp NON_US_HASH', param: 'NON_US_HASH', label: 'ISO#', desc: 'Non-US Hash / Tilde', category: 'symbol' },

    // --- Symbols (Shifted) ---
    { id: 'kp_excl', code: '&kp EXCL', param: 'EXCL', label: '!', desc: 'Exclamation Mark', category: 'symbol' },
    { id: 'kp_at', code: '&kp AT', param: 'AT', label: '@', desc: 'At Sign', category: 'symbol' },
    { id: 'kp_hash', code: '&kp HASH', param: 'HASH', label: '#', desc: 'Hash / Pound', category: 'symbol' },
    { id: 'kp_dllr', code: '&kp DLLR', param: 'DLLR', label: '$', desc: 'Dollar Sign', category: 'symbol' },
    { id: 'kp_prcnt', code: '&kp PRCNT', param: 'PRCNT', label: '%', desc: 'Percent Sign', category: 'symbol' },
    { id: 'kp_caret', code: '&kp CARET', param: 'CARET', label: '^', desc: 'Caret', category: 'symbol' },
    { id: 'kp_amps', code: '&kp AMPS', param: 'AMPS', label: '&', desc: 'Ampersand', category: 'symbol' },
    { id: 'kp_astrk', code: '&kp ASTRK', param: 'ASTRK', label: '*', desc: 'Asterisk', category: 'symbol' },
    { id: 'kp_lpar', code: '&kp LPAR', param: 'LPAR', label: '(', desc: 'Left Parenthesis', category: 'symbol' },
    { id: 'kp_rpar', code: '&kp RPAR', param: 'RPAR', label: ')', desc: 'Right Parenthesis', category: 'symbol' },
    { id: 'kp_under', code: '&kp UNDER', param: 'UNDER', label: '_', desc: 'Underscore', category: 'symbol' },
    { id: 'kp_plus', code: '&kp PLUS', param: 'PLUS', label: '+', desc: 'Plus', category: 'symbol' },
    { id: 'kp_lbrc', code: '&kp LBRC', param: 'LBRC', label: '{', desc: 'Left Brace', category: 'symbol' },
    { id: 'kp_rbrc', code: '&kp RBRC', param: 'RBRC', label: '}', desc: 'Right Brace', category: 'symbol' },
    { id: 'kp_pipe', code: '&kp PIPE', param: 'PIPE', label: '|', desc: 'Pipe', category: 'symbol' },
    { id: 'kp_tilde', code: '&kp TILDE', param: 'TILDE', label: '~', desc: 'Tilde', category: 'symbol' },
    { id: 'kp_colon', code: '&kp COLON', param: 'COLON', label: ':', desc: 'Colon', category: 'symbol' },
    { id: 'kp_dqt', code: '&kp DQT', param: 'DQT', label: '"', desc: 'Double Quote', category: 'symbol' },
    { id: 'kp_lt', code: '&kp LT', param: 'LT', label: '<', desc: 'Less Than', category: 'symbol' },
    { id: 'kp_gt', code: '&kp GT', param: 'GT', label: '>', desc: 'Greater Than', category: 'symbol' },
    { id: 'kp_qmark', code: '&kp QMARK', param: 'QMARK', label: '?', desc: 'Question Mark', category: 'symbol' },

    // --- Controls & Editing ---
    { id: 'kp_esc', code: '&kp ESC', param: 'ESC', label: 'ESC', desc: 'Escape', category: 'control' },
    { id: 'kp_tab', code: '&kp TAB', param: 'TAB', label: 'TAB', desc: 'Tab', category: 'control' },
    { id: 'kp_enter', code: '&kp ENTER', param: 'ENTER', label: 'ENTER', desc: 'Return / Enter', category: 'control' },
    { id: 'kp_space', code: '&kp SPACE', param: 'SPACE', label: 'SPACE', desc: 'Spacebar', category: 'control' },
    { id: 'kp_bspc', code: '&kp BSPC', param: 'BSPC', label: 'BSPC', desc: 'Backspace', category: 'control' },
    { id: 'kp_del', code: '&kp DEL', param: 'DEL', label: 'DEL', desc: 'Delete', category: 'control' },
    { id: 'kp_ins', code: '&kp INS', param: 'INS', label: 'INS', desc: 'Insert', category: 'control' },
    { id: 'kp_caps', code: '&kp CAPS', param: 'CAPS', label: 'CAPS', desc: 'Caps Lock', category: 'control' },
    { id: 'kp_printscreen', code: '&kp PRINTSCREEN', param: 'PRINTSCREEN', label: 'PRTSCN', desc: 'Print Screen', category: 'control' },
    { id: 'kp_scrolllock', code: '&kp SCROLLLOCK', param: 'SCROLLLOCK', label: 'SCRLK', desc: 'Scroll Lock', category: 'control' },
    { id: 'kp_pause_break', code: '&kp PAUSE_BREAK', param: 'PAUSE_BREAK', label: 'PAUSE', desc: 'Pause / Break', category: 'control' },
    { id: 'kp_k_app', code: '&kp K_APP', param: 'K_APP', label: 'MENU', desc: 'Application / Context Menu', category: 'control' },
    { id: 'kp_k_cut', code: '&kp K_CUT', param: 'K_CUT', label: 'CUT', desc: 'HID Cut', category: 'control' },
    { id: 'kp_k_copy', code: '&kp K_COPY', param: 'K_COPY', label: 'COPY', desc: 'HID Copy', category: 'control' },
    { id: 'kp_k_paste', code: '&kp K_PASTE', param: 'K_PASTE', label: 'PASTE', desc: 'HID Paste', category: 'control' },
    { id: 'kp_k_undo', code: '&kp K_UNDO', param: 'K_UNDO', label: 'UNDO', desc: 'HID Undo', category: 'control' },
    { id: 'kp_k_redo', code: '&kp K_REDO', param: 'K_REDO', label: 'REDO', desc: 'HID Redo', category: 'control' },
    { id: 'kp_k_find', code: '&kp K_FIND', param: 'K_FIND', label: 'FIND', desc: 'HID Find', category: 'control' },
    { id: 'gresc', code: '&gresc', label: 'GRESC', desc: 'Grave Escape (Esc, or `/~ with Shift/GUI)', category: 'control' },
    { id: 'caps_word', code: '&caps_word', label: 'CAPS W', desc: 'Caps Word (Capitalizes one word)', category: 'control' },
    { id: 'key_repeat', code: '&key_repeat', label: 'REPEAT', desc: 'Repeat Last Key', category: 'control' },

    // --- Modifiers ---
    { id: 'kp_lshift', code: '&kp LSHIFT', param: 'LSHIFT', label: 'LSHIFT', desc: 'Left Shift', category: 'modifier' },
    { id: 'kp_rshift', code: '&kp RSHIFT', param: 'RSHIFT', label: 'RSHIFT', desc: 'Right Shift', category: 'modifier' },
    { id: 'kp_lctrl', code: '&kp LCTRL', param: 'LCTRL', label: 'LCTRL', desc: 'Left Control', category: 'modifier' },
    { id: 'kp_rctrl', code: '&kp RCTRL', param: 'RCTRL', label: 'RCTRL', desc: 'Right Control', category: 'modifier' },
    { id: 'kp_lalt', code: '&kp LALT', param: 'LALT', label: 'LALT', desc: 'Left Alt / Option', category: 'modifier' },
    { id: 'kp_ralt', code: '&kp RALT', param: 'RALT', label: 'RALT', desc: 'Right Alt / AltGr', category: 'modifier' },
    { id: 'kp_lgui', code: '&kp LGUI', param: 'LGUI', label: 'LGUI', desc: 'Left GUI / Win / Cmd', category: 'modifier' },
    { id: 'kp_rgui', code: '&kp RGUI', param: 'RGUI', label: 'RGUI', desc: 'Right GUI / Win / Cmd', category: 'modifier' },

    // --- Navigation ---
    { id: 'kp_up', code: '&kp UP', param: 'UP', label: '↑', desc: 'Up Arrow', category: 'nav' },
    { id: 'kp_down', code: '&kp DOWN', param: 'DOWN', label: '↓', desc: 'Down Arrow', category: 'nav' },
    { id: 'kp_left', code: '&kp LEFT', param: 'LEFT', label: '←', desc: 'Left Arrow', category: 'nav' },
    { id: 'kp_right', code: '&kp RIGHT', param: 'RIGHT', label: '→', desc: 'Right Arrow', category: 'nav' },
    { id: 'kp_home', code: '&kp HOME', param: 'HOME', label: 'HOME', desc: 'Home', category: 'nav' },
    { id: 'kp_end', code: '&kp END', param: 'END', label: 'END', desc: 'End', category: 'nav' },
    { id: 'kp_pg_up', code: '&kp PG_UP', param: 'PG_UP', label: 'PG UP', desc: 'Page Up', category: 'nav' },
    { id: 'kp_pg_dn', code: '&kp PG_DN', param: 'PG_DN', label: 'PG DN', desc: 'Page Down', category: 'nav' },

    // --- Function Keys (F1 - F24) ---
    ...Array.from({ length: 24 }, (_, i) => {
        const n = i + 1;
        return { id: `kp_f${n}`, code: `&kp F${n}`, param: `F${n}`, label: `F${n}`, desc: `Function Key F${n}`, category: 'fkey' };
    }),

    // --- Numpad / Keypad ---
    { id: 'kp_kp_num', code: '&kp KP_NUM', param: 'KP_NUM', label: 'NUM LK', desc: 'Keypad Num Lock', category: 'numpad' },
    ...Array.from({ length: 10 }, (_, i) => ({
        id: `kp_kp_n${i}`, code: `&kp KP_N${i}`, param: `KP_N${i}`, label: `KP ${i}`, desc: `Keypad ${i}`, category: 'numpad'
    })),
    { id: 'kp_kp_plus', code: '&kp KP_PLUS', param: 'KP_PLUS', label: 'KP +', desc: 'Keypad Plus', category: 'numpad' },
    { id: 'kp_kp_minus', code: '&kp KP_MINUS', param: 'KP_MINUS', label: 'KP -', desc: 'Keypad Minus', category: 'numpad' },
    { id: 'kp_kp_multiply', code: '&kp KP_MULTIPLY', param: 'KP_MULTIPLY', label: 'KP *', desc: 'Keypad Multiply', category: 'numpad' },
    { id: 'kp_kp_divide', code: '&kp KP_DIVIDE', param: 'KP_DIVIDE', label: 'KP /', desc: 'Keypad Divide', category: 'numpad' },
    { id: 'kp_kp_dot', code: '&kp KP_DOT', param: 'KP_DOT', label: 'KP .', desc: 'Keypad Decimal', category: 'numpad' },
    { id: 'kp_kp_enter', code: '&kp KP_ENTER', param: 'KP_ENTER', label: 'KP ENT', desc: 'Keypad Enter', category: 'numpad' },
    { id: 'kp_kp_equal', code: '&kp KP_EQUAL', param: 'KP_EQUAL', label: 'KP =', desc: 'Keypad Equal', category: 'numpad' },
    { id: 'kp_kp_comma', code: '&kp KP_COMMA', param: 'KP_COMMA', label: 'KP ,', desc: 'Keypad Comma', category: 'numpad' },

    // --- Media & Consumer ---
    { id: 'kp_c_mute', code: '&kp C_MUTE', param: 'C_MUTE', label: 'MUTE', desc: 'Volume Mute', category: 'media' },
    { id: 'kp_c_vol_up', code: '&kp C_VOL_UP', param: 'C_VOL_UP', label: 'VOL+', desc: 'Volume Up', category: 'media' },
    { id: 'kp_c_vol_dn', code: '&kp C_VOL_DN', param: 'C_VOL_DN', label: 'VOL-', desc: 'Volume Down', category: 'media' },
    { id: 'kp_c_pp', code: '&kp C_PP', param: 'C_PP', label: 'PLAY', desc: 'Media Play / Pause', category: 'media' },
    { id: 'kp_c_next', code: '&kp C_NEXT', param: 'C_NEXT', label: 'NEXT', desc: 'Media Next Track', category: 'media' },
    { id: 'kp_c_prev', code: '&kp C_PREV', param: 'C_PREV', label: 'PREV', desc: 'Media Previous Track', category: 'media' },
    { id: 'kp_c_stop', code: '&kp C_STOP', param: 'C_STOP', label: 'STOP', desc: 'Media Stop', category: 'media' },
    { id: 'kp_c_ff', code: '&kp C_FF', param: 'C_FF', label: 'FF', desc: 'Media Fast Forward', category: 'media' },
    { id: 'kp_c_rw', code: '&kp C_RW', param: 'C_RW', label: 'RW', desc: 'Media Rewind', category: 'media' },
    { id: 'kp_c_eject', code: '&kp C_EJECT', param: 'C_EJECT', label: 'EJECT', desc: 'Media Eject', category: 'media' },
    { id: 'kp_c_bri_up', code: '&kp C_BRI_UP', param: 'C_BRI_UP', label: 'BRI+', desc: 'Display Brightness Up', category: 'media' },
    { id: 'kp_c_bri_dn', code: '&kp C_BRI_DN', param: 'C_BRI_DN', label: 'BRI-', desc: 'Display Brightness Down', category: 'media' },
    { id: 'kp_c_bri_max', code: '&kp C_BRI_MAX', param: 'C_BRI_MAX', label: 'BRI MAX', desc: 'Display Brightness Max', category: 'media' },
    { id: 'kp_c_bri_min', code: '&kp C_BRI_MIN', param: 'C_BRI_MIN', label: 'BRI MIN', desc: 'Display Brightness Min', category: 'media' },
    { id: 'kp_c_bri_auto', code: '&kp C_BRI_AUTO', param: 'C_BRI_AUTO', label: 'BRI AUTO', desc: 'Display Auto Brightness', category: 'media' },
    { id: 'kp_c_power', code: '&kp C_POWER', param: 'C_POWER', label: 'PWR', desc: 'Host Power', category: 'media' },
    { id: 'kp_c_sleep', code: '&kp C_SLEEP', param: 'C_SLEEP', label: 'SLEEP', desc: 'Host Sleep', category: 'media' },
    { id: 'kp_c_al_calc', code: '&kp C_AL_CALC', param: 'C_AL_CALC', label: 'CALC', desc: 'Launch Calculator', category: 'media' },
    { id: 'kp_c_al_mail', code: '&kp C_AL_MAIL', param: 'C_AL_MAIL', label: 'MAIL', desc: 'Launch Mail', category: 'media' },
    { id: 'kp_c_al_www', code: '&kp C_AL_WWW', param: 'C_AL_WWW', label: 'WWW', desc: 'Launch Browser', category: 'media' },
    { id: 'kp_c_ac_back', code: '&kp C_AC_BACK', param: 'C_AC_BACK', label: 'BACK', desc: 'Browser / App Back', category: 'media' },
    { id: 'kp_c_ac_forward', code: '&kp C_AC_FORWARD', param: 'C_AC_FORWARD', label: 'FWD', desc: 'Browser / App Forward', category: 'media' },
    { id: 'kp_c_ac_home', code: '&kp C_AC_HOME', param: 'C_AC_HOME', label: 'WEB HM', desc: 'Browser Home', category: 'media' },
    { id: 'kp_c_ac_refresh', code: '&kp C_AC_REFRESH', param: 'C_AC_REFRESH', label: 'REFRSH', desc: 'Browser Refresh', category: 'media' },
    { id: 'kp_c_ac_search', code: '&kp C_AC_SEARCH', param: 'C_AC_SEARCH', label: 'SEARCH', desc: 'App Search', category: 'media' },
    { id: 'kp_c_ac_zoom_in', code: '&kp C_AC_ZOOM_IN', param: 'C_AC_ZOOM_IN', label: 'ZOOM+', desc: 'Zoom In', category: 'media' },
    { id: 'kp_c_ac_zoom_out', code: '&kp C_AC_ZOOM_OUT', param: 'C_AC_ZOOM_OUT', label: 'ZOOM-', desc: 'Zoom Out', category: 'media' },

    // --- Mouse & Pointing (CONFIG_ZMK_POINTING) ---
    { id: 'mkp_lclk', code: '&mkp LCLK', label: 'LCLK', desc: 'Mouse Left Click', category: 'mouse' },
    { id: 'mkp_rclk', code: '&mkp RCLK', label: 'RCLK', desc: 'Mouse Right Click', category: 'mouse' },
    { id: 'mkp_mclk', code: '&mkp MCLK', label: 'MCLK', desc: 'Mouse Middle Click', category: 'mouse' },
    { id: 'mkp_mb4', code: '&mkp MB4', label: 'MB4', desc: 'Mouse Button 4 (Back)', category: 'mouse' },
    { id: 'mkp_mb5', code: '&mkp MB5', label: 'MB5', desc: 'Mouse Button 5 (Forward)', category: 'mouse' },
    { id: 'mmv_move_up', code: '&mmv MOVE_UP', label: 'MS ↑', desc: 'Mouse Move Up', category: 'mouse' },
    { id: 'mmv_move_down', code: '&mmv MOVE_DOWN', label: 'MS ↓', desc: 'Mouse Move Down', category: 'mouse' },
    { id: 'mmv_move_left', code: '&mmv MOVE_LEFT', label: 'MS ←', desc: 'Mouse Move Left', category: 'mouse' },
    { id: 'mmv_move_right', code: '&mmv MOVE_RIGHT', label: 'MS →', desc: 'Mouse Move Right', category: 'mouse' },
    { id: 'msc_scrl_up', code: '&msc SCRL_UP', label: 'SCRL ↑', desc: 'Mouse Scroll Up', category: 'mouse' },
    { id: 'msc_scrl_down', code: '&msc SCRL_DOWN', label: 'SCRL ↓', desc: 'Mouse Scroll Down', category: 'mouse' },
    { id: 'msc_scrl_left', code: '&msc SCRL_LEFT', label: 'SCRL ←', desc: 'Mouse Scroll Left', category: 'mouse' },
    { id: 'msc_scrl_right', code: '&msc SCRL_RIGHT', label: 'SCRL →', desc: 'Mouse Scroll Right', category: 'mouse' },

    // --- Bluetooth & Outputs ---
    { id: 'bt_bt_sel_0', code: '&bt BT_SEL 0', label: 'BT 0', desc: 'Select Bluetooth Profile 0', category: 'hardware' },
    { id: 'bt_bt_sel_1', code: '&bt BT_SEL 1', label: 'BT 1', desc: 'Select Bluetooth Profile 1', category: 'hardware' },
    { id: 'bt_bt_sel_2', code: '&bt BT_SEL 2', label: 'BT 2', desc: 'Select Bluetooth Profile 2', category: 'hardware' },
    { id: 'bt_bt_sel_3', code: '&bt BT_SEL 3', label: 'BT 3', desc: 'Select Bluetooth Profile 3', category: 'hardware' },
    { id: 'bt_bt_sel_4', code: '&bt BT_SEL 4', label: 'BT 4', desc: 'Select Bluetooth Profile 4', category: 'hardware' },
    { id: 'bt_bt_nxt', code: '&bt BT_NXT', label: 'BT NXT', desc: 'Next Bluetooth Profile', category: 'hardware' },
    { id: 'bt_bt_prv', code: '&bt BT_PRV', label: 'BT PRV', desc: 'Previous Bluetooth Profile', category: 'hardware' },
    { id: 'bt_bt_clr', code: '&bt BT_CLR', label: 'BT CLR', desc: 'Clear Active Bluetooth Profile', category: 'hardware' },
    { id: 'bt_bt_clr_all', code: '&bt BT_CLR_ALL', label: 'BT CLR*', desc: 'Clear All Bluetooth Profiles', category: 'hardware' },
    { id: 'bt_bt_disc_0', code: '&bt BT_DISC 0', label: 'DISC 0', desc: 'Disconnect Bluetooth Profile 0', category: 'hardware' },
    { id: 'bt_bt_disc_1', code: '&bt BT_DISC 1', label: 'DISC 1', desc: 'Disconnect Bluetooth Profile 1', category: 'hardware' },
    { id: 'bt_bt_disc_2', code: '&bt BT_DISC 2', label: 'DISC 2', desc: 'Disconnect Bluetooth Profile 2', category: 'hardware' },
    { id: 'bt_bt_disc_3', code: '&bt BT_DISC 3', label: 'DISC 3', desc: 'Disconnect Bluetooth Profile 3', category: 'hardware' },
    { id: 'bt_bt_disc_4', code: '&bt BT_DISC 4', label: 'DISC 4', desc: 'Disconnect Bluetooth Profile 4', category: 'hardware' },
    { id: 'out_out_usb', code: '&out OUT_USB', label: 'OUT USB', desc: 'Prefer USB Output', category: 'hardware' },
    { id: 'out_out_ble', code: '&out OUT_BLE', label: 'OUT BLE', desc: 'Prefer Bluetooth Output', category: 'hardware' },
    { id: 'out_out_tog', code: '&out OUT_TOG', label: 'OUT TOG', desc: 'Toggle USB / BLE Output', category: 'hardware' },

    // --- RGB Underglow (CONFIG_ZMK_RGB_UNDERGLOW) ---
    { id: 'rgb_ug_rgb_tog', code: '&rgb_ug RGB_TOG', label: 'RGB TOG', desc: 'Toggle RGB Underglow', category: 'hardware' },
    { id: 'rgb_ug_rgb_on', code: '&rgb_ug RGB_ON', label: 'RGB ON', desc: 'RGB Underglow On', category: 'hardware' },
    { id: 'rgb_ug_rgb_off', code: '&rgb_ug RGB_OFF', label: 'RGB OFF', desc: 'RGB Underglow Off', category: 'hardware' },
    { id: 'rgb_ug_rgb_eff', code: '&rgb_ug RGB_EFF', label: 'RGB EFF', desc: 'RGB Next Effect', category: 'hardware' },
    { id: 'rgb_ug_rgb_efr', code: '&rgb_ug RGB_EFR', label: 'RGB EFR', desc: 'RGB Previous Effect', category: 'hardware' },
    { id: 'rgb_ug_rgb_hui', code: '&rgb_ug RGB_HUI', label: 'RGB HU+', desc: 'RGB Hue Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_hud', code: '&rgb_ug RGB_HUD', label: 'RGB HU-', desc: 'RGB Hue Decrease', category: 'hardware' },
    { id: 'rgb_ug_rgb_sai', code: '&rgb_ug RGB_SAI', label: 'RGB SA+', desc: 'RGB Saturation Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_sad', code: '&rgb_ug RGB_SAD', label: 'RGB SA-', desc: 'RGB Saturation Decrease', category: 'hardware' },
    { id: 'rgb_ug_rgb_bri', code: '&rgb_ug RGB_BRI', label: 'RGB BR+', desc: 'RGB Brightness Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_brd', code: '&rgb_ug RGB_BRD', label: 'RGB BR-', desc: 'RGB Brightness Decrease', category: 'hardware' },
    { id: 'rgb_ug_rgb_spi', code: '&rgb_ug RGB_SPI', label: 'RGB SP+', desc: 'RGB Effect Speed Increase', category: 'hardware' },
    { id: 'rgb_ug_rgb_spd', code: '&rgb_ug RGB_SPD', label: 'RGB SP-', desc: 'RGB Effect Speed Decrease', category: 'hardware' },

    // --- Backlight (CONFIG_ZMK_BACKLIGHT) ---
    { id: 'bl_bl_tog', code: '&bl BL_TOG', label: 'BL TOG', desc: 'Toggle Backlight', category: 'hardware' },
    { id: 'bl_bl_on', code: '&bl BL_ON', label: 'BL ON', desc: 'Backlight On', category: 'hardware' },
    { id: 'bl_bl_off', code: '&bl BL_OFF', label: 'BL OFF', desc: 'Backlight Off', category: 'hardware' },
    { id: 'bl_bl_inc', code: '&bl BL_INC', label: 'BL +', desc: 'Backlight Brightness Increase', category: 'hardware' },
    { id: 'bl_bl_dec', code: '&bl BL_DEC', label: 'BL -', desc: 'Backlight Brightness Decrease', category: 'hardware' },
    { id: 'bl_bl_cycle', code: '&bl BL_CYCLE', label: 'BL CYC', desc: 'Cycle Backlight Brightness', category: 'hardware' },

    // --- External Power & System ---
    { id: 'ext_power_ep_on', code: '&ext_power EP_ON', label: 'EP ON', desc: 'External Power On', category: 'hardware' },
    { id: 'ext_power_ep_off', code: '&ext_power EP_OFF', label: 'EP OFF', desc: 'External Power Off', category: 'hardware' },
    { id: 'ext_power_ep_tog', code: '&ext_power EP_TOG', label: 'EP TOG', desc: 'Toggle External Power', category: 'hardware' },
    { id: 'bootloader', code: '&bootloader', label: 'BOOT', desc: 'Enter Bootloader Mode', category: 'hardware' },
    { id: 'sys_reset', code: '&sys_reset', label: 'RESET', desc: 'System Reset', category: 'hardware' },
    { id: 'studio_unlock', code: '&studio_unlock', label: 'UNLOCK', desc: 'ZMK Studio Unlock', category: 'hardware' },
    { id: 'soft_off', code: '&soft_off', label: 'OFF', desc: 'Deep Sleep / Soft Off', category: 'hardware' },

    // --- Encoder (whole-wheel sensor behaviors; scroll wheel only) ---
    { id: 'scroll_encoder', code: '&scroll_encoder', label: 'SCROLL', desc: 'Encoder: Mouse Scroll Up/Down', category: 'encoder' },
    { id: 'rgb_encoder', code: '&rgb_encoder', label: 'RGB BRI±', desc: 'Encoder: RGB Brightness Up/Down', category: 'encoder' },

    // --- Layers & Pass-through ---
    { id: 'trans', code: '&trans', label: '▽', desc: 'Transparent (Pass-through to lower layer)', category: 'layer' },
    { id: 'none', code: '&none', label: 'NONE', desc: 'None (No Action)', category: 'layer' }
];

// Fast lookup maps
const _byCode = new Map();
const _byParam = new Map();
const _byId = new Map();
zmkKeycodes.forEach(k => {
    _byCode.set(k.code, k);
    _byId.set(k.id, k);
    if (k.param) _byParam.set(k.param, k);
});

const MOD_WRAPPERS = ['LC', 'LS', 'LA', 'LG', 'RC', 'RS', 'RA', 'RG'];
const MOD_SHORT_LABELS = {
    LC: 'C', LS: 'S', LA: 'A', LG: 'G',
    RC: 'RC', RS: 'RS', RA: 'RA', RG: 'RG'
};
const MOD_FULL_NAMES = {
    LC: 'Left Ctrl', LS: 'Left Shift', LA: 'Left Alt', LG: 'Left GUI',
    RC: 'Right Ctrl', RS: 'Right Shift', RA: 'Right Alt', RG: 'Right GUI'
};

// Unwrap nested modifier functions like LC(LS(T)) -> { mods: ['LC', 'LS'], base: 'T' }
function unwrapModifiers(expr) {
    const mods = [];
    let cur = (expr || '').trim();
    const re = /^(LC|LS|LA|LG|RC|RS|RA|RG)\((.+)\)$/;
    while (true) {
        const m = cur.match(re);
        if (!m) break;
        if (!mods.includes(m[1])) mods.push(m[1]);
        cur = m[2].trim();
    }
    return { mods, base: normalizeKeyParam(cur) };
}

function wrapModifiers(baseParam, mods) {
    let out = normalizeKeyParam(baseParam);
    if (!out) return '';
    const ordered = MOD_WRAPPERS.filter(m => mods && mods.includes(m));
    for (let i = ordered.length - 1; i >= 0; i--) {
        out = `${ordered[i]}(${out})`;
    }
    return out;
}

function findKeyByParam(param) {
    const norm = normalizeKeyParam(param);
    return _byParam.get(norm) || null;
}

function getParamLabel(param) {
    if (!param) return '';
    const { mods, base } = unwrapModifiers(param);
    const entry = findKeyByParam(base);
    const baseLabel = entry ? entry.label : base;
    if (mods.length === 0) return baseLabel;
    return mods.map(m => MOD_SHORT_LABELS[m]).join('+') + '+' + baseLabel;
}

function canonicalizeBinding(raw) {
    if (!raw || typeof raw !== 'string') return '&trans';
    const trimmed = raw.trim().replace(/\s+/g, ' ');
    if (_byId.has(trimmed)) return _byId.get(trimmed).code;
    // Normalize aliases in &kp, &sk, &kt, &mt, &lt
    const parts = trimmed.split(' ');
    const beh = parts[0];
    if ((beh === '&kp' || beh === '&sk' || beh === '&kt') && parts.length === 2) {
        const { mods, base } = unwrapModifiers(parts[1]);
        return `${beh} ${wrapModifiers(base, mods)}`;
    }
    if (beh === '&mt' && parts.length === 3) {
        const u = unwrapModifiers(parts[2]);
        return `&mt ${normalizeKeyParam(parts[1])} ${wrapModifiers(u.base, u.mods)}`;
    }
    if (beh === '&lt' && parts.length === 3) {
        const u = unwrapModifiers(parts[2]);
        return `&lt ${parts[1]} ${wrapModifiers(u.base, u.mods)}`;
    }
    return trimmed;
}

// Parse any ZMK binding string into a structured object for the Key Properties UI
function parseZmkBinding(raw) {
    const code = canonicalizeBinding(raw);
    const parts = code.split(' ');
    const behavior = parts[0] || '&trans';

    if (behavior === '&kp' && parts.length >= 2) {
        const { mods, base } = unwrapModifiers(parts[1]);
        return { behavior: '&kp', keyParam: base, mods, raw: code };
    }
    if (behavior === '&sk' && parts.length >= 2) {
        const { mods, base } = unwrapModifiers(parts[1]);
        return { behavior: '&sk', keyParam: base, mods, raw: code };
    }
    if (behavior === '&kt' && parts.length >= 2) {
        const { mods, base } = unwrapModifiers(parts[1]);
        return { behavior: '&kt', keyParam: base, mods, raw: code };
    }
    if (behavior === '&mt' && parts.length >= 3) {
        const { mods, base } = unwrapModifiers(parts[2]);
        return { behavior: '&mt', holdMod: normalizeKeyParam(parts[1]), keyParam: base, mods, raw: code };
    }
    if (behavior === '&lt' && parts.length >= 3) {
        const { mods, base } = unwrapModifiers(parts[2]);
        return { behavior: '&lt', layerIndex: parseInt(parts[1], 10) || 0, keyParam: base, mods, raw: code };
    }
    if (['&mo', '&to', '&tog', '&sl'].includes(behavior) && parts.length >= 2) {
        return { behavior, layerIndex: parseInt(parts[1], 10) || 0, raw: code };
    }
    if (['&mkp', '&mmv', '&msc', '&out', '&rgb_ug', '&bl', '&ext_power'].includes(behavior)) {
        return { behavior, param: parts.slice(1).join(' '), raw: code };
    }
    if (behavior === '&bt') {
        return { behavior: '&bt', param: parts[1] || 'BT_SEL', subParam: parts[2] ?? '', raw: code };
    }
    if (['&trans', '&none', '&caps_word', '&key_repeat', '&gresc', '&soft_off', '&bootloader', '&sys_reset', '&studio_unlock', '&scroll_encoder', '&rgb_encoder'].includes(behavior)) {
        return { behavior, raw: code };
    }
    return { behavior: 'custom', customBehavior: behavior, raw: code };
}

function formatZmkBinding(obj) {
    if (!obj || !obj.behavior) return '&trans';
    const b = obj.behavior;
    if (b === '&kp' || b === '&sk' || b === '&kt') {
        const wrapped = wrapModifiers(obj.keyParam || 'A', obj.mods || []);
        return `${b} ${wrapped}`;
    }
    if (b === '&mt') {
        const mod = normalizeKeyParam(obj.holdMod || 'LSHIFT');
        const wrapped = wrapModifiers(obj.keyParam || 'A', obj.mods || []);
        return `&mt ${mod} ${wrapped}`;
    }
    if (b === '&lt') {
        const layer = Number.isFinite(obj.layerIndex) ? obj.layerIndex : 0;
        const wrapped = wrapModifiers(obj.keyParam || 'SPACE', obj.mods || []);
        return `&lt ${layer} ${wrapped}`;
    }
    if (['&mo', '&to', '&tog', '&sl'].includes(b)) {
        const layer = Number.isFinite(obj.layerIndex) ? obj.layerIndex : 0;
        return `${b} ${layer}`;
    }
    if (b === '&bt') {
        if ((obj.param === 'BT_SEL' || obj.param === 'BT_DISC') && obj.subParam !== '') {
            return `&bt ${obj.param} ${obj.subParam}`;
        }
        return `&bt ${obj.param || 'BT_CLR'}`;
    }
    if (['&mkp', '&mmv', '&msc', '&out', '&rgb_ug', '&bl', '&ext_power'].includes(b)) {
        return `${b} ${obj.param || ''}`.trim();
    }
    if (b === 'custom') {
        return (obj.raw || '&trans').trim();
    }
    return b;
}

// Rich display label for keycaps: returns { badge, main }
function getKeycapDisplay(raw, layerNames = []) {
    const code = canonicalizeBinding(raw);
    const exact = _byCode.get(code);
    if (exact) {
        return { badge: '', main: exact.label };
    }

    const p = parseZmkBinding(code);
    const layerTag = (idx) => {
        if (layerNames && layerNames[idx]) {
            const name = layerNames[idx];
            return name.length > 5 ? name.slice(0, 5) : name;
        }
        return `L${idx}`;
    };

    if (p.behavior === '&kp') {
        if (p.mods && p.mods.length > 0) {
            return {
                badge: p.mods.map(m => MOD_SHORT_LABELS[m]).join('+'),
                main: getParamLabel(p.keyParam)
            };
        }
        return { badge: '', main: getParamLabel(p.keyParam) };
    }
    if (p.behavior === '&mt') {
        return { badge: `MT ${getParamLabel(p.holdMod)}`, main: getParamLabel(wrapModifiers(p.keyParam, p.mods)) };
    }
    if (p.behavior === '&lt') {
        return { badge: `LT ${layerTag(p.layerIndex)}`, main: getParamLabel(wrapModifiers(p.keyParam, p.mods)) };
    }
    if (p.behavior === '&mo') return { badge: 'MO', main: layerTag(p.layerIndex) };
    if (p.behavior === '&to') return { badge: 'TO', main: layerTag(p.layerIndex) };
    if (p.behavior === '&tog') return { badge: 'TOG', main: layerTag(p.layerIndex) };
    if (p.behavior === '&sl') return { badge: 'SL', main: layerTag(p.layerIndex) };
    if (p.behavior === '&sk') return { badge: 'SK', main: getParamLabel(wrapModifiers(p.keyParam, p.mods)) };
    if (p.behavior === '&kt') return { badge: 'KT', main: getParamLabel(wrapModifiers(p.keyParam, p.mods)) };
    if (code.startsWith('&')) return { badge: '', main: code.slice(1) };
    return { badge: '', main: code };
}

function getZmkDescription(raw, layerNames = []) {
    const code = canonicalizeBinding(raw);
    if (!code) return 'Unknown Keycode';
    const exact = _byCode.get(code);
    if (exact) return exact.desc;

    const p = parseZmkBinding(code);
    const lname = (idx) => (layerNames && layerNames[idx] ? `${idx} (${layerNames[idx]})` : `${idx}`);

    if (p.behavior === '&kp') {
        const baseEntry = findKeyByParam(p.keyParam);
        const baseDesc = baseEntry ? baseEntry.desc : p.keyParam;
        if (p.mods && p.mods.length > 0) {
            const modStr = p.mods.map(m => MOD_FULL_NAMES[m]).join(' + ');
            return `${modStr} + ${baseDesc}`;
        }
        return `Key Press: ${baseDesc}`;
    }
    if (p.behavior === '&mt') return `Mod-Tap: Hold ${p.holdMod}, Tap ${getParamLabel(wrapModifiers(p.keyParam, p.mods))}`;
    if (p.behavior === '&lt') return `Layer-Tap: Hold Layer ${lname(p.layerIndex)}, Tap ${getParamLabel(wrapModifiers(p.keyParam, p.mods))}`;
    if (p.behavior === '&mo') return `Momentary Layer ${lname(p.layerIndex)}`;
    if (p.behavior === '&to') return `Switch To Layer ${lname(p.layerIndex)}`;
    if (p.behavior === '&tog') return `Toggle Layer ${lname(p.layerIndex)}`;
    if (p.behavior === '&sl') return `Sticky Layer ${lname(p.layerIndex)}`;
    if (p.behavior === '&sk') return `Sticky Key: ${p.keyParam}`;
    if (p.behavior === '&kt') return `Key Toggle: ${p.keyParam}`;
    return `Custom Behavior: ${code}`;
}

function searchKeycodes(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];
    return zmkKeycodes.filter(k =>
        k.code.toLowerCase().includes(q) ||
        k.desc.toLowerCase().includes(q) ||
        k.label.toLowerCase().includes(q) ||
        (k.param && k.param.toLowerCase().includes(q))
    );
}

// Convert a physical browser KeyboardEvent into a ZMK `&kp` binding
const BROWSER_CODE_TO_ZMK = {
    'KeyA': 'A', 'KeyB': 'B', 'KeyC': 'C', 'KeyD': 'D', 'KeyE': 'E', 'KeyF': 'F',
    'KeyG': 'G', 'KeyH': 'H', 'KeyI': 'I', 'KeyJ': 'J', 'KeyK': 'K', 'KeyL': 'L',
    'KeyM': 'M', 'KeyN': 'N', 'KeyO': 'O', 'KeyP': 'P', 'KeyQ': 'Q', 'KeyR': 'R',
    'KeyS': 'S', 'KeyT': 'T', 'KeyU': 'U', 'KeyV': 'V', 'KeyW': 'W', 'KeyX': 'X',
    'KeyY': 'Y', 'KeyZ': 'Z',
    'Digit0': 'N0', 'Digit1': 'N1', 'Digit2': 'N2', 'Digit3': 'N3', 'Digit4': 'N4',
    'Digit5': 'N5', 'Digit6': 'N6', 'Digit7': 'N7', 'Digit8': 'N8', 'Digit9': 'N9',
    'Minus': 'MINUS', 'Equal': 'EQUAL', 'BracketLeft': 'LBKT', 'BracketRight': 'RBKT',
    'Backslash': 'BSLH', 'Semicolon': 'SEMI', 'Quote': 'SQT', 'Backquote': 'GRAVE',
    'Comma': 'COMMA', 'Period': 'DOT', 'Slash': 'FSLH', 'IntlBackslash': 'NON_US_BSLH',
    'Escape': 'ESC', 'Tab': 'TAB', 'Enter': 'ENTER', 'Space': 'SPACE',
    'Backspace': 'BSPC', 'Delete': 'DEL', 'Insert': 'INS', 'CapsLock': 'CAPS',
    'PrintScreen': 'PRINTSCREEN', 'ScrollLock': 'SCROLLLOCK', 'Pause': 'PAUSE_BREAK',
    'ContextMenu': 'K_APP',
    'ArrowUp': 'UP', 'ArrowDown': 'DOWN', 'ArrowLeft': 'LEFT', 'ArrowRight': 'RIGHT',
    'Home': 'HOME', 'End': 'END', 'PageUp': 'PG_UP', 'PageDown': 'PG_DN',
    'ShiftLeft': 'LSHIFT', 'ShiftRight': 'RSHIFT',
    'ControlLeft': 'LCTRL', 'ControlRight': 'RCTRL',
    'AltLeft': 'LALT', 'AltRight': 'RALT',
    'MetaLeft': 'LGUI', 'MetaRight': 'RGUI',
    'NumLock': 'KP_NUM', 'Numpad0': 'KP_N0', 'Numpad1': 'KP_N1', 'Numpad2': 'KP_N2',
    'Numpad3': 'KP_N3', 'Numpad4': 'KP_N4', 'Numpad5': 'KP_N5', 'Numpad6': 'KP_N6',
    'Numpad7': 'KP_N7', 'Numpad8': 'KP_N8', 'Numpad9': 'KP_N9',
    'NumpadAdd': 'KP_PLUS', 'NumpadSubtract': 'KP_MINUS', 'NumpadMultiply': 'KP_MULTIPLY',
    'NumpadDivide': 'KP_DIVIDE', 'NumpadDecimal': 'KP_DOT', 'NumpadEnter': 'KP_ENTER',
    'NumpadEqual': 'KP_EQUAL', 'NumpadComma': 'KP_COMMA',
    'AudioVolumeUp': 'C_VOL_UP', 'AudioVolumeDown': 'C_VOL_DN', 'AudioVolumeMute': 'C_MUTE',
    'MediaPlayPause': 'C_PP', 'MediaTrackNext': 'C_NEXT', 'MediaTrackPrevious': 'C_PREV', 'MediaStop': 'C_STOP'
};
for (let i = 1; i <= 24; i++) BROWSER_CODE_TO_ZMK[`F${i}`] = `F${i}`;

const PURE_MOD_CODES = new Set([
    'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight',
    'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'
]);

function browserEventToZmkKey(e) {
    const base = BROWSER_CODE_TO_ZMK[e.code];
    if (!base) return null;
    if (PURE_MOD_CODES.has(e.code)) {
        return `&kp ${base}`;
    }
    const mods = [];
    if (e.ctrlKey) mods.push('LC');
    if (e.shiftKey) mods.push('LS');
    if (e.altKey) mods.push('LA');
    if (e.metaKey) mods.push('LG');
    return `&kp ${wrapModifiers(base, mods)}`;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        zmkKeycodes, zmkAliases, MOD_WRAPPERS,
        normalizeKeyParam, unwrapModifiers, wrapModifiers,
        canonicalizeBinding, parseZmkBinding, formatZmkBinding,
        getKeycapDisplay, getZmkDescription, searchKeycodes,
        browserEventToZmkKey
    };
} else if (typeof window !== 'undefined') {
    window.zmkKeycodes = zmkKeycodes;
    window.zmkAliases = zmkAliases;
    window.MOD_WRAPPERS = MOD_WRAPPERS;
    window.normalizeKeyParam = normalizeKeyParam;
    window.unwrapModifiers = unwrapModifiers;
    window.wrapModifiers = wrapModifiers;
    window.canonicalizeBinding = canonicalizeBinding;
    window.parseZmkBinding = parseZmkBinding;
    window.formatZmkBinding = formatZmkBinding;
    window.getKeycapDisplay = getKeycapDisplay;
    window.getZmkDescription = getZmkDescription;
    window.searchKeycodes = searchKeycodes;
    window.browserEventToZmkKey = browserEventToZmkKey;
}
