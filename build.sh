#!/bin/bash
set -e

# Config
REPO_ROOT="$(pwd)"
WORKSPACE_DIR="${REPO_ROOT}/.zmk-workspace"
FIRMWARE_DIR="${REPO_ROOT}/firmware"
DOCKER_IMG="zmkfirmware/zmk-build-arm:stable"

echo "=== ZMK Local Build Setup ==="

# 1. Initialize West workspace if it doesn't exist
if [ ! -d "${WORKSPACE_DIR}/zmk" ]; then
    echo "Initializing ZMK Workspace in ${WORKSPACE_DIR}..."
    mkdir -p "${WORKSPACE_DIR}"
    
    echo "Pulling ZMK Docker Image..."
    docker pull ${DOCKER_IMG}
    
    echo "Running west init..."
    # We map your repo's config to /config so it uses your west.yml
    docker run --rm -v "${WORKSPACE_DIR}:/workspace" -v "${REPO_ROOT}:/config" -w /workspace ${DOCKER_IMG} \
        west init -l /config/config
    
    echo "Updating West modules (this might take a few minutes)..."
    docker run --rm -v "${WORKSPACE_DIR}:/workspace" -v "${REPO_ROOT}:/config" -w /workspace ${DOCKER_IMG} \
        west update
    
    docker run --rm -v "${WORKSPACE_DIR}:/workspace" -v "${REPO_ROOT}:/config" -w /workspace ${DOCKER_IMG} \
        west zephyr-export
fi

mkdir -p "${FIRMWARE_DIR}"

# 2. Build the Left Half (with Studio RPC enabled)
echo "Building Eyelash Corne (Left)..."
docker run --rm \
    -v "${WORKSPACE_DIR}:/workspace" \
    -v "${REPO_ROOT}:/config" \
    -w /workspace/zmk/app \
    ${DOCKER_IMG} \
    west build -d build/left -p -b eyelash_corne_left -- -DSHIELD=nice_view -DZMK_CONFIG=/config/config -S studio-rpc-usb-uart -DCONFIG_ZMK_STUDIO=y -DCONFIG_ZMK_STUDIO_LOCKING=n

cp "${WORKSPACE_DIR}/zmk/app/build/left/zephyr/zmk.uf2" "${FIRMWARE_DIR}/eyelash_corne_left.uf2"
echo "Copied Left firmware to ${FIRMWARE_DIR}/eyelash_corne_left.uf2"

# 3. Build the Right Half
echo "Building Eyelash Corne (Right)..."
docker run --rm \
    -v "${WORKSPACE_DIR}:/workspace" \
    -v "${REPO_ROOT}:/config" \
    -w /workspace/zmk/app \
    ${DOCKER_IMG} \
    west build -d build/right -p -b eyelash_corne_right -- -DSHIELD=nice_view -DZMK_CONFIG=/config/config

cp "${WORKSPACE_DIR}/zmk/app/build/right/zephyr/zmk.uf2" "${FIRMWARE_DIR}/eyelash_corne_right.uf2"
echo "Copied Right firmware to ${FIRMWARE_DIR}/eyelash_corne_right.uf2"

# 4. Build Settings Reset (for nice_nano_v2)
echo "Building Settings Reset..."
docker run --rm \
    -v "${WORKSPACE_DIR}:/workspace" \
    -v "${REPO_ROOT}:/config" \
    -w /workspace/zmk/app \
    ${DOCKER_IMG} \
    west build -d build/reset -p -b nice_nano_v2 -- -DSHIELD=settings_reset -DZMK_CONFIG=/config/config

cp "${WORKSPACE_DIR}/zmk/app/build/reset/zephyr/zmk.uf2" "${FIRMWARE_DIR}/settings_reset.uf2"
echo "Copied Settings Reset firmware to ${FIRMWARE_DIR}/settings_reset.uf2"

echo "=== Build Complete ==="
echo "You can find your .uf2 files in the firmware/ directory."
