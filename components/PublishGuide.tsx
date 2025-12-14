import React from 'react';
import { X, Globe, Terminal, Code } from 'lucide-react';
import Button from './Button';

interface PublishGuideProps {
  onClose: () => void;
}

const PublishGuide: React.FC<PublishGuideProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      <div className="bg-slate-900 border-2 border-amber-700/50 p-8 max-w-2xl w-full rounded-lg shadow-2xl relative my-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-amber-500">
          <X size={24} />
        </button>
        
        <h2 className="text-3xl text-amber-500 mb-2 text-center cinzel">
          How to Publish Your Game
        </h2>
        <p className="text-center text-slate-500 mb-8 italic">Share your creation with the Seven Kingdoms</p>

        <div className="space-y-8">
          
          {/* Step 1 */}
          <div className="flex gap-4">
            <div className="bg-slate-800 p-3 rounded-lg h-fit text-blue-400">
              <Code size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">1. Get the Code</h3>
              <p className="text-slate-400 text-sm mb-2">
                You have all the files needed right here. If you are using an online editor, download the project as a ZIP.
              </p>
              <div className="bg-black/50 p-3 rounded text-xs font-mono text-slate-300 border border-slate-700">
                project-folder/<br/>
                 ├── index.html<br/>
                 ├── index.tsx<br/>
                 ├── App.tsx<br/>
                 ├── constants.ts<br/>
                 ├── types.ts<br/>
                 └── components/...
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4">
            <div className="bg-slate-800 p-3 rounded-lg h-fit text-yellow-400">
              <Terminal size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">2. Prepare for Build</h3>
              <p className="text-slate-400 text-sm mb-2">
                If using a local environment (VS Code), you need Node.js installed.
              </p>
              <p className="text-slate-400 text-sm">
                1. Open terminal in project folder.<br/>
                2. Run <code className="text-amber-200">npm install react react-dom lucide-react</code><br/>
                3. Run <code className="text-amber-200">npm install -D tailwindcss parcel</code> (or vite)<br/>
                4. Run <code className="text-amber-200">npx parcel index.html</code> to test locally.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4">
            <div className="bg-slate-800 p-3 rounded-lg h-fit text-green-400">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">3. Publish for Free (Netlify/Vercel)</h3>
              <p className="text-slate-400 text-sm mb-2">
                The easiest way to put this on Google/Internet for free:
              </p>
              <ol className="list-decimal list-inside text-slate-400 text-sm space-y-2">
                <li>Create a free account on <a href="https://netlify.com" target="_blank" className="text-blue-400 underline">Netlify.com</a>.</li>
                <li>If you used a bundler (Vite/Parcel), run the build command (e.g., <code className="text-amber-200">npm run build</code>).</li>
                <li>Drag and drop your `dist` or `build` folder into the Netlify dashboard.</li>
                <li>Netlify will give you a live URL (e.g., <i>reign-of-winter.netlify.app</i>).</li>
              </ol>
            </div>
          </div>

        </div>

        <div className="mt-8 flex justify-center">
          <Button onClick={onClose} variant="secondary">Close Guide</Button>
        </div>
      </div>
    </div>
  );
};

export default PublishGuide;