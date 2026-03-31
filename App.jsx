import { useState } from "react";
import { Card, CardContent } from "./components/ui/card.jsx";
import { Button } from "./components/ui/button.jsx";
import { Textarea } from "./components/ui/textarea.jsx";
import { Input } from "./components/ui/input.jsx";
import { motion } from "framer-motion";

const categories = ["Concern", "Suggestion", "Appreciation", "Comment"];

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");

  const [communities, setCommunities] = useState([]);
  const [currentCommunity, setCurrentCommunity] = useState(null);
  const [newCommunity, setNewCommunity] = useState("");
  const [accessCode, setAccessCode] = useState("");

  const [posts, setPosts] = useState({});
  const [newPost, setNewPost] = useState("");
  const [nickname, setNickname] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const badWords = ["hate", "stupid", "idiot"];

  const login = () => {
    if (!email.trim()) return;
    setUser({ email });
  };

  const createCommunity = () => {
    if (!newCommunity.trim() || !accessCode.trim()) return;
    const newComm = { name: newCommunity, code: accessCode };
    setCommunities([...communities, newComm]);
    setPosts({ ...posts, [newCommunity]: [] });
    setNewCommunity("");
    setAccessCode("");
  };

  const joinCommunity = (comm, codeInput) => {
    if (comm.code === codeInput) {
      setCurrentCommunity(comm.name);
    } else {
      alert("Invalid access code");
    }
  };

  const filterContent = (text) => {
    return badWords.some((word) => text.toLowerCase().includes(word));
  };

  const addPost = () => {
    if (!newPost.trim() || !user) return;
    if (filterContent(newPost)) {
      alert("Post contains inappropriate language");
      return;
    }

    const updated = {
      ...posts,
      [currentCommunity]: [
        {
          text: newPost,
          nickname: nickname || "Anonymous",
          category,
          votes: 0,
          date: new Date().toLocaleString(),
        },
        ...posts[currentCommunity],
      ],
    };

    setPosts(updated);
    setNewPost("");
    setNickname("");
  };

  const upvote = (index) => {
    if (!user) return alert("Login to vote");
    const updatedPosts = [...posts[currentCommunity]];
    updatedPosts[index].votes += 1;

    setPosts({
      ...posts,
      [currentCommunity]: updatedPosts,
    });
  };

  const trending = (posts[currentCommunity] || [])
    .slice()
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  if (!user) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">OffRecord</h1>
        <Input
          placeholder="Enter your email to login"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button className="mt-2" onClick={login}>Login</Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {!currentCommunity && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl font-bold mb-4">OffRecord Communities</h1>

          <div className="mb-4">
            <Input
              placeholder="Community name"
              value={newCommunity}
              onChange={(e) => setNewCommunity(e.target.value)}
            />
            <Input
              className="mt-2"
              placeholder="Access code"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
            />
            <Button className="mt-2" onClick={createCommunity}>Create Private Community</Button>
          </div>

          <div className="grid gap-3">
            {communities.map((c, i) => (
              <JoinCard key={i} community={c} onJoin={joinCommunity} />
            ))}
          </div>
        </motion.div>
      )}

      {currentCommunity && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button className="mb-4" onClick={() => setCurrentCommunity(null)}>
            ← Back
          </Button>

          <h2 className="text-xl font-semibold mb-2">{currentCommunity}</h2>
          <p className="mb-4 italic opacity-70">Whispr space — speak freely.</p>

          <Card className="mb-4">
            <CardContent className="p-4">
              <Input
                placeholder="Nickname (optional)"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />

              <select
                className="w-full mt-2 p-2 border rounded"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c, i) => (
                  <option key={i}>{c}</option>
                ))}
              </select>

              <Textarea
                className="mt-2"
                placeholder="Share your thoughts..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
              />

              <Button className="mt-2" onClick={addPost}>
                Post Whispr
              </Button>
            </CardContent>
          </Card>

          <h3 className="font-semibold mb-2">🔥 Trending</h3>
          <div className="grid gap-2 mb-4">
            {trending.map((p, i) => (
              <Card key={i}>
                <CardContent className="p-3 text-sm">
                  {p.text} ({p.votes} votes)
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-3">
            {(posts[currentCommunity] || []).map((p, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <p className="text-xs opacity-60 mb-1">{p.category} • {p.nickname}</p>
                  <p className="mb-2">{p.text}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs opacity-60">{p.date}</span>
                    <Button onClick={() => upvote(i)}>👍 {p.votes}</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function JoinCard({ community, onJoin }) {
  const [code, setCode] = useState("");

  return (
    <Card>
      <CardContent className="p-4">
        <p className="font-medium mb-2">{community.name}</p>
        <Input
          placeholder="Enter access code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <Button className="mt-2" onClick={() => onJoin(community, code)}>
          Join
        </Button>
      </CardContent>
    </Card>
  );
}
