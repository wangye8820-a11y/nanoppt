import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

export const exportToPdf = async (slideRefs: (HTMLDivElement | null)[], topic: string) => {
    const validRefs = slideRefs.filter(ref => ref !== null) as HTMLDivElement[];
    if (validRefs.length === 0) return;

    try {
        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [1920, 1080] // standard 1080p
        });

        for (let i = 0; i < validRefs.length; i++) {
            const ref = validRefs[i];
            const canvas = await html2canvas(ref, { scale: 2, useCORS: true, backgroundColor: null });
            const imgData = canvas.toDataURL("image/jpeg", 0.95);
            
            if (i > 0) {
                pdf.addPage([1920, 1080], "landscape");
            }
            
            // Draw image filling the page
            pdf.addImage(imgData, "JPEG", 0, 0, 1920, 1080);
        }

        pdf.save(`${topic || "Presentation"}.pdf`);
    } catch (e) {
        console.error("Failed to export as PDF", e);
        alert("导出 PDF 失败");
    }
};
