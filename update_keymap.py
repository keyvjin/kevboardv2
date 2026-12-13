import json
import sys
import re
import os

# Must match the keymap the build uses (ZMK_CONFIG=config/ overrides the board keymap)
KEYMAP_PATH = "config/eyelash_corne.keymap"
JSON_PATH = "temp_layout.json"
EXPECTED_KEYS = 48

BINDING_RE = re.compile(r'^&[A-Za-z0-9_]+( [A-Za-z0-9_(),]+)*$')
IDENT_RE = re.compile(r'^[A-Za-z_][A-Za-z0-9_]{0,31}$')


def find_node_span(content, node_name):
    """Return (start, end_inclusive) of `<node_name> { ... };` (including trailing `;` if present)."""
    m = re.search(rf'\b{re.escape(node_name)}\s*\{{', content)
    if not m:
        return None
    depth = 0
    end_brace = None
    for i in range(m.start(), len(content)):
        if content[i] == '{':
            depth += 1
        elif content[i] == '}':
            depth -= 1
            if depth == 0:
                end_brace = i
                break
    if end_brace is None:
        return None
    end_idx = end_brace + 1
    if end_idx < len(content) and content[end_idx] == ';':
        end_idx += 1
    return m.start(), end_idx


def sensor_binding(layer_name, up_val, down_val):
    """Build the sensor-bindings value, or exit with a clear error if impossible."""
    up_is_kp = up_val.startswith("&kp ")
    down_is_kp = down_val.startswith("&kp ")
    if up_is_kp and down_is_kp:
        return f"&inc_dec_kp {up_val[4:]} {down_val[4:]}"
    if up_val == down_val and re.fullmatch(r'&[A-Za-z0-9_]+', up_val):
        # Whole-encoder behavior such as &rgb_encoder / &scroll_encoder
        return up_val
    print(f"Error: layer '{layer_name}' encoder can't be built from up='{up_val}' down='{down_val}'.")
    print("Encoder directions must both be &kp keys, or both the same encoder behavior (e.g. &scroll_encoder).")
    sys.exit(1)


def ensure_include(content, header):
    include_line = f"#include <{header}>"
    if include_line in content:
        return content
    # Insert after the last existing #include line
    matches = list(re.finditer(r'^#include\s+<[^>]+>\s*$', content, re.MULTILINE))
    if matches:
        insert_pos = matches[-1].end()
        return content[:insert_pos] + "\n" + include_line + content[insert_pos:]
    return include_line + "\n" + content


def build_behaviors_block(tap_dances):
    lines = ["behaviors {"]
    for td in tap_dances:
        name = td["name"]
        disp = re.sub(r'["\\\n\r]', '', td.get("display_name") or name)
        term = int(td.get("tapping_term_ms", 200))
        b_str = ", ".join(f"<{b}>" for b in td["bindings"])
        lines.append(f"        {name}: {name} {{")
        lines.append('            compatible = "zmk,behavior-tap-dance";')
        lines.append(f'            display-name = "{disp}";')
        lines.append("            #binding-cells = <0>;")
        if term != 200:
            lines.append(f"            tapping-term-ms = <{term}>;")
        lines.append(f"            bindings = {b_str};")
        lines.append("        };")
    lines.append("    };")
    return "\n".join(lines)


def build_macros_block(macros):
    if not macros:
        return ""
    lines = ["macros {"]
    for mc in macros:
        name = mc["name"]
        disp = re.sub(r'["\\\n\r]', '', mc.get("display_name") or name)
        wait_ms = int(mc.get("wait_ms", 30))
        tap_ms = int(mc.get("tap_ms", 30))
        b_str = ", ".join(f"<{b}>" for b in mc["bindings"])
        lines.append(f"        {name}: {name} {{")
        lines.append('            compatible = "zmk,behavior-macro";')
        lines.append(f'            display-name = "{disp}";')
        lines.append("            #binding-cells = <0>;")
        lines.append(f"            wait-ms = <{wait_ms}>;")
        lines.append(f"            tap-ms = <{tap_ms}>;")
        lines.append(f"            bindings = {b_str};")
        lines.append("        };")
    lines.append("    };")
    return "\n".join(lines)


def build_combos_block(combos):
    lines = ["combos {", '        compatible = "zmk,combos";']
    for cb in combos:
        name = cb["name"]
        pos_str = " ".join(str(int(p)) for p in cb["key_positions"])
        binding = cb["binding"].strip()
        timeout_ms = int(cb.get("timeout_ms", 50))
        cb_layers = cb.get("layers") or []
        lines.append("")
        lines.append(f"        {name} {{")
        lines.append(f"            bindings = <{binding}>;")
        lines.append(f"            key-positions = <{pos_str}>;")
        if timeout_ms != 50:
            lines.append(f"            timeout-ms = <{timeout_ms}>;")
        if cb_layers:
            l_str = " ".join(str(int(l)) for l in cb_layers)
            lines.append(f"            layers = <{l_str}>;")
        lines.append("        };")
    lines.append("    };")
    return "\n".join(lines)


def main():
    if not os.path.exists(KEYMAP_PATH):
        print(f"Error: {KEYMAP_PATH} not found.")
        sys.exit(1)

    if not os.path.exists(JSON_PATH):
        print(f"Error: {JSON_PATH} not found.")
        sys.exit(1)

    with open(JSON_PATH, "r") as f:
        data = json.load(f)

    layers = data.get("layers", {})
    sensors = data.get("sensors", {})
    tap_dances = data.get("tap_dances")  # None if omitted by older client
    macros = data.get("macros")
    combos = data.get("combos")

    if not layers:
        print("No layers found in JSON.")
        sys.exit(1)

    # Collect all bindings to validate and check required headers
    errors = []
    all_bindings = []

    for layer_name, keys in layers.items():
        if len(keys) != EXPECTED_KEYS:
            errors.append(f"Layer '{layer_name}' has {len(keys)} keys, expected {EXPECTED_KEYS}.")
        for idx, k in enumerate(keys):
            if not isinstance(k, str) or not BINDING_RE.match(k.strip()):
                errors.append(f"Layer '{layer_name}' key {idx}: invalid binding {k!r}")
            else:
                all_bindings.append(k.strip())

    if tap_dances is not None:
        for td in tap_dances:
            name = td.get("name", "")
            if not IDENT_RE.match(name):
                errors.append(f"Invalid tap-dance name: {name!r}")
            bs = td.get("bindings", [])
            if len(bs) < 2:
                errors.append(f"Tap-dance '{name}' must have at least 2 bindings.")
            for b in bs:
                if not isinstance(b, str) or not BINDING_RE.match(b.strip()):
                    errors.append(f"Tap-dance '{name}': invalid binding {b!r}")
                else:
                    all_bindings.append(b.strip())

    if macros is not None:
        for mc in macros:
            name = mc.get("name", "")
            if not IDENT_RE.match(name):
                errors.append(f"Invalid macro name: {name!r}")
            bs = mc.get("bindings", [])
            if len(bs) < 1:
                errors.append(f"Macro '{name}' must have at least 1 binding.")
            for b in bs:
                if not isinstance(b, str) or not BINDING_RE.match(b.strip()):
                    errors.append(f"Macro '{name}': invalid binding {b!r}")
                else:
                    all_bindings.append(b.strip())

    if combos is not None:
        for cb in combos:
            name = cb.get("name", "")
            if not IDENT_RE.match(name):
                errors.append(f"Invalid combo name: {name!r}")
            pos = cb.get("key_positions", [])
            if len(pos) < 2 or any((not isinstance(p, int) or p < 0 or p >= EXPECTED_KEYS) for p in pos):
                errors.append(f"Combo '{name}': key_positions must have >=2 indices in 0..{EXPECTED_KEYS - 1}.")
            b = cb.get("binding", "")
            if not isinstance(b, str) or not BINDING_RE.match(b.strip()):
                errors.append(f"Combo '{name}': invalid binding {b!r}")
            else:
                all_bindings.append(b.strip())

    if errors:
        print("Refusing to update keymap:")
        print("\n".join("  " + e for e in errors))
        sys.exit(1)

    with open(KEYMAP_PATH, "r") as f:
        content = f.read()

    # Ensure optional headers are included when behaviors use them
    if any(b.startswith("&bl ") or b == "&bl" for b in all_bindings):
        content = ensure_include(content, "dt-bindings/zmk/backlight.h")
    if any(b.startswith("&ext_power ") or b == "&ext_power" for b in all_bindings):
        content = ensure_include(content, "dt-bindings/zmk/ext_power.h")

    # Update behaviors (tap-dances) if provided
    if tap_dances is not None:
        beh_span = find_node_span(content, "behaviors")
        new_beh = build_behaviors_block(tap_dances)
        if beh_span:
            content = content[:beh_span[0]] + new_beh + content[beh_span[1]:]
        else:
            km_span = find_node_span(content, "keymap")
            if km_span:
                content = content[:km_span[0]] + new_beh + "\n\n    " + content[km_span[0]:]

    # Update macros if provided
    if macros is not None:
        mac_span = find_node_span(content, "macros")
        new_mac = build_macros_block(macros)
        if mac_span:
            content = content[:mac_span[0]] + new_mac + content[mac_span[1]:]
        elif new_mac:
            km_span = find_node_span(content, "keymap")
            if km_span:
                content = content[:km_span[0]] + new_mac + "\n\n    " + content[km_span[0]:]

    # Update combos if provided
    if combos is not None:
        cb_span = find_node_span(content, "combos")
        new_cb = build_combos_block(combos)
        if cb_span:
            content = content[:cb_span[0]] + new_cb + content[cb_span[1]:]
        elif combos:
            km_span = find_node_span(content, "keymap")
            if km_span:
                content = content[:km_span[0]] + new_cb + "\n\n    " + content[km_span[0]:]

    # Update keymap block
    km_span = find_node_span(content, "keymap")
    if not km_span:
        print("keymap block not found")
        sys.exit(1)

    new_keymap = 'keymap {\n        compatible = "zmk,keymap";\n\n'
    for i, (layer_name, keys) in enumerate(layers.items()):
        safe_name = re.sub(r'["\\\n\r]', '', layer_name)
        new_keymap += f'        layer_{i} {{\n'
        new_keymap += f'            display-name = "{safe_name}";\n'
        new_keymap += f'            bindings = <\n'

        for j in range(0, len(keys), 8):
            row = " ".join([k.strip().ljust(15) for k in keys[j:j + 8]])
            new_keymap += "            " + row + "\n"

        new_keymap += '            >;\n'

        if layer_name in sensors:
            s_data = sensors[layer_name]
            up_val = (s_data.get("up") or "&kp C_VOL_UP").strip()
            down_val = (s_data.get("down") or "&kp C_VOL_DN").strip()
            sensor_str = sensor_binding(layer_name, up_val, down_val)
            new_keymap += f'            sensor-bindings = <{sensor_str}>;\n'

        new_keymap += '        };\n\n'

    new_keymap += '    };'

    content = content[:km_span[0]] + new_keymap + content[km_span[1]:]

    with open(KEYMAP_PATH, "w") as f:
        f.write(content)

    print("Successfully rebuilt keymap block!")


if __name__ == "__main__":
    main()
