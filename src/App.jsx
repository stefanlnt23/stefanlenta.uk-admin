import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from './firebase';
import Editor from './Editor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function BlogAdmin() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const querySnapshot = await getDocs(collection(db, 'posts'));
    const postsData = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setPosts(postsData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (editingId) {
      const postDoc = doc(db, 'posts', editingId);
      await updateDoc(postDoc, { title, summary, content });
    } else {
      await addDoc(collection(db, 'posts'), { title, summary, content });
    }
    resetForm();
    fetchPosts();
    setLoading(false);
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSummary(post.summary);
    setContent(post.content);
  };

  const handleDelete = async (id) => {
    const postDoc = doc(db, 'posts', id);
    await deleteDoc(postDoc);
    fetchPosts();
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSummary('');
    setContent('');
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold mb-8">Blog Admin</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <Input placeholder="Summary" value={summary} onChange={(e) => setSummary(e.target.value)} required />
            <Editor content={content} onContentChange={setContent} />
            <div className="flex gap-4">
              <Button type="submit" disabled={loading}>{editingId ? 'Update Post' : 'Create Post'}</Button>
              {editingId && <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>}
            </div>
          </form>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-8">Existing Posts</h2>
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="bg-gray-800">
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">{post.summary}</p>
                  <div className="flex gap-4">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(post)}>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(post.id)}>Delete</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogAdmin;
