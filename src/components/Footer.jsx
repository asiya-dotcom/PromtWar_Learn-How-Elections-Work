export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Election Guide Assistant.</p>
        <p className="mt-1">Built for educational purposes. Neutral and unbiased.</p>
      </div>
    </footer>
  );
}
