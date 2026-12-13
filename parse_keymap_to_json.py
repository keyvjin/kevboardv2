import re
import json
import sys

# The build (build.sh + GitHub CI) uses ZMK_CONFIG=config/, and a keymap found
# there takes precedence over the board's default keymap. So this is the file
# that actually ends up in the firmware.
KEYMAP_PATH = "config/eyelash_corne.keymap"


def strip_comments(text):
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.DOTALL)
    return re.sub(r'//[^\n]*', '', text)


def find_node_block(content, node_name):
    """Return (start, end) indices of `<node_name> { ... }` (end inclusive), or None."""
    m = re.search(rf'\b{re.escape(node_name)}\s*\{{', content)
    if not m:
        return None
    depth = 0
    for i in range(m.start(), len(content)):
        if content[i] == '{':
            depth += 1
        elif content[i] == '}':
            depth -= 1
            if depth == 0:
                return m.start(), i
    return None


def split_bindings(s):
    parts = [p.strip() for p in s.split('&') if p.strip()]
    return ["&" + re.sub(r'\s+', ' ', p) for p in parts]


def split_comma_bindings(s):
    """Parse DTS bindings list like `<&kp LEFT_SHIFT>, <&kp CAPS>`."""
    items = []
    for m in re.finditer(r'<([^<>]+)>', s):
        items.extend(split_bindings(m.group(1)))
    return items


def parse_child_nodes(block_text):
    """Yield (label, node_name, body) for direct child nodes inside a DTS block."""
    # Strip the outer `name { ... }` wrapper
    first_brace = block_text.find('{')
    last_brace = block_text.rfind('}')
    if first_brace == -1 or last_brace <= first_brace:
        return
    inner = block_text[first_brace + 1:last_brace]

    # Walk direct children safely
    i = 0
    n = len(inner)
    child_header_re = re.compile(r'(?:([A-Za-z0-9_]+)\s*:\s*)?([A-Za-z0-9_]+)\s*\{')
    while i < n:
        m = child_header_re.search(inner, i)
        if not m:
            break
        label = m.group(1) or m.group(2)
        node_name = m.group(2)
        depth = 0
        body_start = m.end()
        end_idx = None
        for j in range(m.end() - 1, n):
            if inner[j] == '{':
                depth += 1
            elif inner[j] == '}':
                depth -= 1
                if depth == 0:
                    end_idx = j
                    break
        if end_idx is None:
            break
        body = inner[body_start:end_idx]
        yield label, node_name, body
        i = end_idx + 1


def parse_tap_dances(content):
    tap_dances = []
    block = find_node_block(content, "behaviors")
    if not block:
        return tap_dances
    behaviors_text = content[block[0]:block[1] + 1]
    for label, node_name, body in parse_child_nodes(behaviors_text):
        if 'zmk,behavior-tap-dance' not in body:
            continue
        disp_m = re.search(r'display-name\s*=\s*"([^"]+)"\s*;', body)
        term_m = re.search(r'tapping-term-ms\s*=\s*<(\d+)>\s*;', body)
        bind_m = re.search(r'bindings\s*=\s*(.*?)\s*;', body, re.DOTALL)
        bindings = split_comma_bindings(bind_m.group(1)) if bind_m else []
        tap_dances.append({
            "name": label,
            "display_name": disp_m.group(1) if disp_m else label,
            "tapping_term_ms": int(term_m.group(1)) if term_m else 200,
            "bindings": bindings,
        })
    return tap_dances


def parse_macros(content):
    macros = []
    for container in ("macros", "behaviors"):
        block = find_node_block(content, container)
        if not block:
            continue
        text = content[block[0]:block[1] + 1]
        for label, node_name, body in parse_child_nodes(text):
            if 'zmk,behavior-macro' not in body:
                continue
            disp_m = re.search(r'display-name\s*=\s*"([^"]+)"\s*;', body)
            wait_m = re.search(r'wait-ms\s*=\s*<(\d+)>\s*;', body)
            tap_m = re.search(r'tap-ms\s*=\s*<(\d+)>\s*;', body)
            bind_m = re.search(r'bindings\s*=\s*(.*?)\s*;', body, re.DOTALL)
            bindings = split_comma_bindings(bind_m.group(1)) if bind_m else []
            macros.append({
                "name": label,
                "display_name": disp_m.group(1) if disp_m else label,
                "wait_ms": int(wait_m.group(1)) if wait_m else 30,
                "tap_ms": int(tap_m.group(1)) if tap_m else 30,
                "bindings": bindings,
            })
    return macros


def parse_combos(content):
    combos = []
    block = find_node_block(content, "combos")
    if not block:
        return combos
    combos_text = content[block[0]:block[1] + 1]
    for label, node_name, body in parse_child_nodes(combos_text):
        pos_m = re.search(r'key-positions\s*=\s*<([^<>]+)>\s*;', body)
        bind_m = re.search(r'bindings\s*=\s*<([^<>]+)>\s*;', body)
        timeout_m = re.search(r'timeout-ms\s*=\s*<(\d+)>\s*;', body)
        layers_m = re.search(r'layers\s*=\s*<([^<>]+)>\s*;', body)
        if not pos_m or not bind_m:
            continue
        positions = [int(x) for x in pos_m.group(1).split() if x.isdigit()]
        binding_list = split_bindings(bind_m.group(1))
        combo = {
            "name": label,
            "key_positions": positions,
            "binding": binding_list[0] if binding_list else "&none",
            "timeout_ms": int(timeout_m.group(1)) if timeout_m else 50,
            "layers": [int(x) for x in layers_m.group(1).split() if x.isdigit()] if layers_m else [],
        }
        combos.append(combo)
    return combos


def parse_keymap(path=KEYMAP_PATH):
    with open(path, "r") as f:
        content = strip_comments(f.read())

    block = find_node_block(content, "keymap")
    if not block:
        raise ValueError(f"keymap block not found in {path}")
    keymap = content[block[0]:block[1] + 1]

    layers = {}
    sensors = {}

    # Only look at direct layer children of the keymap node
    for label, node_name, body in parse_child_nodes(keymap):
        name_match = re.search(r'display-name\s*=\s*"([^"]+)"\s*;', body)
        layer_name = name_match.group(1) if name_match else node_name

        bindings_match = re.search(r'(?<!-)bindings\s*=\s*<(.*?)>\s*;', body, re.DOTALL)
        if not bindings_match:
            continue
        layers[layer_name] = split_bindings(bindings_match.group(1))

        sensor_match = re.search(r'sensor-bindings\s*=\s*<(.*?)>\s*;', body, re.DOTALL)
        if sensor_match:
            s_str = re.sub(r'\s+', ' ', sensor_match.group(1).strip())
            if s_str.startswith("&inc_dec_kp "):
                args = s_str[len("&inc_dec_kp "):].split()
                if len(args) >= 2:
                    sensors[layer_name] = {"up": f"&kp {args[0]}", "down": f"&kp {args[1]}"}
            elif re.fullmatch(r'&[A-Za-z0-9_]+', s_str):
                # Whole-encoder behavior (e.g. &rgb_encoder, &scroll_encoder)
                sensors[layer_name] = {"up": s_str, "down": s_str}

    return {
        "layers": layers,
        "sensors": sensors,
        "tap_dances": parse_tap_dances(content),
        "macros": parse_macros(content),
        "combos": parse_combos(content),
    }


def main():
    data = parse_keymap()
    if "--stdout" in sys.argv:
        print(json.dumps(data))
        return
    out = "temp_layout.json"
    if "-o" in sys.argv:
        out = sys.argv[sys.argv.index("-o") + 1]
    with open(out, "w") as f:
        json.dump(data, f, indent=2)
    print(f"{out} created successfully!")


if __name__ == "__main__":
    main()
