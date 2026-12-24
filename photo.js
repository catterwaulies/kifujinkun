function arrangeFlexGrid(containerSelector, targetRowHeight = 250) {
  const container = document.querySelector(containerSelector);
  const items = Array.from(container.querySelectorAll(".photo-item"));

  items.forEach((item) => {
    const img = item.querySelector("img");

    const applyFlexMath = () => {
      // Calculate the image's natural aspect ratio
      const aspectRatio = img.naturalWidth / img.naturalHeight;

      // Set the ideal width based on your desired row height
      const idealWidth = targetRowHeight * aspectRatio;

      // flex-grow = aspectRatio (wider images take up proportionally more space)
      // flex-shrink = 1
      // flex-basis = idealWidth in pixels
      item.style.flex = `${aspectRatio} 1 ${idealWidth}px`;
    };

    // Run immediately if the image is already cached, otherwise wait for load
    if (img.complete && img.naturalWidth > 0) {
      applyFlexMath();
    } else {
      img.addEventListener("load", applyFlexMath);
    }
  });
}

// Initialize the grid with a target row height of 240px
arrangeFlexGrid("#photoGrid", 100);
