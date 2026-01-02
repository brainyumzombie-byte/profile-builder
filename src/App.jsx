import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function SceneProfileBuilder() {
  const [name, setName] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [mood, setMood] = useState("");
  const [bgColor, setBgColor] = useState("#1a1a1a");
  const [accentColor, setAccentColor] = useState("#b30059");
  const [image, setImage] = useState(null);

  const spotifyLink = mood
    ? `https://open.spotify.com/search/${encodeURIComponent(mood + " playlist")}`
    : "https://open.spotify.com";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: bgColor }}
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="max-w-4xl w-full shadow-2xl rounded-2xl border" style={{ borderColor: accentColor }}>
          <CardContent className="grid md:grid-cols-2 gap-6 p-6">
            {/* FORM */}
            <div className="space-y-4">
              <h1 className="text-2xl font-bold" style={{ color: accentColor }}>
                Scene Profile Builder
              </h1>

              <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />

              <Textarea
                placeholder="Your hobbies / interests"
                value={hobbies}
                onChange={(e) => setHobbies(e.target.value)}
              />

              <Input placeholder="Mood (ex: sad scenecore, edgy villain)" value={mood} onChange={(e) => setMood(e.target.value)} />

              <div className="flex gap-4">
                <div>
                  <label className="text-sm">Background</label>
                  <Input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm">Accent</label>
                  <Input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
                </div>
              </div>

              <Input type="file" accept="image/*" onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))} />

              <Button asChild style={{ backgroundColor: accentColor }}>
                <a href={spotifyLink} target="_blank">Generate Spotify Playlist</a>
              </Button>
            </div>

            {/* PREVIEW */}
            <div className="flex items-center justify-center">
              <motion.div
                className="w-full max-w-sm rounded-2xl p-4 text-center"
                style={{ backgroundColor: "#00000080", border: `2px solid ${accentColor}` }}
                whileHover={{ scale: 1.02 }}
              >
                {image && <img src={image} className="rounded-xl mx-auto mb-3 max-h-48 object-cover" />}
                <h2 className="text-xl font-bold" style={{ color: accentColor }}>
                  {name || "Your Name"}
                </h2>
                <p className="text-sm mt-2 whitespace-pre-wrap">{hobbies || "Your hobbies will show here"}</p>
                <p className="text-xs mt-3 opacity-70">Mood: {mood || "—"}</p>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
