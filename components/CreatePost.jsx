"use client";
import { useState } from "react";
import { handleCreatePost } from "@lib/handlePostOperations";
import { Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export default function CreatePostForm() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const valid = title.trim() && content.trim() && title.length <= 120 && content.length <= 5000;

  const onCreatePost = async (e) => {
    e.preventDefault();
    if (!valid || loading) return;
    setError("");
    setLoading(true);
    try {
      if (!await handleCreatePost(title.trim(), content.trim())) {
        setError("Could not save. Your draft is still here.");
        return;
      }
      setContent("");
      setTitle("");
      setPreview(false);
      queryClient.invalidateQueries({ queryKey: ["get-my-posts"] });
      queryClient.invalidateQueries({ queryKey: ["get-all-posts"] });
    } catch {
      setError("Save interrupted. Check your posts before retrying.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onCreatePost}
      className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md border mt-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Create new post</h2>
        <button type="button" className="text-blue-700 font-medium rounded-md border px-4 py-2"
          onClick={() => setPreview(!preview)}>{preview ? "Edit draft" : "Preview"}</button>
      </div>
      {preview ? (
        <article className="rounded-xl p-6 bg-slate-50 break-words text-gray-800">
          <h3 className="text-3xl font-bold mb-4">{title || "Untitled"}</h3>
          <p className="whitespace-pre-wrap leading-7">{content || "No content yet"}</p>
        </article>
      ) : <fieldset disabled={loading} className="space-y-4 min-w-0">

      <div>
        <label htmlFor="post-title" className="block text-sm font-medium text-gray-600 mb-1">
          Title
        </label>
        <input
          id="post-title" maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter post title"
        />
      </div>

      <div>
        <label htmlFor="post-content" className="block text-sm font-medium text-gray-600 mb-1">
          Content
        </label>
        <textarea
          id="post-content" maxLength={5000}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 text-sm h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Write your post content here..."
        />
      </div>
      </fieldset>}
      <p className="text-sm text-slate-500">{title.length}/120 title characters · {content.length}/5000 content characters · {content.trim().split(/\s+/).filter(Boolean).length} words</p>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={loading || !valid}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition disabled:opacity-50 flex items-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Saving...
          </>
        ) : (
          "Save"
        )}
      </button>
    </form>
  );
}