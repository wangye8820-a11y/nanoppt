import pptxgen from "pptxgenjs";
import { SlideData, SlideLayout } from "../types";

export const exportToPptx = async (slides: SlideData[], topic: string) => {
    const pres = new pptxgen();
    
    pres.author = "NanoPPT";
    pres.company = "NanoPPT Generator";
    pres.title = topic || "Presentation";

    // Set standard 16:9 layout
    pres.layout = "LAYOUT_16x9";

    slides.forEach((slideData) => {
        const slide = pres.addSlide();
        
        // Basic background
        slide.background = { color: "09090B" }; // dark background
        
        switch (slideData.layout) {
            case SlideLayout.TITLE_HERO:
            case SlideLayout.QUOTE_EMPHASIS:
                slide.addText(slideData.title, {
                    x: "10%",
                    y: "40%",
                    w: "80%",
                    h: 1.5,
                    fontSize: 44,
                    bold: true,
                    color: "FFFFFF",
                    align: "center",
                });
                if (slideData.subtitle) {
                    slide.addText(slideData.subtitle, {
                        x: "10%",
                        y: "60%",
                        w: "80%",
                        h: 1.0,
                        fontSize: 24,
                        color: "A1A1AA",
                        align: "center",
                    });
                }
                break;

            case SlideLayout.SPLIT_CONTENT:
            case SlideLayout.CARD_GRID:
            case SlideLayout.BENTO_BOX:
            case SlideLayout.TIMELINE_FLOW:
            default:
                // Standard Title
                slide.addText(slideData.title, {
                    x: "5%",
                    y: "5%",
                    w: "90%",
                    h: 1.0,
                    fontSize: 32,
                    bold: true,
                    color: "FFFFFF",
                });
                if (slideData.subtitle) {
                    slide.addText(slideData.subtitle, {
                        x: "5%",
                        y: "15%",
                        w: "90%",
                        h: 0.5,
                        fontSize: 18,
                        color: "A1A1AA",
                    });
                }

                // Bullets or body content
                if (slideData.bulletPoints && slideData.bulletPoints.length > 0) {
                    slide.addText(
                        slideData.bulletPoints.map(t => ({ text: t })),
                        {
                            x: "5%",
                            y: "25%",
                            w: "90%",
                            h: "60%",
                            fontSize: 20,
                            color: "FAFAFA",
                            bullet: true,
                            margin: 10,
                            lineSpacing: 30,
                        }
                    );
                } else if (slideData.contentBlocks && slideData.contentBlocks.length > 0) {
                    let yPos = 25;
                    slideData.contentBlocks.forEach((block: any, idx: number) => {
                        slide.addText(block.title, {
                            x: "5%",
                            y: `${yPos}%`,
                            w: "40%",
                            h: 0.5,
                            fontSize: 20,
                            bold: true,
                            color: "3B82F6",
                        });
                        slide.addText(block.body, {
                            x: "5%",
                            y: `${yPos + 8}%`,
                            w: "40%",
                            h: 1.5,
                            fontSize: 16,
                            color: "FAFAFA",
                        });
                        yPos += 30; // very basic stacking
                    });
                }
                break;
        }
    });

    try {
        await pres.writeFile({ fileName: `${topic || "Presentation"}.pptx` });
    } catch (e) {
        console.error("Failed to export PPTX", e);
    }
};
