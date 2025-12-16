import { Request, Response } from 'express';
import { generateAstrologyInsight } from '../services/ai.service';

export const handleChat = async (req: Request, res: Response): Promise<void> => {
    const { message, userContext } = req.body;

    try {
        const insight = await generateAstrologyInsight(message, userContext);

        // Simulate thinking delay for better UX if using mock
        if (insight.source === 'mock') {
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        res.json({
            type: 'system',
            content: insight.content,
            source: insight.source,
            timestamp: new Date()
        });
    } catch (error) {
        console.error("Chat Error:", error);
        res.status(500).json({ error: "Failed to consult the stars." });
    }
};
