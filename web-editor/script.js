document.addEventListener('DOMContentLoaded', () => {
    const keyboardLayout = document.getElementById('keyboardLayout');
    
    // Example split keyboard layout generation for Corne/Eyelash
    // A simple grid for demonstration: 6 columns left, 1 gap, 6 columns right
    keyboardLayout.style.gridTemplateColumns = `repeat(13, 60px)`; 
    
    const keyLabels = [
        "TAB", "Q", "W", "E", "R", "T", "", "Y", "U", "I", "O", "P", "BSPC",
        "CTRL", "A", "S", "D", "F", "G", "", "H", "J", "K", "L", ";", "'",
        "SHIFT", "Z", "X", "C", "V", "B", "", "N", "M", ",", ".", "/", "ESC",
        "", "", "", "GUI", "LWR", "SPC", "", "ENT", "RSE", "ALT", "", "", ""
    ];

    keyLabels.forEach(label => {
        if (label === "") {
            // Gap between halves or empty space
            const gap = document.createElement('div');
            keyboardLayout.appendChild(gap);
        } else {
            const key = document.createElement('div');
            key.className = 'key';
            key.textContent = label;
            
            // Interaction micro-animation
            key.addEventListener('click', () => {
                key.style.borderColor = '#8b5cf6';
                key.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    key.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                    key.style.transform = 'scale(1)';
                }, 150);
            });
            
            keyboardLayout.appendChild(key);
        }
    });

    // Layer switching logic
    const layers = document.querySelectorAll('.layer-list li');
    layers.forEach(layer => {
        layer.addEventListener('click', () => {
            layers.forEach(l => l.classList.remove('active'));
            layer.classList.add('active');
            // Advanced feature: update keyLabels based on layer here
        });
    });
});
