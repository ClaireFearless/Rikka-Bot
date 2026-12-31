import { executeAiRequest } from '../../libs/aiModels.js';

export default {
    command: ['gemini', 'geminiai', 'googleai'],
    category: 'ai',
    description: 'Bertanya atau berinteraksi dengan Google Gemini AI (Rikka Inohana)',
    isRegistered: false,
    isLimit: false,
    async execute(sock, m, msgData) {
        await executeAiRequest({
            sock,
            m,
            msgData,
            brandFilter: 'gemini',
            allowClaude: false,
            pluginName: 'Gemini AI'
        });
    }
};
