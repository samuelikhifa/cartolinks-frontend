import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="h-6 w-6 bg-white rounded-sm flex items-center justify-center">
              <span className="text-black text-sm font-bold">K</span>
            </div>
            <span className="text-white font-medium">Krea AI</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <span>curated by</span>
          <div className="flex items-center space-x-1">
            <div className="h-5 w-5 bg-orange-500 rounded-sm flex items-center justify-center">
              <span className="text-white text-xs font-bold">M</span>
            </div>
            <span className="text-white font-medium">Mobbin</span>
          </div>
        </div>
      </div>
    </footer>
  );
}