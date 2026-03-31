"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function AssertiveCommPage() {
  const [form, setForm] = useState({
    situationType: "",
    whatYouNeed: "",
    yourRelationship: "",
    difficultyLevel: "",
    context: "",
    pastResponses: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Situation Type:** ${form.situationType || "Not specified"}
**What You Need to Communicate:** ${form.whatYouNeed || "Not specified"}
**Your Relationship:** ${form.yourRelationship || "Not specified"}
**Difficulty Level:** ${form.difficultyLevel || "Not specified"}
**Context:** ${form.context || "Not specified"}
**Past Responses:** ${form.pastResponses || "None noted"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(195, 70%, 50%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(195, 70%, 50%)" }}>🎯 Assertive Communication Trainer</h1>
          <p className="text-gray-400 text-sm mt-1">Scripts and techniques for expressing your needs clearly without aggression</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>Situation Type *</label>
                <select name="situationType" value={form.situationType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500/60">
                  <option value="">Select</option>
                  <option value="saying-no">Saying No to a Request</option>
                  <option value="asking-raise">Asking for a Raise / Promotion</option>
                  <option value="setting-boundary">Setting a Boundary</option>
                  <option value="addressing-harm">Addressing Harmful Behavior</option>
                  <option value="expressing-need">Expressing an Unmet Need</option>
                  <option value="giving-feedback">Giving Difficult Feedback</option>
                  <option value="disagreeing">Disagreeing With Authority</option>
                  <option value="other">Other Assertiveness Challenge</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>What Do You Need to Communicate? *</label>
                <textarea name="whatYouNeed" value={form.whatYouNeed} onChange={handleChange} required rows={3} placeholder="What do you need to say? Be as specific as possible..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sky-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>Who Are You Talking To? *</label>
                <input type="text" name="yourRelationship" value={form.yourRelationship} onChange={handleChange} required placeholder="e.g., My manager, My partner, My roommate" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sky-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>Difficulty Level</label>
                <select name="difficultyLevel" value={form.difficultyLevel} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500/60">
                  <option value="">Select</option>
                  <option value="low">Low — Minor adjustment needed</option>
                  <option value="moderate">Moderate — Some pushback expected</option>
                  <option value="high">High — Significant pushback or relationship risk</option>
                  <option value="very-high">Very High — Career or relationship at stake</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>Context</label>
                <select name="context" value={form.context} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500/60">
                  <option value="">Select</option>
                  <option value="in-person">In-Person</option>
                  <option value="video-call">Video Call</option>
                  <option value="phone">Phone Call</option>
                  <option value="email">Email</option>
                  <option value="text">Text / Messaging</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(195, 70%, 50%)" }}>How Have You Handled Similar Situations Before?</label>
                <textarea name="pastResponses" value={form.pastResponses} onChange={handleChange} rows={2} placeholder="Avoided it? Got aggressive? Something else?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sky-500/60 resize-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(195, 70%, 40%)" : "hsl(195, 70%, 50%)" }}>
                {loading ? "Generating Scripts..." : "Generate Assertive Scripts"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(195, 70%, 50%)" }}>Your Assertive Communication Scripts</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">🎯</div><p className="text-sm">Your scripts will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
