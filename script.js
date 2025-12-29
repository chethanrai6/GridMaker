// Get references to all our HTML elements
const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');

const imageLoader = document.getElementById('imageLoader');
const numColsInput = document.getElementById('numCols');
const numRowsInput = document.getElementById('numRows');
const lineThicknessInput = document.getElementById('lineThickness');
const lineColorInput = document.getElementById('lineColor');
const diagonalLinesCheckbox = document.getElementById('diagonalLines');
const gridVisibleCheckbox = document.getElementById('gridVisible');
const exportBtn = document.getElementById('exportBtn');

// A variable to store the uploaded image object
let currentImage = null;

// --- EVENT LISTENERS ---
// When any setting is changed, redraw the canvas
imageLoader.addEventListener('change', handleImageUpload);
numColsInput.addEventListener('input', drawCanvas);
numRowsInput.addEventListener('input', drawCanvas);
lineThicknessInput.addEventListener('input', drawCanvas);
lineColorInput.addEventListener('input', drawCanvas);
diagonalLinesCheckbox.addEventListener('change', drawCanvas);
gridVisibleCheckbox.addEventListener('change', drawCanvas);
exportBtn.addEventListener('click', exportImage);

// --- FUNCTIONS ---

// Function to handle the user uploading an image
function handleImageUpload(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            currentImage = img;
            // Set canvas size to match the image size
            canvas.width = img.width;
            canvas.height = img.height;
            drawCanvas();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// The main drawing function
function drawCanvas() {
    // Clear the entire canvas first
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the uploaded image if it exists
    if (currentImage) {
        ctx.drawImage(currentImage, 0, 0, canvas.width, canvas.height);
    }

    // Check if the grid should be visible
    if (!gridVisibleCheckbox.checked) {
        return; // Stop here if the grid is hidden
    }

    // Get all current grid settings from the input fields
    const numCols = parseInt(numColsInput.value);
    const numRows = parseInt(numRowsInput.value);
    const lineThickness = parseInt(lineThicknessInput.value);
    const lineColor = lineColorInput.value;
    const showDiagonals = diagonalLinesCheckbox.checked;

    const cellWidth = canvas.width / numCols;
    const cellHeight = canvas.height / numRows;

    // Set line styles
    ctx.lineWidth = lineThickness;
    ctx.strokeStyle = lineColor;

    ctx.beginPath(); // Start drawing path

    // Draw vertical lines
    for (let i = 1; i < numCols; i++) {
        ctx.moveTo(i * cellWidth, 0);
        ctx.lineTo(i * cellWidth, canvas.height);
    }

    // Draw horizontal lines
    for (let i = 1; i < numRows; i++) {
        ctx.moveTo(0, i * cellHeight);
        ctx.lineTo(canvas.width, i * cellHeight);
    }

    // Draw diagonal lines if checked
    if (showDiagonals) {
        for (let row = 0; row < numRows; row++) {
            for (let col = 0; col < numCols; col++) {
                ctx.moveTo(col * cellWidth, row * cellHeight);
                ctx.lineTo((col + 1) * cellWidth, (row + 1) * cellHeight);
            }
        }
    }

    ctx.stroke(); // Render all the lines at once
}

// Function to export the canvas as a PNG file
function exportImage() {
    const link = document.createElement('a');
    link.download = 'drawing-grid.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// Initial draw when the page loads
drawCanvas();