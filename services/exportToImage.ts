import html2canvas from "html2canvas";

export const exportToLongImage = async (slideRefs: (HTMLDivElement | null)[], topic: string) => {
    // We need to render all slides to canvases and stitch them together
    const validRefs = slideRefs.filter(ref => ref !== null) as HTMLDivElement[];
    if (validRefs.length === 0) return;

    try {
        const canvases = await Promise.all(
            validRefs.map(ref => html2canvas(ref, { scale: 2, useCORS: true, backgroundColor: null }))
        );

        if (canvases.length === 0) return;

        // Calculate total height and max width
        const totalHeight = canvases.reduce((sum, canvas) => sum + canvas.height, 0);
        const maxWidth = Math.max(...canvases.map(c => c.width));

        // Create a final canvas
        const finalCanvas = document.createElement("canvas");
        finalCanvas.width = maxWidth;
        finalCanvas.height = totalHeight;

        const ctx = finalCanvas.getContext("2d");
        if (!ctx) return;

        // Draw each canvas onto the final canvas
        let currentY = 0;
        canvases.forEach(canvas => {
            // center the canvas if it's smaller than max width
            const xOffset = (maxWidth - canvas.width) / 2;
            ctx.drawImage(canvas, xOffset, currentY);
            currentY += canvas.height;
        });

        // Trigger download
        const url = finalCanvas.toDataURL("image/jpeg", 0.9);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${topic || "Presentation"}_长图.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } catch (e) {
        console.error("Failed to export as long image", e);
        alert("导出长图失败");
    }
};
