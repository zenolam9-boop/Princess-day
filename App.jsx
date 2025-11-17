import React, { useState, useRef } from "react";

// Princess Day - React Component

export default function PrincessDayPage() {
  const [title, setTitle] = useState("Princess Day ✨");
  const [subtitle, setSubtitle] = useState("A little celebration of sparkle and smiles");
  const [bgColor, setBgColor] = useState("bg-pink-50");
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop"
  ]);

  const [customImagesPreview, setCustomImagesPreview] = useState([]);

  const songOptions = [
    { name: "Calm Lullaby", url: "https://cdn.pixabay.com/download/audio/2021/10/11/audio_6b4e2b1e50.mp3" },
    { name: "Magical Melody", url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_17d6a8f4e2.mp3" },
    { name: "(Upload your own)", url: "" },
  ];

  const [selectedSong, setSelectedSong] = useState(songOptions[0].url);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  function handleImageUpload(e) {
    const files = Array.from(e.target.files).slice(0, 6);
    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      setCustomImagesPreview(results);
      setImages((prev) => [...results, ...prev].slice(0, 12));
    });
  }

  function handleSongUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSelectedSong(url);
  }

  function togglePlay() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play();
    else a.pause();
  }

  return (
    <div className={`min-h-screen ${bgColor} py-12 px-6 sm:px-12`}>
      <div className="max-w-5xl mx-auto">
        <div className="rounded-2xl shadow-2xl overflow-hidden bg-white/70 backdrop-blur-md">

          <header className="p-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-pink-600">{title}</h1>
            <p className="mt-2 text-sm sm:text-lg text-pink-700">{subtitle}</p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button onClick={() => setBgColor("bg-pink-50")} className="px-3 py-1 rounded-full border border-pink-200 text-sm">Soft Pink</button>
              <button onClick={() => setBgColor("bg-purple-50")} className="px-3 py-1 rounded-full border border-purple-200 text-sm">Lavender</button>
              <button onClick={() => setBgColor("bg-yellow-50")} className="px-3 py-1 rounded-full border border-yellow-200 text-sm">Sunshine</button>
            </div>
          </header>

          <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

            <section className="space-y-4 lg:col-span-1">
              <div className="p-4 rounded-xl bg-white shadow">
                <h2 className="font-semibold">Customize</h2>

                <label className="block mt-3 text-sm">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 text-sm" />

                <label className="block mt-3 text-sm">Subtitle</label>
                <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 text-sm" />

                <label className="block mt-3 text-sm">Upload cute photos</label>
                <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageUpload} className="mt-1 text-sm" />

                <label className="block mt-3 text-sm">Upload song</label>
                <input type="file" accept="audio/*" onChange={handleSongUpload} className="mt-1 text-sm" />

                <label className="block mt-3 text-sm">Or choose sample song</label>
                <select value={selectedSong} onChange={(e) => setSelectedSong(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2 text-sm">
                  {songOptions.map((s, i) => (
                    <option key={i} value={s.url}>{s.name}</option>
                  ))}
                </select>

                <div className="mt-4 flex items-center gap-3">
                  <button onClick={togglePlay} className="px-4 py-2 rounded-lg bg-pink-600 text-white font-medium shadow">
                    Play / Pause
                  </button>
                </div>
              </div>
            </section>

            <section className="lg:col-span-2 space-y-6">
              <div className="rounded-xl overflow-hidden">
                <img src={images[0]} className="w-full h-64 object-cover brightness-95" />
              </div>

              <div className="rounded-xl bg-white p-4 shadow">
                <h3 className="font-semibold mb-3">Cute Gallery</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((src, i) => (
                    <img key={i} src={src} className="w-full h-40 object-cover rounded" />
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white p-4 shadow">
                <h3 className="font-semibold">Princess Day Music</h3>
                <audio ref={audioRef} src={selectedSong} controls className="w-full rounded" />
              </div>
            </section>
          </main>

          <footer className="p-6 text-center text-sm text-gray-600">Made with ✨</footer>

        </div>
      </div>
    </div>
  );
}
