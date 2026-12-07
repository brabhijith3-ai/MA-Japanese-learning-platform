/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Share2, FileCheck, Lock, ShieldCheck, Eye, Printer, Award, ExternalLink, RefreshCw } from 'lucide-react';
import { User, Certificate } from '../types';

interface CertificatesProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

export default function Certificates({ user, onUpdateUser }: CertificatesProps) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  // Fallback seed certificates if empty for visual demo, so user can instantly preview the design
  const previewCertificatesList: Certificate[] = user.certificates.length > 0 
    ? user.certificates 
    : [
        {
          id: 'preview_cert_1',
          recipient_name: user.name,
          tier_name: 'Certificate of Proficiency',
          criteria: 'Demonstrated complete understanding of basic hiragana scripts and elementary particles.',
          score: 87,
          issue_date: new Date().toISOString(),
          verification_id: 'PREVIEW-CERT-12245',
          approved_by: 'Sensei Administrator'
        }
      ];

  const handleShare = async (cert: Certificate) => {
    const text = `I completed the Minna no Nihongo I Japanese curriculum at Ma Japanese with a score of ${cert.score}% (Certificate ID: ${cert.verification_id}).`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 3000);
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div id="certificates-viewport" className="space-y-8 pb-12">
      
      {/* Title */}
      <div className="border-b border-gold/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">OFFICIAL RECOGNITION</span>
          <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
            Certificates Archives · 免許皆伝
          </h1>
          <p className="text-xs text-silver mt-2">
            View, verify, and print your formal luxury certificates of proficiency issued under Sensei-approved signatures.
          </p>
        </div>

        {/* Counter */}
        <div className="bg-obsidian/45 border border-gold/10 px-5 py-3 rounded-xl text-center">
          <p className="text-[10px] text-silver font-mono">ISSUED CREDS</p>
          <p className="text-xl font-mono font-bold text-gold-glow">{user.certificates.length}</p>
        </div>
      </div>

      {/* Main double column - list on left, interactive preview on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side List representing certificates */}
        <div className="lg:col-span-1 space-y-4">
          <span className="text-[10px] font-grotesk text-gold uppercase tracking-wider block">Your Credentials List</span>
          
          <div className="space-y-3">
            {previewCertificatesList.map((cert) => {
              const isSelected = selectedCert?.id === cert.id;
              return (
                <button
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  id={`cert-select-btn-${cert.id}`}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between gap-3 pointer-events-auto cursor-pointer ${
                    isSelected 
                      ? 'bg-gold/15 border-gold text-gold-glow shadow-[0_0_12px_rgba(201,168,76,0.15)]' 
                      : 'bg-obsidian/60 border-gold/10 text-silver hover:bg-obsidian/45 hover:border-gold/25'
                  }`}
                >
                  <div className="min-w-0">
                    <h4 className="text-xs font-grotesk tracking-widest text-[#8A8A9A] uppercase block">
                      {cert.tier_name}
                    </h4>
                    <span className="text-sm font-mincho font-bold text-paper mt-0.5 block truncate">
                      {cert.recipient_name}
                    </span>
                    <p className="text-[10px] text-silver/60 font-mono mt-1">
                      Score: {cert.score}% · {new Date(cert.issue_date).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Eye className="w-4 h-4 text-gold-glow opacity-80" />
                  </div>
                </button>
              );
            })}
          </div>

          {user.certificates.length === 0 && (
            <div className="p-4 bg-obsidian/25 border border-dashed border-gold/10 rounded-xl text-center text-xs text-silver leading-relaxed italic">
              Notice: You are currently viewing a simulated proficiency record sheet. Pass the Final Mastery Test or earn admin endorsements to claim real validated credentials.
            </div>
          )}
        </div>

        {/* Right Side detailed printed block */}
        <div className="lg:col-span-2 space-y-6">
          <span className="text-[10px] font-grotesk text-gold uppercase tracking-wider block">Luxury Parchment Inspection</span>

          {(() => {
            const cert = selectedCert || previewCertificatesList[0];
            if (!cert) return null;

            return (
              <div className="space-y-6">
                
                {/* printable parchment wrapper */}
                <div 
                  id="printable-parchment-frame"
                  className="w-full bg-[#0E0E14] border-[12px] border-double border-gold/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                >
                  
                  {/* Sakura corner element overlays */}
                  <div className="absolute top-4 left-4 w-12 h-12 border-t font-serif-jp border-l border-gold/25 text-[10px] text-gold/30 p-1 select-none pointer-events-none">
                    間
                  </div>
                  <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-gold/25 text-[10px] text-gold/30 p-1 select-none pointer-events-none text-right">
                    道
                  </div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-gold/25 text-[10px] text-gold/30 p-1 select-none pointer-events-none flex items-end">
                    学
                  </div>
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-gold/25 text-[10px] text-gold/30 p-1 select-none pointer-events-none flex items-end justify-end">
                    勝
                  </div>

                  {/* Sakura falling petal faint watermark behind text */}
                  <div className="absolute inset-x-0 top-1/4 bottom-1/4 flex items-center justify-center opacity-3 select-none pointer-events-none">
                    <span className="text-[20vw] font-serif-jp text-[#E8A5B0]">免</span>
                  </div>

                  {/* Certificate properties layout */}
                  <div className="space-y-6 relative z-10 font-mincho">
                    
                    <span className="text-[11px] font-grotesk tracking-[0.4em] text-gold uppercase block">
                      — 免許皆伝 CERTIFICATE OF HONOR —
                    </span>

                    <h2 className="text-xl font-bold font-serif-jp text-gold-glow tracking-widest mt-1">
                      {cert.tier_name.toUpperCase()}
                    </h2>

                    <p className="text-xs font-sans text-silver italic leading-relaxed max-w-md mx-auto pt-4">
                      This formal scroll registries verification that the following student has successfully traversed the path of the dojo, finishing the canonical program with distinction:
                    </p>

                    {/* Recipient Name */}
                    <div className="py-6 my-2 border-y border-gold/5 max-w-sm mx-auto">
                      <h3 className="text-3xl font-mincho font-extrabold text-paper tracking-wider select-all">
                        {cert.recipient_name}
                      </h3>
                    </div>

                    <p className="text-xs font-sans text-silver leading-relaxed max-w-md mx-auto">
                      {cert.criteria}
                    </p>

                    {/* Official score & timestamp */}
                    <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto py-2 text-xs font-mono text-silver border-t border-gold/5 mt-6">
                      <div className="text-right pr-4 border-r border-gold/5">
                        <span className="text-[9px] text-[#8A8A9A] block uppercase">SCORE ACCRUED</span>
                        <span className="text-sm text-gold font-bold">{cert.score}% Perfect</span>
                      </div>
                      <div className="text-left pl-4">
                        <span className="text-[9px] text-[#8A8A9A] block uppercase">DATE GRANTED</span>
                        <span className="text-sm text-paper">{new Date(cert.issue_date).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Signatures and Seal column */}
                    <div className="flex justify-between items-end max-w-md mx-auto pt-10">
                      
                      {/* Left Sign */}
                      <div className="text-left font-sans text-[10px] text-silver border-t border-gold/15 w-32 pt-1.5 mt-4">
                        <span className="text-paper block italic">Sensei Admin</span>
                        <span>Official Signee</span>
                      </div>

                      {/* Middle Seal block */}
                      <div className="w-14 h-14 rounded-full border border-red-500 bg-transparent flex items-center justify-center p-1 cursor-help rotate-12" title="Ma Official Red Jade Stamp">
                        <div className="w-full h-full rounded-full border border-red-500 border-dashed flex items-center justify-center text-[8px] font-bold text-red-500 font-serif-jp leading-none text-center">
                          間日本<br/>DOJO
                        </div>
                      </div>

                      {/* Right Verification text */}
                      <div className="text-right font-mono text-[9px] text-[#8A8A9A]">
                        <span className="block">VERIFY CODE:</span>
                        <span className="text-[8px] tracking-tight">{cert.verification_id}</span>
                      </div>

                    </div>

                  </div>
                </div>

                {/* Print and Share CTAs */}
                <div className="flex gap-4">
                  <button
                    onClick={handleDownload}
                    id="cert-print-btn"
                    className="flex-1 py-3.5 rounded-xl border border-gold/25 hover:border-gold text-xs font-grotesk font-bold uppercase text-gold-glow hover:bg-gold/5 transition-all flex items-center justify-center gap-2 cursor-pointer pointer-events-auto"
                  >
                    <Printer className="w-4 h-4" />
                    <span>PRINT / DOWNLOAD SCROLL</span>
                  </button>

                  <button
                    onClick={() => handleShare(cert)}
                    id="cert-share-btn"
                    className="flex-1 py-3.5 rounded-xl bg-gold text-ink font-grotesk font-bold text-xs uppercase tracking-wider hover:bg-gold-glow transition-all flex items-center justify-center gap-2 cursor-pointer pointer-events-auto"
                  >
                    <Share2 className="w-4 h-4 text-ink" />
                    <span>{shareCopied ? 'COPIED CREDENTIAL TEXT' : 'COPY & SHARE CREDENTIAL'}</span>
                  </button>
                </div>

              </div>
            );
          })()}

        </div>

      </div>

    </div>
  );
}
