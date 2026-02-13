export default function InvoicesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif italic mb-2">My Invoices</h1>
        <p className="text-black/60">View and pay your photography service invoices.</p>
      </div>
      
      <div className="bg-[#f9f9f9] border border-black/5 rounded-lg p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center">
          <span className="text-2xl">📄</span>
        </div>
        <div>
          <h3 className="text-lg font-medium">No Invoices</h3>
          <p className="text-black/40 max-w-sm mx-auto">You don't have any outstanding or paid invoices at the moment.</p>
        </div>
      </div>
    </div>
  );
}
