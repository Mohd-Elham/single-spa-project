export function injectStarStyles() {
  const style = document.createElement("style");
  style.textContent = `
    .yellow-star {
      width: 30px;
      height: 30px;
      display: inline-block;
      background-color: yellow;
      clip-path: polygon(
        50% 0%, 61% 35%, 98% 35%, 
        68% 57%, 79% 91%, 50% 70%, 
        21% 91%, 32% 57%, 2% 35%, 
        39% 35%
      );
    }
  `;
  document.head.appendChild(style);
}
