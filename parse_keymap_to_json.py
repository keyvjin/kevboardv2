import re
import json

with open("boards/arm/eyelash_corne/eyelash_corne.keymap", "r") as f:
    content = f.read()

layers = {}
sensors = {}

# Match layer blocks
layer_blocks = re.finditer(r'([a-zA-Z0-9_]+)\s*\{([^}]*)\};', content)

for match in layer_blocks:
    layer_node_name = match.group(1)
    if layer_node_name in ["rgb_encoder", "keymap"]:
        continue
        
    block = match.group(2)
    
    # Get display-name
    name_match = re.search(r'display-name\s*=\s*"([^"]+)";', block)
    if not name_match:
        continue
    layer_name = name_match.group(1)
    
    # Get bindings
    bindings_match = re.search(r'bindings\s*=\s*<\s*(.*?)\s*>;', block, re.DOTALL)
    if bindings_match:
        bindings_str = bindings_match.group(1)
        # Split by '&' and ignore empty
        parts = [p.strip() for p in bindings_str.split('&') if p.strip()]
        # Re-attach '&' and normalize spaces
        keys = ["&" + re.sub(r'\s+', ' ', p) for p in parts]
        layers[layer_name] = keys
        
    # Get sensor-bindings
    sensor_match = re.search(r'sensor-bindings\s*=\s*<\s*(.*?)\s*>;', block, re.DOTALL)
    if sensor_match:
        s_str = sensor_match.group(1).strip()
        if s_str:
            if s_str.startswith("&inc_dec_kp "):
                args = s_str.replace("&inc_dec_kp ", "").strip().split()
                if len(args) >= 2:
                    sensors[layer_name] = {"up": f"&kp {args[0]}", "down": f"&kp {args[1]}"}
            elif s_str == "&rgb_encoder":
                sensors[layer_name] = {"up": "&rgb_encoder", "down": "&rgb_encoder"}
                
data = {"layers": layers, "sensors": sensors}
with open("temp_layout.json", "w") as f:
    json.dump(data, f, indent=2)

print("temp_layout.json created successfully!")
