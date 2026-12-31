import { cekGame } from '../../libs/cek-game.js';

const game = {
    cmd: 'cekgi',
    nama: 'Genshin Impact',
    ikon: '🌠',
    url: uid => `https://enka.network/api/uid/${uid}?info`,
    ambil: d => {
        const p = d.playerInfo || {};
        return { nick: p.nickname, bio: p.signature, stat: [
            ['⭐', 'Adventure Rank', p.level],
            ['🌍', 'World Level', p.worldLevel],
            ['🏆', 'Achievement', p.finishAchievementNum],
            ['🌀', 'Spiral Abyss', p.towerFloorIndex ? p.towerFloorIndex + '-' + p.towerLevelIndex : null]
        ] };
    }
};

export default {
    command: ['cekgi'],
    category: 'game',
    description: 'Cek akun Genshin Impact lewat UID',
    async execute(sock, m, msgData) {
                await cekGame(msgData, game, sock, m);
    }
};
