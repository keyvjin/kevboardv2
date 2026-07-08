import json
import sys
import re
import os

KEYMAP_PATH = "boards/arm/eyelash_corne/eyelash_corne.keymap"
JSON_PATH = "temp_layout.json"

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
    if not layers:
        print("No layers found in JSON.")
        sys.exit(1)

    with open(KEYMAP_PATH, "r") as f:
        content = f.read()

    # Find the start of keymap {
    keymap_start = content.find("keymap {")
    if keymap_start == -1:
        print("keymap block not found")
        sys.exit(1)

    # Find the end of keymap block
    brace_count = 0
    keymap_end = -1
    for i in range(keymap_start, len(content)):
        if content[i] == '{': brace_count += 1
        elif content[i] == '}':
            brace_count -= 1
            if brace_count == 0:
                keymap_end = i
                break

    if keymap_end == -1:
        print("could not parse keymap block")
        sys.exit(1)

    # Generate new keymap inner content
    new_keymap = 'keymap {\n        compatible = "zmk,keymap";\n\n'
    
    for i, (layer_name, keys) in enumerate(layers.items()):
        new_keymap += f'        layer_{i} {{\n'
        new_keymap += f'            display-name = "{layer_name}";\n'
        new_keymap += f'            bindings = <\n'
        
        # Format keys safely up to 8 per line
        for j in range(0, len(keys), 8):
            row = " ".join([k.ljust(15) for k in keys[j:j+8]])
            new_keymap += "            " + row + "\n"
            
        new_keymap += f'            >;\n'
        
        # Sensor bindings
        if layer_name in sensors:
            s_data = sensors[layer_name]
            up_val = s_data.get("up", "&kp C_VOL_UP")
            down_val = s_data.get("down", "&kp C_VOL_DN")
            if up_val == "&rgb_encoder" or down_val == "&rgb_encoder":
                sensor_str = "&rgb_encoder"
            else:
                up_clean = up_val.replace("&kp ", "") if up_val.startswith("&kp ") else up_val
                down_clean = down_val.replace("&kp ", "") if down_val.startswith("&kp ") else down_val
                sensor_str = f"&inc_dec_kp {up_clean} {down_clean}"
            new_keymap += f'            sensor-bindings = <{sensor_str}>;\n'
            
        new_keymap += '        };\n\n'

    new_keymap += '    }'

    # Replace old keymap with new generated block
    content = content[:keymap_start] + new_keymap + content[keymap_end+1:]

    with open(KEYMAP_PATH, "w") as f:
        f.write(content)
        
    print("Successfully rebuilt keymap block!")

if __name__ == "__main__":
    main()
