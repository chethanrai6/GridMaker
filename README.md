# Drawing Grid Maker

A web-based tool that helps artists create accurate drawings by overlaying customizable grids on reference images.

## Features

- **Image Upload**: Upload any PNG or JPEG image
- **Customizable Grid**: Adjust columns, rows, and line thickness
- **Color Options**: Choose any line color for the grid
- **Diagonal Lines**: Optional diagonal guides for more precise reference
- **Toggle Grid**: Show/hide grid overlay as needed
- **Export**: Download the final image with grid as PNG

## How to Use

1. Open `index.html` in your web browser
2. Click "Choose File" to upload an image
3. Adjust grid settings:
   - Set number of columns and rows
   - Change line thickness using the slider
   - Select line color
   - Toggle diagonal lines or grid visibility
4. Click "Export as PNG" to download your gridded image

## Technologies Used

- HTML5 Canvas API
- Vanilla JavaScript
- CSS3 with modern styling

## Running Locally

Simply open `index.html` in any modern web browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server
```

Then navigate to `http://localhost:8000`

## Use Cases

- Drawing reference for artists
- Proportional sketching practice
- Grid method drawing technique
- Photo reference for painting
- Educational tool for art students

## License

MIT License - Feel free to use and modify for your projects!
