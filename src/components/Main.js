import React, {Component} from "react";

const songs = [
  {
    id: 1,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    date: "2017-01-06",
    time: "3:53",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 3,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    date: "2020-03-27",
    time: "3:23",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 4,
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry’s House",
    date: "2022-04-01",
    time: "2:47",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 5,
    title: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    album: "Uptown Special",
    date: "2014-11-10",
    time: "4:30",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 6,
    title: "Bad Guy",
    artist: "Billie Eilish",
    album: "When We All Fall Asleep, Where Do We Go?",
    date: "2019-03-29",
    time: "3:14",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 7,
    title: "Rolling in the Deep",
    artist: "Adele",
    album: "21",
    date: "2010-11-29",
    time: "3:48",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
  {
    id: 8,
    title: "Viva La Vida",
    artist: "Coldplay",
    album: "Viva La Vida or Death and All His Friends",
    date: "2008-06-12",
    time: "4:02",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
   {
    id: 9,
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    date: "1991-09-10",
    time: "5:01",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  },
 /* {
    id: 10,
    title: "Hotel California",
    artist: "Eagles",
    album: "Hotel California",
    date: "1976-12-08",
    time: "6:30",
    img: "img/generic-abulm-frontpage.png",
    icon: "sprite.svg#checkmark-circle"
  } */
];

class TableHdr extends Component {
    constructor(props){
        super(props);
        this.state = null;
    }
    render() {
        return (
            <ul className="table__hdr hdr">
                <li className="hdr__num">#</li>
                <li className="hdr__title">Title</li>
                <li className="hdr__album">Album</li>
                <li className="hdr__date">Date</li>
                <li className="hdr__icon"></li>
                <li className="hdr__time">Time</li>
            </ul>            
        )
    }
}

class SongList extends Component {

    render() {
        return (
        <>
            {
            songs.map(song => (
                <ul key={song.id} className="table__song song">
                    <li className="song__num">{song.id}</li>
                    <li className="song__title title">
                        <p className="title__name">{song.title}</p>
                        <p className="title__arti">{song.artist}</p>
                        <img className="title__img" src="img/generic-abulm-frontpage.png" alt="" />                                
                    </li>
                    <li className="song__album">{song.album}</li>
                    <li className="song__date">{song.date}</li>
                    <li className="song__icon">
                        <button onClick={() => this.props.addSong(song)}>Add +</button>
                    </li>
                    <li className="song__time">{song.time}</li>
                </ul>
            ))}
            
        </>
        );
    }
}

class PlayLists extends Component {

    render() {

        const playlist = this.props.playlist || [];

        return (
            <div className="Playlists-ctner">
                <div className="playlist_hdr">
                    <p>Tu Biblioteca - Saulo</p>
                </div>
                <div className="songs_hdr">
                    <div className="song_title">Title</div>
                    <div className="song_artist">Artist</div>
                    <div className="song_time">Time</div>
                    <div className="song_album">Album</div>                    
                </div>
                <div className="playlist_items">
                    {playlist.length === 0
                        ? "No songs yet"
                        : playlist.map(song => (
                            <div key = {song.id} className="playlist_song">
                                <div className="song_title">{song.title}</div>
                                <div className="song_artist">{song.artist} </div>
                                <div className="song_time">{song.time}</div>
                                <div className="song_album">{song.album}</div>
                            </div>
                        ))
                    }
                </div>
            </div>
        );
    }
}

class Songs extends Component {
    render() {
        return(
            <div className="Songs-ctner">
                <div className="songs_hdr">
                    <p>Music</p>
                </div>
                <div className="wrap__table table">
                    <TableHdr />
                    <SongList addSong={this.props.addSong}/>
                </div>
            </div>
        )
    }
}

class Main extends Component {

    state = {
        playlist: []
    };

    addSong = (song) => {
        this.setState({
            playlist: [...this.state.playlist, song]
        });
    }

    render() {
        return (
            <main className="main">
                <PlayLists playlist = {this.state.playlist}/>
                <Songs addSong={this.addSong}/>
                
            </main>
        )
    }
}

export default Main

