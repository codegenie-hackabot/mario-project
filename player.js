// Placeholder player movement and gravity

class Player {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.vy = 0;
    this.speed = 5;
    this.gravity = 0.5;
  }

  update(input) {
    // Simple left/right handling (arrow keys)
    if (input.isKeyDown('ArrowLeft')) {
      this.x -= this.speed;
    }
    if (input.isKeyDown('ArrowRight')) {
      this.x += this.speed;
    }
    // Apply gravity each frame
    this.vy += this.gravity;
    this.y += this.vy;
    // Stop at ground level (y = 0)
    if (this.y > 0) {
      this.y = 0;
      this.vy = 0;
    }
  }
}

export default Player;
