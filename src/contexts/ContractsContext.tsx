"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Contract, ContractStatus, StatusChange } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

// -- Constants --
const CONTRACTS_KEY = 'contract_management_contracts';

// -- Interfaces --
interface ContractsContextType {
  contracts: Contract[];
  getContractById: (id: string) => Contract | undefined;
  createContract: (contract: Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory' | 'status'>) => Contract;
  updateContract: (id: string, updates: Partial<Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>>) => void;
  updateContractStatus: (id: string, newStatus: ContractStatus, note?: string) => void;
  deleteContract: (id: string) => void;
  clearAllContracts: () => void;
}

// -- Context --
const ContractsContext = createContext<ContractsContextType | undefined>(undefined);

// -- Provider --
export function ContractsProvider({ children }: { children: React.ReactNode }) {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. Load from LocalStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const item = window.localStorage.getItem(CONTRACTS_KEY);
        if (item) {
          setContracts(JSON.parse(item));
        }
      } catch (error) {
        console.error("Failed to load contracts:", error);
      }
      setIsInitialized(true);
    }
  }, []);

  // 2. Sync to LocalStorage whenever contracts change (after init)
  useEffect(() => {
    if (isInitialized && typeof window !== "undefined") {
      try {
        window.localStorage.setItem(CONTRACTS_KEY, JSON.stringify(contracts));
      } catch (error) {
        console.error("Failed to save contracts:", error);
      }
    }
  }, [contracts, isInitialized]);

  // -- Actions --

  const getContractById = (id: string) => {
    return contracts.find((c) => c.id === id);
  };

  const createContract = (contractData: Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory' | 'status'>) => {
    const initialStatus: ContractStatus = 'created';
    const newContract: Contract = {
      ...contractData,
      id: uuidv4(),
      status: initialStatus,
      statusHistory: [
        {
          status: initialStatus,
          timestamp: new Date().toISOString(),
          note: 'Contract created',
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setContracts(prev => [...prev, newContract]);
    return newContract;
  };

  const updateContract = (id: string, updates: Partial<Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>>) => {
    setContracts(prev => 
      prev.map((c) =>
        c.id === id
          ? { ...c, ...updates, updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  const updateContractStatus = (id: string, newStatus: ContractStatus, note?: string) => {
    setContracts(prev => 
      prev.map((c) => {
        if (c.id === id) {
          if (c.status === newStatus) return c; // Prevent dupe updates

          const statusChange: StatusChange = {
            status: newStatus,
            timestamp: new Date().toISOString(),
            note,
          };
          return {
            ...c,
            status: newStatus,
            statusHistory: [...c.statusHistory, statusChange],
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      })
    );
  };

  const deleteContract = (id: string) => {
    setContracts(prev => prev.filter((c) => c.id !== id));
  };

  const clearAllContracts = () => {
    setContracts([]);
  };

  const value = {
    contracts,
    getContractById,
    createContract,
    updateContract,
    updateContractStatus,
    deleteContract,
    clearAllContracts
  };

  // Prevent rendering children until hydration is complete to avoid mismatch
  if (!isInitialized) {
      return null; 
  }

  return (
    <ContractsContext.Provider value={value}>
      {children}
    </ContractsContext.Provider>
  );
}

// -- Hook --
export function useContracts() {
  const context = useContext(ContractsContext);
  if (context === undefined) {
    throw new Error('useContracts must be used within a ContractsProvider');
  }
  return context;
}
