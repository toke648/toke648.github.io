    <script>
        fetch('https://api.injahow.cn/meting/?type=playlist&id=2619366284')
            .then(response => response.json())
            .then(musicData => {
                const ap = new APlayer({
                    container: document.getElementById('aplayer'),
                    fixed: true,
                    autoplay: false,
                    volume: 0.6,
                    lrcType: 3,
                    mutex: true,
                    order: 'random',
                    preload: 'none',
                    listFolded: false,
                    theme: '#ee8243',
                    audio: musicData.map(song => ({
                        name: song.name,
                        artist: song.artist,
                        url: song.url,
                        cover: song.pic,
                        lrc: song.lrc
                    }))
                });
            });
    </script>