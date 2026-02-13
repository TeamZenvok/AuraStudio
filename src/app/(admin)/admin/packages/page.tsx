export default function PackagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif italic mb-2">Service Packages</h1>
        <p className="text-white/60">Manage your photography packages and pricing.</p>
      </div>
      
      <div className="grid gap-6">
        <div className="p-12 border border-white/10 rounded-lg flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
            <span className="text-2xl">📦</span>
          </div>
          <div>
            <h3 className="text-lg font-medium">No Packages Yet</h3>
            <p className="text-white/40 max-w-sm mx-auto">Start by creating your first photography package to show on your services page.</p>
          </div>
          <button className="px-6 py-2 bg-white text-black text-sm font-medium rounded hover:bg-white/90 transition-colors">
            Create Package
          </button>
        </div>
      </div>
    </div>
  );
}
