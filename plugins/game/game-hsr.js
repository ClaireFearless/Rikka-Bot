import { cekGame } from '../../libs/cek-game.js';

const game = {
    cmd: 'cekhsr',
    nama: 'Honkai: Star Rail',
    ikon: '🚂',
    url: uid => `https://enka.network/api/hsr/uid/${uid}`,
    ambil: d => {
        const p = d.detailInfo || {};
        return { nick: p.nickname, bio: p.signature, stat: [
            ['⭐', 'Trailblaze Level', p.level],
            ['⚖️', 'Equilibrium', p.worldLevel],
            ['🏆', 'Achievement', p.recordInfo?.achievementCount],
            ['🧑‍🚀', 'Karakter', p.recordInfo?.avatarCount]
        ] };
    }
};

export default {
    command: ['cekhsr'],
    category: 'game',
    description: 'Cek akun Honkai: Star Rail lewat UID',
    async execute(sock, m, msgData) {
                await cekGame(msgData, game, sock, m);
    }
};
