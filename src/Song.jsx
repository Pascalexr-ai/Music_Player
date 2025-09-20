
import React, { useRef, useState, useEffect } from "react";
import "./Song.css";

function formatTime(time) {
  if (!time || isNaN(time)) return "0:00";
  const m = Math.floor(time / 60);
  const s = Math.floor(time % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function Song() {
  const audioRef = useRef(null);

  const playlist = [
    {
      artistName: "Pascale",
      title: "Jo",
      src: "/Jo.mp3",
      lyrics: [
         { time: 2, text: "Verse1" },
        { time: 22, text: "Darling can you make it bounce" },
        { time: 24, text: "I want to see it" },
        { time: 26, text: "Make you no dey do like" },
        { time: 28, text: "You no fit shake it" },
        { time: 30, text: "I want to bounce that booty" },
        { time: 32, text: "Right now" },
        { time: 34.9, text: "That ikebe dey turn me on" },
        { time: 36.9, text: "In bed me I go turn lion" },
        { time: 38.9, text: "Want to bend you 20 positions" },
        { time: 42, text: "Oh my, nobody fit handle you like me" },
        { time: 48, text: "I know the reason you choose me" },
        { time: 51, text: "Baby Jo Jo Jo Jo Jo" },
        { time: 55, text: "Fara bale ko mu jo jo" },
        { time: 59, text: "Baby dance and bounce it" },
        { time: 62, text: "Feel Alive Lady jo for me" },
        { time: 65, text: "Baby Jo Jo Jo Jo Jo" },
        { time: 69, text: "Fara bale ko mu jo jo" },
        { time: 74, text: "Baby dance and bounce it" },
        { time: 77, text: "Feel Alive Lady jo for me" },
        { time: 80, text: "Jo for me" },
        { time: 82, text: "Baby cure my konji" },
        { time: 84, text: "Normally I no dey do like this" },
        { time: 88, text: "I don't know what so attractive bout you" },
        { time: 91.5, text: "That shit got me attracted you" },
        { time: 94.5, text: "i don dey ment slowly" },
        { time: 96, text: "if i no see you my mind no dey at peace" },
        { time: 99, text: "right now i want to bend you" },
        { time: 101, text: "25th position" },
        { time: 109, text: "Baby Jo Jo Jo Jo Jo" },
        { time: 113, text: "Fara bale ko mu jo jo" },
        { time: 118, text: "Baby dance and bounce it" },
        { time: 121, text: "Feel Alive Lady jo for me" },
         { time: 124, text: "Baby Jo Jo Jo Jo Jo" },
        { time: 128, text: "Fara bale ko mu jo jo" },
        { time: 132, text: "Baby dance and bounce it" },
        { time: 136, text: "Feel Alive Lady jo for me" },
              


      ],
    },
    {
      artistName: "Pascale",
      title: "Eledumare",
      src: "/Eledumare.mp3",
      lyrics: [
                      { time: 0, text: "Verse 1" },
          { time: 35, text: "Monday morning" },
          { time: 37, text: "carry my cross, going to chase all this money" },
          { time: 45, text: "You know I need it for my living" },
          { time: 49.5, text: "jowo ma je toro je" },
          { time: 53.5, text: "iwo lo so pe omo re koni se Lai jeun" },
          { time: 58, text: "mo nsise but mi Ori je" },
          { time: 63, text: "jowo ma je n wa ye asan oooo" },
          { time: 67, text: "mi ofe koja Lori apata Lai Ni pa" },

          { time: 71, text: "E Jo E Jo fun eledumare" },
          { time: 76, text: "ohun ni ogo ye e fun Ni ope oooo" },
          { time: 80, text: "I know you go do am at the right time" },
          { time: 85, text: "no panicking cause you're my God" },
          { time: 88.8, text: "E Jo E Jo fun eledumare" },
          { time: 93.8, text: "ohun ni ogo ye e fun Ni ope oooo" },
          { time: 97.5, text: "I know you go do am at the right time" },
          { time: 102.5, text: "no panicking cause you're my God" },
      ],
    },
    {
      artistName: "Pascale",
      title: "Without You",
      src: "/Without_You.mp3",
      lyrics: [
        { time: 0, text: "Verse1" },
        { time: 15.3, text: "You're the one that made me an artist" },
        { time: 22, text: "If there's no fan,i'm a boy" },
        { time: 25.5, text: "Singing for himself" },
        { time: 29.6, text: "You're the one that made me who i am" },
        { time: 34.7, text: "You guys believed when others didn't" },
        { time: 38.7, text: "Know that i'll be forever greatful" },
        { time: 42.5, text: "For saying..." },
        { time: 44.5, text: "You're my favorite fans" },
        { time: 50.8, text: "Without you i can't be here" },
        { time: 58, text: "Without you i would have quit" },
        { time: 67, text: "You made me continue it" },
        { time: 70, text: "Told me there's a bigger picture" },
        { time: 73.3, text: "Without You i can't be here" },
        { time: 79.7, text: "Every Stream Every share" },
        { time: 82.4, text: "Every Word you said" },
        { time: 84.3, text: "Kept me going when i felt Lost in my head" },
        { time: 89.3, text: "Even when my skies were grey" },
        { time: 92.5, text: "You gave me reasons to stay" },
        { time: 97.1, text: "So if i win a crown" },
        { time: 101, text: "Just Know i'll wear it for you" },
        { time: 108, text: "Without you i can't be here" },
        { time: 116.5, text: "You're my favorite fans" },
        { time: 124, text: "Without you i would have quit" },
        { time: 130.5, text: "You made me continue it" },
        { time: 134.7, text: "Told Me there's a bigger picture" },
        { time: 138.7, text: "Without you i can't be here" },
        { time: 141.5, text: "I can't be here" },
        { time: 149.5, text: "Without you i can't be here" },
        { time: 153.1, text: "Hope you know that" },
        { time: 156.7, text: "No matter what life brings" },
        { time: 161, text: "I'll always sing for you" },
        { time: 169.8, text: "You're my favorite fans" },
        { time: 176.1, text: "Without you i can't be here" },
        { time: 184.3, text: "Without you i would have quit" },
        { time: 192, text: "You made me continue it" },
        { time: 195, text: "Told me there's a bigger picture" },
        { time: 199, text: "Without You i can't be here" },


      ],
    },
  ];

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [currentLyricIndex, setCurrentLyricIndex] = useState(0);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.error("play error:", err);
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = val;
    setProgress(val);
  };

  const nextSong = () => {
    setCurrentSongIndex((i) => (i + 1) % playlist.length);
    setProgress(0);
    setCurrentLyricIndex(0);
  };

  const prevSong = () => {
    setCurrentSongIndex((i) => (i - 1 + playlist.length) % playlist.length);
    setProgress(0);
    setCurrentLyricIndex(0);
  };

  const toggleRepeat = () => setRepeat((r) => !r);
  const toggleLyrics = () => setShowLyrics((s) => !s);

  // Audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setProgress(audio.currentTime);

      const lyrics = playlist[currentSongIndex].lyrics;
      if (!lyrics || lyrics.length === 0) return;

      let currentIndex = lyrics.findIndex(
        (line, idx) =>
          audio.currentTime >= line.time &&
          (idx === lyrics.length - 1 || audio.currentTime < lyrics[idx + 1].time)
      );

      if (currentIndex === -1) {
        if (audio.currentTime >= lyrics[lyrics.length - 1].time) {
          currentIndex = lyrics.length - 1;
        } else {
          currentIndex = 0;
        }
      }

      setCurrentLyricIndex(currentIndex);
    };

    const onLoaded = () => {
      if (!isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const onEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, [repeat, playlist, currentSongIndex]);

  // Song change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = playlist[currentSongIndex].src;
    audio.load();

    audio.onloadedmetadata = () => {
      if (!isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
    setProgress(0);
    setCurrentLyricIndex(0);
  }, [currentSongIndex]);

  // Auto-scroll active lyric to center
  useEffect(() => {
    if (!showLyrics) return;
    const active = document.querySelector(".active-lyric");
    const box = document.querySelector(".lyrics-box");
    if (active && box) {
      const offset =
        active.offsetTop - box.clientHeight / 2 + active.clientHeight / 2;
      box.scrollTo({ top: offset, behavior: "smooth" });
    }
  }, [currentLyricIndex, showLyrics]);

  return (
    <div className="song-player">
      <h2>🎵 {playlist[currentSongIndex].title}</h2>

      <audio ref={audioRef} src={playlist[currentSongIndex].src} />

      {/* Artwork or Lyrics */}
      {!showLyrics ? (
        <div className="artwork">
          <img src="/Artwork.png" alt="Album art" />
        </div>
      ) : (
        <div className="lyrics-box">
          {playlist[currentSongIndex].lyrics.map((line, idx) => (
            <p
              key={idx}
              className={
                idx === currentLyricIndex
                  ? "active-lyric"
                  : idx < currentLyricIndex
                  ? "faded-lyric"
                  : ""
              }
            >
              {line.text}
            </p>
          ))}
        </div>
      )}

      {/* Progress bar */}
      <input
        type="range"
        min={0}
        max={duration || 0}
        step="0.01"
        value={progress}
        onChange={handleSeek}
        className="progress-bar"
      />

      {/* Time display: elapsed and remaining */}
      <div className="time">
        <span>{formatTime(progress)}</span>
        <span>-{formatTime(Math.max(duration - progress, 0))}</span>
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={prevSong}>⏮</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
        <button onClick={nextSong}>⏭</button>
        <button
          onClick={toggleRepeat}
          style={{ color: repeat ? "cyan" : "white" }}
        >
          🔁
        </button>
        <button onClick={toggleLyrics}>{showLyrics ? "🎨" : "📜"}</button>
      </div>
    </div>
  );
}

