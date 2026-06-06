import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Web3 from 'web3';

const Web3Context = createContext();

export const useWeb3 = () => useContext(Web3Context);

export const Web3Provider = ({ children }) => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [isConnected, setIsConnected] = useState(false);
  const [isWalletLoading, setIsWalletLoading] = useState(false);
  const [networkName, setNetworkName] = useState('Unknown Network');

  const updateBalance = async (web3Instance, acc) => {
    try {
      const weiBalance = await web3Instance.eth.getBalance(acc);
      const ethBalance = web3Instance.utils.fromWei(weiBalance, 'ether');
      // Format to 4 decimal places
      setBalance(parseFloat(ethBalance).toFixed(4) + ' ETH');
    } catch (error) {
      console.error("Failed to fetch balance:", error);
    }
  };

  const updateNetwork = async (web3Instance) => {
    try {
      const chainId = await web3Instance.eth.getChainId();
      // Extremely basic mapping for demo
      const networks = {
        1n: 'Ethereum Mainnet',
        11155111n: 'Sepolia Testnet',
        137n: 'Polygon Mainnet',
        42161n: 'Arbitrum One'
      };
      setNetworkName(networks[chainId] || `Chain ID: ${chainId.toString()}`);
    } catch (err) {
      console.error("Failed to fetch network:", err);
    }
  };

  const initWeb3 = useCallback(async (provider) => {
    const web3Instance = new Web3(provider);
    setWeb3(web3Instance);
    
    const accounts = await web3Instance.eth.getAccounts();
    if (accounts.length > 0) {
      setAccount(accounts[0]);
      setIsConnected(true);
      await updateBalance(web3Instance, accounts[0]);
      await updateNetwork(web3Instance);
    }
  }, []);

  // Listeners
  useEffect(() => {
    if (window.ethereum) {
      initWeb3(window.ethereum);

      window.ethereum.on('accountsChanged', async (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsConnected(true);
          const web3Instance = new Web3(window.ethereum);
          setWeb3(web3Instance);
          await updateBalance(web3Instance, accounts[0]);
        } else {
          disconnectWallet();
        }
      });

      window.ethereum.on('chainChanged', () => {
        // Recommended to reload on chain change
        window.location.reload();
      });
    }
  }, [initWeb3]);

  const connectWallet = async () => {
    setIsWalletLoading(true);
    try {
      if (window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        await initWeb3(window.ethereum);
      } else {
        alert("Please install MetaMask or another Web3 wallet.");
      }
    } catch (error) {
      console.error("User rejected request or error occurred:", error);
    } finally {
      setIsWalletLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance('0');
    setIsConnected(false);
    setWeb3(null);
  };

  const value = {
    web3,
    account,
    balance,
    isConnected,
    isWalletLoading,
    networkName,
    connectWallet,
    disconnectWallet,
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};
