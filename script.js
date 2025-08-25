// Global variables
let canvasWidth = 1000;
let canvasHeight = 1000;
let bgColor = '#FFFFFF'; // Default to white for light mode
let strokeColor = '#000000'; // Default to black for light mode
let bgImage = null;
let useBgImage = false;
let isDarkMode = true; // Default to dark mode
let currentVariation = 1;
let color1 = '#000000';
let color2 = '#7B2EFF';
let blurDensity = 0;
let defaultBgImage = null;
let variation3Shapes = null; // Store shape positions for Variation 3
let isShuffling = false; // Track if we're shuffling shapes

// Dark mode management
function initDarkMode() {
    // Check localStorage for saved preference
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
        isDarkMode = savedMode === 'true';
    } else {
        // Check system preference
        isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    // Set initial colors based on theme
    if (isDarkMode) {
        bgColor = '#222222'; // Dark mode background
        strokeColor = '#FFFFFF';
    } else {
        bgColor = '#FFFFFF'; // Light mode background
        strokeColor = '#000000';
    }
    
    applyDarkMode();
    updateDarkModeIcons();
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode.toString());
    applyDarkMode();
    updateDarkModeIcons();
    logToConsole(`THEME: Switched to ${isDarkMode ? 'dark' : 'light'} mode`);
}

function applyDarkMode() {
    const html = document.documentElement;
    if (isDarkMode) {
        html.classList.add('dark');
        // Set dark mode colors for canvas
        if (bgColor === '#FFFFFF' && strokeColor === '#000000') {
            bgColor = '#222222';
            strokeColor = '#FFFFFF';
            updateColorSwatches();
            // Redraw with new colors
            drawBackground();
            drawGraphicElements();
        }
    } else {
        html.classList.remove('dark');
        // Set light mode colors for canvas
        if (bgColor === '#222222' && strokeColor === '#FFFFFF') {
            bgColor = '#FFFFFF';
            strokeColor = '#000000';
            updateColorSwatches();
            // Redraw with new colors
            drawBackground();
            drawGraphicElements();
        }
    }
}

function updateDarkModeIcons() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (darkModeToggle) {
        darkModeToggle.checked = isDarkMode;
    }
}

// Console logging function
function logToConsole(message) {
    const consoleLog = document.getElementById('consoleLog');
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.className = 'console-entry';
    logEntry.textContent = `[${timestamp}] ${message}`;
    consoleLog.appendChild(logEntry);
    consoleLog.scrollTop = consoleLog.scrollHeight;
}

// P5.js sketch
function setup() {
    const canvas = createCanvas(canvasWidth, canvasHeight);
    canvas.parent('canvas-area');
    
    // Load default background image for variation 3
    loadDefaultBackground();
    
    // Generate initial graphic
    drawBackground();
    drawGraphicElements();
    logToConsole('CANVAS: Canvas initialized and ready');
}

function loadDefaultBackground() {
    // Try to load default.png, fallback to generated pattern if not found
    defaultBgImage = loadImage('default.png', 
        function() {
            // Successfully loaded default.png
            logToConsole('VARIATION 3: Default background image loaded');
        },
        function() {
            // Failed to load default.png, create generated pattern
            logToConsole('VARIATION 3: Default image not found, using generated pattern');
            createDefaultBackground();
        }
    );
}

function createDefaultBackground() {
    // Create a simple gradient background for variation 3
    defaultBgImage = createGraphics(canvasWidth, canvasHeight);
    defaultBgImage.background(240);
    for (let i = 0; i < defaultBgImage.width; i += 50) {
        for (let j = 0; j < defaultBgImage.height; j += 50) {
            defaultBgImage.fill(255, 255, 255, 50);
            defaultBgImage.noStroke();
            defaultBgImage.ellipse(i, j, 30, 30);
        }
    }
}

function draw() {
    // Only draw once, not continuously
    noLoop();
}

function drawBackground() {
    if (currentVariation === 2) {
        // Variation 2: Background is handled in drawVariation2()
        return;
    } else if (currentVariation === 3) {
        // Variation 3: Use default background image or uploaded image with cropping and blur
        let imageToUse = defaultBgImage;
        if (useBgImage && bgImage) {
            imageToUse = bgImage;
        }
        
        if (imageToUse) {
            imageMode(CORNER);
            
            // Apply blur filter to background image
            if (blurDensity > 0) {
                drawingContext.filter = `blur(${blurDensity}px)`;
            }
            
            // Calculate dimensions to maintain aspect ratio and crop (same as Variation 1)
            const imgAspect = imageToUse.width / imageToUse.height;
            const canvasAspect = width / height;
            
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (imgAspect > canvasAspect) {
                // Image is wider than canvas - crop sides
                drawHeight = height;
                drawWidth = height * imgAspect;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            } else {
                // Image is taller than canvas - crop top/bottom
                drawWidth = width;
                drawHeight = width / imgAspect;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            }
            
            image(imageToUse, offsetX, offsetY, drawWidth, drawHeight);
            
            // Reset filter
            drawingContext.filter = 'none';
        } else {
            // Fallback to generated pattern if no image available
            imageMode(CORNER);
            image(createDefaultBackground(), 0, 0, width, height);
        }
    } else if (useBgImage && bgImage) {
        imageMode(CORNER);
        
        // Calculate dimensions to maintain aspect ratio and crop
        const imgAspect = bgImage.width / bgImage.height;
        const canvasAspect = width / height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (imgAspect > canvasAspect) {
            // Image is wider than canvas - crop sides
            drawHeight = height;
            drawWidth = height * imgAspect;
            offsetX = (width - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Image is taller than canvas - crop top/bottom
            drawWidth = width;
            drawHeight = width / imgAspect;
            offsetX = 0;
            offsetY = (height - drawHeight) / 2;
        }
        
        image(bgImage, offsetX, offsetY, drawWidth, drawHeight);
    } else {
        background(bgColor);
    }
}

function drawGraphicElements() {
    if (currentVariation === 1) {
        drawVariation1();
    } else if (currentVariation === 2) {
        drawVariation2();
    } else if (currentVariation === 3) {
        drawVariation3();
    }
}

function drawVariation1() {
    // Original variation: stroke shapes with background color
    stroke(strokeColor);
    strokeWeight(random(1, 2));
    noFill();
    
    // Draw one large circle (cropped out of screen)
    const circleSize = random(width * 0.8, width * 1.2);
    const circleX = width * 0.5 + random(-width * 0.2, width * 0.2);
    const circleY = height * 0.5 + random(-height * 0.2, height * 0.2);
    circle(circleX, circleY, circleSize);
    
    // Draw one large rounded rectangle (cropped out of screen) - positioned to intersect but not more than 50%
    const rectWidth = random(width * 0.7, width * 1.1);
    const rectHeight = random(height * 0.7, height * 1.1);
    
    // Calculate offset to ensure intersection but limit overlap to ~50%
    const maxOffset = min(rectWidth, rectHeight) * 0.25; // 25% of shape size for controlled intersection
    const rectX = width * 0.5 + random(-maxOffset, maxOffset);
    const rectY = height * 0.5 + random(-maxOffset, maxOffset);
    const cornerRadius = min(rectWidth, rectHeight) * 0.05;
    
    // Draw rounded rectangle using custom function
    drawRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
}

function drawVariation2() {
    // Variation 2: background = color1, shapes = color2, no stroke, overlap = color1
    
    // Set background to color1
    background(color1);
    
    // Draw one large circle (cropped out of screen)
    const circleSize = random(width * 0.8, width * 1.2);
    const circleX = width * 0.5 + random(-width * 0.2, width * 0.2);
    const circleY = height * 0.5 + random(-height * 0.2, height * 0.2);
    
    // Draw one large rounded rectangle (cropped out of screen)
    const rectWidth = random(width * 0.7, width * 1.1);
    const rectHeight = random(height * 0.7, height * 1.1);
    
    // Calculate offset to ensure intersection but limit overlap to ~50%
    const maxOffset = min(rectWidth, rectHeight) * 0.25;
    const rectX = width * 0.5 + random(-maxOffset, maxOffset);
    const rectY = height * 0.5 + random(-maxOffset, maxOffset);
    const cornerRadius = min(rectWidth, rectHeight) * 0.05;
    
    // Draw shapes with color2
    fill(color2);
    noStroke();
    circle(circleX, circleY, circleSize);
    drawFilledRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
    
    // Use canvas clipping to create intersection effect
    // First clip with circle, then draw rectangle with color1
    push();
    fill(color2);
    circle(circleX, circleY, circleSize);
    canvas.getContext("2d").clip();
    fill(color1);
    drawFilledRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
    pop();
}

function drawVariation3() {
    // Variation 3: white stroke with intersection clipping (blur 0 in intersection)
    stroke('#FFFFFF');
    strokeWeight(random(1, 2));
    noFill();
    
    // Use stored shapes or generate new ones
    let circleSize, circleX, circleY, rectWidth, rectHeight, rectX, rectY, cornerRadius;
    
    if (variation3Shapes && !isShuffling) {
        // Use stored positions
        circleSize = variation3Shapes.circleSize;
        circleX = variation3Shapes.circleX;
        circleY = variation3Shapes.circleY;
        rectWidth = variation3Shapes.rectWidth;
        rectHeight = variation3Shapes.rectHeight;
        rectX = variation3Shapes.rectX + rectWidth/2; // Convert back to center
        rectY = variation3Shapes.rectY + rectHeight/2; // Convert back to center
        cornerRadius = variation3Shapes.cornerRadius;
    } else {
        // Generate new shapes and store positions
        circleSize = random(width * 0.8, width * 1.2);
        circleX = width * 0.5 + random(-width * 0.2, width * 0.2);
        circleY = height * 0.5 + random(-height * 0.2, height * 0.2);
        
        rectWidth = random(width * 0.7, width * 1.1);
        rectHeight = random(height * 0.7, height * 1.1);
        
        const maxOffset = min(rectWidth, rectHeight) * 0.25;
        rectX = width * 0.5 + random(-maxOffset, maxOffset);
        rectY = height * 0.5 + random(-maxOffset, maxOffset);
        cornerRadius = min(rectWidth, rectHeight) * 0.05;
        
        // Store shape positions
        variation3Shapes = {
            circleSize: circleSize,
            circleX: circleX,
            circleY: circleY,
            rectWidth: rectWidth,
            rectHeight: rectHeight,
            rectX: rectX - rectWidth/2,
            rectY: rectY - rectHeight/2,
            cornerRadius: cornerRadius
        };
    }
    
    // If blur is enabled, use a different approach
    if (blurDensity > 0) {
        // Draw shapes with blur first
        drawingContext.filter = `blur(${blurDensity}px)`;
        circle(circleX, circleY, circleSize);
        drawRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
        drawingContext.filter = 'none';
        
        // Now draw sharp intersection areas using clipping
        // First clip with circle, then draw background image in intersection
        push();
        circle(circleX, circleY, circleSize);
        canvas.getContext("2d").clip();
        drawingContext.filter = 'none';
        // Draw the background image in the clipped area
        if (defaultBgImage || bgImage) {
            let img = bgImage || defaultBgImage;
            let imgAspect = img.width / img.height;
            let canvasAspect = width / height;
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (imgAspect > canvasAspect) {
                drawHeight = height;
                drawWidth = height * imgAspect;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = width;
                drawHeight = width / imgAspect;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            }
            
            imageMode(CORNER);
            image(img, offsetX, offsetY, drawWidth, drawHeight);
        }
        pop();
        
        // Then clip with rectangle, then draw background image in intersection
        push();
        drawRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
        canvas.getContext("2d").clip();
        drawingContext.filter = 'none';
        // Draw the background image in the clipped area
        if (defaultBgImage || bgImage) {
            let img = bgImage || defaultBgImage;
            let imgAspect = img.width / img.height;
            let canvasAspect = width / height;
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (imgAspect > canvasAspect) {
                drawHeight = height;
                drawWidth = height * imgAspect;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = width;
                drawHeight = width / imgAspect;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            }
            
            imageMode(CORNER);
            image(img, offsetX, offsetY, drawWidth, drawHeight);
        }
        pop();
    } else {
        // No blur, just draw shapes normally
        circle(circleX, circleY, circleSize);
        drawRoundedRect(rectX - rectWidth/2, rectY - rectHeight/2, rectWidth, rectHeight, cornerRadius);
    }
}

function drawRoundedRect(x, y, w, h, radius) {
    // Draw rounded rectangle using arcs and lines
    push();
    translate(x, y);
    
    // Top edge
    line(radius, 0, w - radius, 0);
    // Right edge
    line(w, radius, w, h - radius);
    // Bottom edge
    line(radius, h, w - radius, h);
    // Left edge
    line(0, radius, 0, h - radius);
    
    // Corners
    arc(radius, radius, radius * 2, radius * 2, PI, PI + HALF_PI);
    arc(w - radius, radius, radius * 2, radius * 2, PI + HALF_PI, TWO_PI);
    arc(w - radius, h - radius, radius * 2, radius * 2, 0, HALF_PI);
    arc(radius, h - radius, radius * 2, radius * 2, HALF_PI, PI);
    
    pop();
}

function drawFilledRoundedRect(x, y, w, h, radius) {
    // Draw filled rounded rectangle
    push();
    translate(x, y);
    
    // Main rectangle
    rect(radius, 0, w - 2 * radius, h);
    rect(0, radius, w, h - 2 * radius);
    
    // Corner circles
    circle(radius, radius, radius * 2);
    circle(w - radius, radius, radius * 2);
    circle(w - radius, h - radius, radius * 2);
    circle(radius, h - radius, radius * 2);
    
    pop();
}

function drawFilledRoundedRectInBuffer(buffer, x, y, w, h, radius) {
    // Draw filled rounded rectangle in a graphics buffer
    buffer.push();
    buffer.translate(x, y);
    
    // Main rectangle
    buffer.rect(radius, 0, w - 2 * radius, h);
    buffer.rect(0, radius, w, h - 2 * radius);
    
    // Corner circles
    buffer.circle(radius, radius, radius * 2);
    buffer.circle(w - radius, radius, radius * 2);
    buffer.circle(w - radius, h - radius, radius * 2);
    buffer.circle(radius, h - radius, radius * 2);
    
    buffer.pop();
}

function drawIntersectionAreas(circleX, circleY, circleSize, rectX, rectY, rectWidth, rectHeight, cornerRadius, color) {
    // Simple approach: draw small circles in the overlap area
    // This is a simplified intersection visualization
    fill(color);
    noStroke();
    
    // Draw a smaller circle in the center of the overlap area
    const overlapX = (circleX + rectX) / 2;
    const overlapY = (circleY + rectY) / 2;
    const overlapSize = min(circleSize, min(rectWidth, rectHeight)) * 0.3;
    
    circle(overlapX, overlapY, overlapSize);
}

function generateGraphic() {
    // Clear canvas and redraw
    drawBackground();
    drawGraphicElements();
    logToConsole('GRAPHIC: New graphic generated');
}

function resizeCanvas(newWidth, newHeight) {
    canvasWidth = newWidth;
    canvasHeight = newHeight;
    resizeCanvas(canvasWidth, canvasHeight);
    
    // Recreate default background for variation 3
    createDefaultBackground();
    
    // Canvas will automatically scale with the container
    
    // Redraw with new canvas size
    drawBackground();
    drawGraphicElements();
    updateCanvasDimensions();
    logToConsole(`CANVAS: Resized to ${newWidth}x${newHeight}`);
}

function updateCanvasDimensions() {
    const dimensionsElement = document.getElementById('canvasDimensions');
    if (dimensionsElement) {
        dimensionsElement.textContent = `${canvasWidth} x ${canvasHeight}`;
    }
}

// Color swatch management
function updateColorSwatches() {
    // Update background color swatches
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.classList.remove('active');
        if (swatch.dataset.color === bgColor) {
            swatch.classList.add('active');
        }
    });
    
    // Update stroke color swatches
    document.querySelectorAll('.stroke-swatch').forEach(swatch => {
        swatch.classList.remove('active');
        if (swatch.dataset.color === strokeColor) {
            swatch.classList.add('active');
        }
    });
}

function updateVariation2Swatches() {
    // Update color1 swatches
    document.querySelectorAll('.color1-swatch').forEach(swatch => {
        swatch.classList.remove('active');
        if (swatch.dataset.color === color1) {
            swatch.classList.add('active');
        }
    });
    
    // Update color2 swatches
    document.querySelectorAll('.color2-swatch').forEach(swatch => {
        swatch.classList.remove('active');
        if (swatch.dataset.color === color2) {
            swatch.classList.add('active');
        }
    });
}

function switchTab(tabName) {
    // Update current variation based on tab
    if (tabName === 'variation1') {
        currentVariation = 1;
    } else if (tabName === 'variation2') {
        currentVariation = 2;
    } else if (tabName === 'variation3') {
        currentVariation = 3;
    }
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Update swatches for variation 2
    if (currentVariation === 2) {
        updateVariation2Swatches();
    }
    
    // Redraw with new variation
    drawBackground();
    drawGraphicElements();
    
    logToConsole(`TAB: Switched to ${tabName}`);
}

// DOM event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dark mode
    initDarkMode();
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.addEventListener('change', toggleDarkMode);
    
    // Canvas size selector
    const canvasSizeSelect = document.getElementById('canvasSize');
    canvasSizeSelect.addEventListener('change', function() {
        const [width, height] = this.value.split('x').map(Number);
        resizeCanvas(width, height);
    });
    
    // Background color swatches
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', function() {
            bgColor = this.dataset.color;
            useBgImage = false;
            bgImage = null;
            // Redraw with new background
            drawBackground();
            drawGraphicElements();
            updateColorSwatches();
            logToConsole(`BACKGROUND: Changed to ${bgColor}`);
        });
    });
    
    // Upload buttons for different variations
    const uploadBtn1 = document.getElementById('uploadBtn1');
    uploadBtn1.addEventListener('click', function() {
        document.getElementById('bgImageUpload1').click();
    });
    
    const uploadBtn3 = document.getElementById('uploadBtn3');
    uploadBtn3.addEventListener('click', function() {
        document.getElementById('bgImageUpload3').click();
    });
    
    // Background image upload for variation 1
    const bgImageUpload1 = document.getElementById('bgImageUpload1');
    bgImageUpload1.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                bgImage = loadImage(event.target.result, function() {
                    useBgImage = true;
                    drawBackground();
                    drawGraphicElements();
                    logToConsole(`VARIATION 1: Background image uploaded - ${file.name}`);
                });
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Background image upload for variation 3
    const bgImageUpload3 = document.getElementById('bgImageUpload3');
    bgImageUpload3.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                bgImage = loadImage(event.target.result, function() {
                    useBgImage = true;
                    if (currentVariation === 3) {
                        drawBackground();
                        drawGraphicElements();
                    }
                    logToConsole(`VARIATION 3: Background image uploaded - ${file.name}`);
                });
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Stroke color swatches
    document.querySelectorAll('.stroke-swatch').forEach(swatch => {
        swatch.addEventListener('click', function() {
            strokeColor = this.dataset.color;
            // Redraw with new stroke color
            drawBackground();
            drawGraphicElements();
            updateColorSwatches();
            logToConsole(`STROKE: Changed to ${strokeColor}`);
        });
    });
    
    // Shuffle button
    const shuffleBtn = document.getElementById('shuffleBtn');
    shuffleBtn.addEventListener('click', function() {
        // Set shuffling flag to generate new shapes
        isShuffling = true;
        // Clear stored shapes for Variation 3
        variation3Shapes = null;
        // Clear canvas and redraw
        drawBackground();
        drawGraphicElements();
        // Reset shuffling flag
        isShuffling = false;
        logToConsole('GRAPHIC: New graphic generated');
        showSuccessMessage('Graphic refreshed!');
    });
    
    // Download button
    const downloadBtn = document.getElementById('downloadBtn');
    downloadBtn.addEventListener('click', function() {
        downloadCanvas();
    });
    
    // Console controls
    const clearConsole = document.getElementById('clearConsole');
    clearConsole.addEventListener('click', function() {
        const consoleLog = document.getElementById('consoleLog');
        consoleLog.innerHTML = '';
        logToConsole('CONSOLE: Log cleared');
    });
    
    const hideConsole = document.getElementById('hideConsole');
    hideConsole.addEventListener('click', function() {
        const consoleSection = document.querySelector('.bg-card:last-child');
        consoleSection.style.display = consoleSection.style.display === 'none' ? 'block' : 'none';
        logToConsole('CONSOLE: Toggle visibility');
    });
    
    // Initialize color swatches and canvas
    updateColorSwatches();
    updateVariation2Swatches();
    
    // Tab navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Variation 2 color controls
    document.querySelectorAll('.color1-swatch').forEach(swatch => {
        swatch.addEventListener('click', function() {
            color1 = this.dataset.color;
            updateVariation2Swatches();
            if (currentVariation === 2) {
                drawBackground();
                drawGraphicElements();
            }
            logToConsole(`VARIATION 2: Color 1 changed to ${color1}`);
        });
    });
    
    document.querySelectorAll('.color2-swatch').forEach(swatch => {
        swatch.addEventListener('click', function() {
            color2 = this.dataset.color;
            updateVariation2Swatches();
            if (currentVariation === 2) {
                drawBackground();
                drawGraphicElements();
            }
            logToConsole(`VARIATION 2: Color 2 changed to ${color2}`);
        });
    });
    
    // Variation 3 blur slider
    const blurSlider = document.getElementById('blurSlider');
    const blurValue = document.getElementById('blurValue');
    blurSlider.addEventListener('input', function() {
        blurDensity = parseInt(this.value);
        blurValue.textContent = blurDensity;
        if (currentVariation === 3) {
            drawBackground();
            drawVariation3(); // Will use stored shapes since isShuffling is false
        }
        logToConsole(`VARIATION 3: Background blur changed to ${blurDensity}px`);
    });

    updateCanvasDimensions();
    
    // Generate initial graphic with correct theme colors
    setTimeout(() => {
        drawBackground();
        drawGraphicElements();
    }, 100);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (localStorage.getItem('darkMode') === null) {
            isDarkMode = e.matches;
            applyDarkMode();
            updateDarkModeIcons();
            logToConsole(`THEME: System preference changed to ${isDarkMode ? 'dark' : 'light'} mode`);
        }
    });
});

function downloadCanvas() {
    // Use P5.js saveCanvas function to get full resolution
    saveCanvas(`graphic-muse-${Date.now()}`, 'png');
    
    showSuccessMessage('Download started!');
    logToConsole('DOWNLOAD: PNG file generated');
}

function showSuccessMessage(message) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = message;
    
    document.body.appendChild(successMessage);
    
    // Show message
    setTimeout(() => {
        successMessage.classList.add('show');
    }, 100);
    
    // Hide message after 3 seconds
    setTimeout(() => {
        successMessage.classList.remove('show');
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.remove();
            }
        }, 300);
    }, 3000);
}

// Initialize with default settings
window.addEventListener('load', function() {
    // Set default values
    document.getElementById('canvasSize').value = '1000x1000';
    logToConsole('APP: Graphic Muse Generator loaded successfully');
});
