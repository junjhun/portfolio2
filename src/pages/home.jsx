const Home = ({ setPage }) => (
	<div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6 animate-fadeIn">
		<div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-xl ring-4 ring-white">
			<Code className="w-16 h-16 text-white" />
		</div>
		<h1 className="text-5xl font-extrabold text-slate-800 tracking-tight">
			Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Alex</span>
		</h1>
		<p className="text-xl text-slate-600 max-w-lg leading-relaxed">
			A creative developer building modern digital experiences with React & Tailwind.
		</p>
		<div className="flex gap-4">
			<button
				onClick={() => setPage('projects')}
				className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-1"
			>
				View Work
			</button>
			<button
				onClick={() => setPage('about')}
				className="px-8 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-full font-semibold hover:bg-indigo-50 transition-all shadow-sm hover:shadow-md"
			>
				More About Me
			</button>
		</div>
	</div>
);
