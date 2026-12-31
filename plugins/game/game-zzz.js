import { cekGame } from '../../libs/cek-game.js';

const game = {
    cmd: 'cekzzz',
    nama: 'Zenless Zone Zero',
    ikon: '📺',
    url: uid => `https://enka.network/api/zzz/uid/${uid}`,
    ambil: d => {
        const s = d.PlayerInfo?.SocialDetail || {};
        return { nick: s.ProfileDetail?.Nickname, bio: s.Desc, stat: [
            ['⭐', 'Inter-Knot Level', s.ProfileDetail?.Level]
        ] };
    }
};

export default {
    command: ['cekzzz'],
    category: 'game',
    description: 'Cek akun Zenless Zone Zero lewat UID',
    async execute(sock, m, msgData) {
                await cekGame(msgData, game, sock, m);
    }
};
