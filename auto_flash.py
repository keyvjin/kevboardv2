import os
import glob
import shutil
import getpass
import sys
import json

def get_mount():
    user = getpass.getuser()
    
    # Check common mount points for INFO_UF2.TXT
    possible_bases = [
        f"/media/{user}",
        f"/run/media/{user}",
        "/mnt"
    ]
    
    for base in possible_bases:
        if not os.path.exists(base):
            continue
        try:
            for d in os.listdir(base):
                full_path = os.path.join(base, d)
                if os.path.isdir(full_path):
                    if os.path.exists(os.path.join(full_path, "INFO_UF2.TXT")):
                        return full_path
        except Exception:
            pass
            
    # Fallback to hardcoded checks if permissions issue prevented listdir on parent
    possible_mounts = [
        f"/media/{user}/NICENANO",
        f"/run/media/{user}/NICENANO",
        f"/media/{user}/RPI-RP2",
        f"/run/media/{user}/RPI-RP2",
        "/mnt/d", "/mnt/e", "/mnt/f", "/mnt/g"
    ]
    
    for mount in possible_mounts:
        if os.path.exists(os.path.join(mount, "INFO_UF2.TXT")):
            return mount
            
    return None

def main():
    if "--check" in sys.argv:
        mount = get_mount()
        compiled = os.path.exists("firmware/eyelash_corne_left.uf2")
        print(json.dumps({"drive": mount, "compiled": compiled}))
        return
        
    print("Checking for plugged-in keyboard...")
    target_mount = get_mount()
            
    if not target_mount:
        print("Keyboard not detected in bootloader mode (looking for INFO_UF2.TXT).")
        print("Please double tap reset to flash manually.")
        sys.exit(1)

    # We default to left firmware as it's the central controller.
    # If the user wants to flash right, we can extend this later.
    firmware_path = "firmware/eyelash_corne_left.uf2"
    if not os.path.exists(firmware_path):
        print(f"Firmware {firmware_path} not found!")
        sys.exit(1)
        
    print(f"Keyboard detected at {target_mount}. Copying firmware...")
    try:
        shutil.copy2(firmware_path, target_mount)
        print("Successfully flashed keyboard!")
        # The microcontroller will automatically restart and unmount itself once the UF2 is copied.
    except Exception as e:
        print(f"Failed to copy firmware: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
