import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

export const useWeb3 = () => {
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);

  useEffect(() => {
    // Check if MetaMask is installed
    if (typeof window.ethereum !== 'undefined') {
      // Check if already connected
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => {
          if (accounts.length > 0) {
            setAccount(accounts[0]);
            setIsConnected(true);
            initializeProvider();
          }
        });

      // Listen for account changes
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsConnected(true);
          initializeProvider();
        } else {
          setAccount(null);
          setIsConnected(false);
          setProvider(null);
          setSigner(null);
        }
      });

      // Listen for chain changes
      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, []);

  const initializeProvider = () => {
    if (window.ethereum) {
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      setProvider(web3Provider);
      web3Provider.getSigner().then(s => setSigner(s));
    }
  };

  const connectWallet = async () => {
    try {
      // Wait for ethereum object to be available
      if (typeof window.ethereum === 'undefined') {
        // Try checking for specific MetaMask object
        if (!window.ethereum && !window.web3) {
          alert('MetaMask is not detected. Please make sure:\n1. MetaMask extension is installed\n2. You are using Chrome/Brave/Edge browser\n3. Refresh the page after installing');
          return;
        }
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length > 0) {
        setAccount(accounts[0]);
        setIsConnected(true);
        initializeProvider();
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      if (error.code === 4001) {
        alert('Please approve the connection request in MetaMask');
      } else {
        alert('Failed to connect wallet: ' + error.message);
      }
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setIsConnected(false);
    setProvider(null);
    setSigner(null);
  };

  const signMessage = async (message) => {
    if (!signer) {
      throw new Error('Wallet not connected');
    }
    return await signer.signMessage(message);
  };

  return {
    account,
    isConnected,
    provider,
    signer,
    connectWallet,
    disconnectWallet,
    signMessage,
  };
};


