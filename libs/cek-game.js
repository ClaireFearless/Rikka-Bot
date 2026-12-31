import fs from 'fs';
import axios from 'axios';

export async function cekGame(msgData, game, sock, m) {
    const uid = msgData.args[0];
    if (!/^\d{8,10}$/.test(uid || '')) {
        return msgData.reply(`Uid-nya mana, kak? (˶˃ ᵕ ˂˶)\nContoh: *.${game.cmd} 800000000*`);
    }

    try {
        const { data } = await axios.get(game.url(uid), {
            headers: { 'User-Agent': 'Rikka-Bot/1.0' },
            timeout: 15000
        });
        const p = game.ambil(data);
        const baris = p.stat
            .filter(([, , v]) => v !== undefined && v !== null)
            .map(([ikon, label, v]) => `│ ${ikon} *${label}:* ${v}`);

        const teks = [
            `${game.ikon} *${game.nama.toUpperCase()}*`,
            '',
            '╭─「 *PROFIL* 」',
            `│ 👤 *Nama:* ${p.nick ?? '-'}`,
            `│ 🆔 *UID:* ${uid}`,
            '╰─────────────┈',
            '',
            '╭─「 *STATISTIK* 」',
            ...baris,
            '╰─────────────┈',
            '',
            `💬 _${p.bio || 'Belum ada bio'}_`,
            '',
            'Rikka udah cek-in buat kakak~ 🌸'
        ].join('\n');

        const banner = `./assets/images/${game.cmd}.jpg`;
        if (fs.existsSync(banner)) {
            await sock.sendMessage(msgData.remoteJid, { image: { url: banner }, caption: teks }, { quoted: m });
        } else {
            await msgData.reply(teks);
        }
    } catch (err) {
                console.error('Cek game error:', err.message);
        const kode = err.response?.status;
        await msgData.reply(
            kode === 404 ? 'UID-nya nggak Rikka temukan, kak (｡T ω T｡)'
                : kode === 429 ? 'Kebanyakan request, coba lagi sebentar yaa~'
                    : 'Gagal ambil data, coba lagi nanti yaa~'
        );
    }
}
