#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/devicetree.h>
#include <zephyr/logging/log.h>

#include <dt-bindings/zmk/rgb.h>
#include <zmk/behavior.h>
#include <zmk/event_manager.h>
#include <zmk/events/layer_state_changed.h>
#include <zmk/events/position_state_changed.h>
#include <zmk/keymap.h>
#include <zmk/rgb_underglow.h>

LOG_MODULE_DECLARE(zmk, CONFIG_ZMK_LOG_LEVEL);

#if IS_ENABLED(CONFIG_ZMK_RGB_UNDERGLOW) &&                                                        \
    (!IS_ENABLED(CONFIG_ZMK_SPLIT) || IS_ENABLED(CONFIG_ZMK_SPLIT_ROLE_CENTRAL))

/*
 * Per-layer static RGB colors in HSB:
 *   h: Hue        (0 - 360) -> 0=Red, 60=Yellow, 120=Green, 180=Cyan, 240=Blue, 300=Magenta
 *   s: Saturation (0 - 100)
 *   b: Brightness (0 - 100) -> 0 turns RGB off on that layer (saves battery)
 */
static const struct zmk_led_hsb layer_colors[] = {
    [0] = { .h = 0,   .s = 0,   .b = 0  }, // Layer 0 (QWERTY): Off
    [1] = { .h = 120, .s = 100, .b = 20 }, // Layer 1 (NUMBER): Static Green
    [2] = { .h = 240, .s = 100, .b = 20 }, // Layer 2 (SYMBOL): Static Blue
    [3] = { .h = 0,   .s = 100, .b = 20 }, // Layer 3 (Fn):     Static Red
};

static bool effect_initialized = false;

static void invoke_rgb(uint32_t param1, uint32_t param2) {
    struct zmk_behavior_binding binding = {
        .behavior_dev = DEVICE_DT_NAME(DT_NODELABEL(rgb_ug)),
        .param1 = param1,
        .param2 = param2,
    };
    struct zmk_behavior_binding_event event = {
        .layer = 0,
        .position = 0,
        .timestamp = k_uptime_get(),
#if IS_ENABLED(CONFIG_ZMK_SPLIT)
        .source = ZMK_POSITION_STATE_CHANGE_SOURCE_LOCAL,
#endif
    };

    zmk_behavior_invoke_binding(&binding, event, true);
}

static void update_layer_rgb(void) {
    zmk_keymap_layer_index_t layer = zmk_keymap_highest_layer_active();
    if (layer >= ARRAY_SIZE(layer_colors)) {
        return;
    }

    struct zmk_led_hsb color = layer_colors[layer];

    if (color.b == 0) {
        bool is_on = false;
        if (zmk_rgb_underglow_get_state(&is_on) == 0 && is_on) {
            invoke_rgb(RGB_OFF_CMD, 0);
        }
        return;
    }

    if (!effect_initialized) {
        invoke_rgb(RGB_EFS_CMD, 0); // Effect 0 = Solid static color
        effect_initialized = true;
    }

    invoke_rgb(RGB_COLOR_HSB_CMD, RGB_COLOR_HSB_VAL(color.h, color.s, color.b));

    bool is_on = false;
    if (zmk_rgb_underglow_get_state(&is_on) == 0 && !is_on) {
        invoke_rgb(RGB_ON_CMD, 0);
    }
}

static int layer_rgb_listener(const zmk_event_t *eh) {
    update_layer_rgb();
    return ZMK_EV_EVENT_BUBBLE;
}

ZMK_LISTENER(layer_rgb, layer_rgb_listener);
ZMK_SUBSCRIPTION(layer_rgb, zmk_layer_state_changed);

#endif
