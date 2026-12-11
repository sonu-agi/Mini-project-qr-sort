import React from 'react';
import { QrCode, Github, Layers } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const Footer: React.FC = () => {
  const repoUrl = 'https://github.com/sonu-agi/Mini-project-qr-sort';

  return (
    <footer className="bg-[#101f3c] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="h-11 w-11 rounded-lg bg-white text-[#101f3c] flex items-center justify-center shadow-sm">
                <QrCode size={22} />
              </div>
              <h3 className="text-xl font-bold">ProjectQR Showcase</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Academic &amp; student project directory featuring multi-criteria sorting, instant QR code sharing, document attachments, and Gemini-assisted discovery.
            </p>
          </div>

          {/* Column 2: Quick QR Share */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-gray-100">Share Repository</h4>
            <p className="text-gray-300 text-sm">Scan to inspect source code and documentation.</p>
            <div className="bg-white p-2 rounded-md inline-block shadow-lg">
              <QRCodeSVG value={repoUrl} size={96} />
            </div>
          </div>

          {/* Column 3: Navigation & Stack */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-100">Quick Links</h4>
            <div className="space-y-2.5 text-sm flex flex-col">
              <a href="#root" className="inline-flex items-center gap-2 text-gray-300 hover:text-white hover:underline">
                <Layers size={15} />
                <span>All Projects</span>
              </a>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-white hover:underline"
              >
                <Github size={15} />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} ProjectQR Showcase. Open-Source Student Project Directory.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;