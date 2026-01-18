import { useLocalStorage } from './useLocalStorage';
import { Blueprint } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

const BLUEPRINTS_KEY = 'contract_management_blueprints';

export function useBlueprints() {
  const [blueprints, setBlueprints] = useLocalStorage<Blueprint[]>(BLUEPRINTS_KEY, []);

  const getBlueprints = () => blueprints;

  const getBlueprintById = (id: string) => {
    return blueprints.find((b) => b.id === id);
  };

  const createBlueprint = (blueprint: Omit<Blueprint, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBlueprint: Blueprint = {
      ...blueprint,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBlueprints([...blueprints, newBlueprint]);
    return newBlueprint;
  };

  const updateBlueprint = (id: string, updates: Partial<Omit<Blueprint, 'id' | 'createdAt' | 'updatedAt'>>) => {
    setBlueprints(
      blueprints.map((b) =>
        b.id === id
          ? { ...b, ...updates, updatedAt: new Date().toISOString() }
          : b
      )
    );
  };

  const deleteBlueprint = (id: string) => {
    setBlueprints(blueprints.filter((b) => b.id !== id));
  };

  return {
    blueprints,
    getBlueprints,
    getBlueprintById,
    createBlueprint,
    updateBlueprint,
    deleteBlueprint,
  };
}
