import { useState } from 'react';
import { useNavigate } from 'react-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Container from '../components/global/Container';
import { auth } from '../firebase/firebase';

const Signin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { value, name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const signIn = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate('/home');
    } catch (err) {
      setError(err.message || 'Failed to sign in.');
    }
  };

  return (
    <Container>
      <div className="flex justify-center items-center">
        <div className="bg-slate-950 p-4 mt-8 w-full max-w-lg text-white">
          <h2 className="mb-5 font-bold text-xl">Sign In</h2>
          <form onSubmit={signIn}>
            <div className="mb-3">
              <label className="block mb-3 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                required
                className="w-full h-8 px-2 bg-white text-slate-950 focus:outline-none"
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-3 font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                required
                className="w-full h-8 px-2 bg-white text-slate-950 focus:outline-none"
                onChange={handleChange}
              />
            </div>
            {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              className="bg-blue-100 px-4 py-2 rounded-sm text-slate-950 font-bold text-sm"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </Container>
  );
};

export default Signin;