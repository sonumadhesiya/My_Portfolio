import { useEffect, useRef, useState } from 'react';
import './Web3.css';

export default function Web3() {
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const connectWallet = async () => {
    setError('');
    setConnecting(true);
    try {
      if (typeof window.ethereum !== 'undefined') {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const address = accounts[0];
        setWalletAddress(address);
        const balanceHex = await window.ethereum.request({
          method: 'eth_getBalance',
          params: [address, 'latest'],
        });
        const balanceEth = (parseInt(balanceHex, 16) / 1e18).toFixed(4);
        setBalance(balanceEth);
        setConnected(true);
      } else {
        // Demo mode — no MetaMask installed
        setWalletAddress('0x742d35Cc6634C0532925a3b8D4b3e4c24e2B7A91');
        setBalance('2.4187');
        setConnected(true);
      }
    } catch (err) {
      setError('Connection rejected. Please try again.');
    }
    setConnecting(false);
  };

  const disconnect = () => {
    setConnected(false);
    setWalletAddress('');
    setBalance('');
  };

  const shortAddress = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '';

  return (
    <section id="web3" className="section web3-section" ref={sectionRef}>
      <div className="bg-blob web3-blob-1" />
      <div className="bg-blob web3-blob-2" />
      <div className="container">
        <h2 className="section-title fade-in-up">Web3 Explorer</h2>
        <div className="section-divider fade-in-up delay-100" />
        <p className="section-subtitle fade-in-up delay-200">
          I'm actively exploring the decentralized web — connect your wallet for a demo experience.
        </p>

        <div className="web3-layout">
          {/* Info Cards */}
          <div className="web3-info-col">
            {[
              { icon: '⛓️', title: 'Blockchain Basics', desc: 'Understanding distributed ledgers, consensus mechanisms, and how Web3 changes ownership of data.' },
              { icon: '📜', title: 'Smart Contracts', desc: 'Exploring Solidity and how self-executing contracts enable trustless applications on Ethereum.' },
              { icon: '🌐', title: 'dApps Development', desc: 'Building decentralized apps with ethers.js, MetaMask integration, and IPFS for storage.' },
            ].map(item => (
              <div className="web3-info-card glass-card fade-in-up delay-300" key={item.title}>
                <span className="web3-info-icon">{item.icon}</span>
                <div>
                  <h4 className="web3-info-title">{item.title}</h4>
                  <p className="web3-info-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Wallet Card */}
          <div className="web3-wallet-col fade-in-up delay-400">
            <div className="wallet-card glass-card">
              <div className="wallet-header">
                <div className="wallet-logo">
                  <svg viewBox="0 0 40 40" fill="none" className="metamask-icon">
                    <path d="M36.8 3L22.3 13.5l2.7-6.4L36.8 3z" fill="#E2761B" stroke="#E2761B" strokeWidth="0.3"/>
                    <path d="M3.2 3l14.4 10.6-2.6-6.5L3.2 3z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M31.5 27.8l-3.9 5.9 8.3 2.3 2.4-8.1-6.8-.1z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M1.7 27.9l2.3 8.1 8.3-2.3-3.9-5.9-6.7.1z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M11.9 18.2L9.7 21.5l8.2.4-.3-8.8-5.7 5.1z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M28.1 18.2l-5.8-5.2-.2 8.9 8.2-.4-2.2-3.3z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M12.3 33.7l4.9-2.4-4.2-3.3-.7 5.7z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                    <path d="M22.8 31.3l4.9 2.4-.7-5.7-4.2 3.3z" fill="#E4761B" stroke="#E4761B" strokeWidth="0.3"/>
                  </svg>
                </div>
                <div>
                  <h3 className="wallet-title">Crypto Wallet</h3>
                  <p className="wallet-subtitle">MetaMask Integration Demo</p>
                </div>
              </div>

              {!connected ? (
                <div className="wallet-connect-state">
                  <div className="wallet-animation">
                    <div className="pulse-ring" />
                    <div className="pulse-ring delay-1" />
                    <span className="wallet-center-icon">🦊</span>
                  </div>
                  <p className="wallet-hint">Connect your MetaMask wallet or see a demo without one installed.</p>
                  {error && <p className="wallet-error">{error}</p>}
                  <button
                    id="connect-wallet-btn"
                    className="btn btn-primary wallet-connect-btn"
                    onClick={connectWallet}
                    disabled={connecting}
                  >
                    {connecting ? (
                      <><span className="spinner" /> Connecting...</>
                    ) : (
                      <><span>🦊</span> Connect Wallet</>
                    )}
                  </button>
                </div>
              ) : (
                <div className="wallet-connected-state">
                  <div className="connected-badge">
                    <span className="connected-dot" />
                    Connected
                  </div>
                  <div className="wallet-address-card">
                    <span className="addr-label">Wallet Address</span>
                    <span className="addr-value">{shortAddress(walletAddress)}</span>
                  </div>
                  <div className="wallet-balance-display">
                    <span className="balance-label">Balance</span>
                    <span className="balance-value">{balance} ETH</span>
                    <span className="balance-usd">≈ ${(parseFloat(balance) * 3200).toFixed(2)} USD</span>
                  </div>
                  <div className="wallet-network">
                    <span className="network-dot" />
                    <span className="network-name">Ethereum Mainnet</span>
                  </div>
                  <button className="btn btn-outline wallet-disconnect" onClick={disconnect} id="disconnect-wallet-btn">
                    Disconnect
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
