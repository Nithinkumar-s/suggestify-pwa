import Dexie from 'dexie';

export const db = new Dexie('SuggestifyDB');

db.version(1).stores({
  items: '++id, category, subcategory, lastWorn, color, createdAt'
});

export const addItem = async (item) => {
  return await db.items.add({
    ...item,
    createdAt: new Date().toISOString(),
    lastWorn: null
  });
};

export const getItemsByCategory = async (category) => {
  return await db.items.where('category').equals(category).toArray();
};

export const getAllItems = async () => {
  return await db.items.toArray();
};

export const deleteItem = async (id) => {
  return await db.items.delete(id);
};

export const updateLastWorn = async (id) => {
  return await db.items.update(id, { lastWorn: new Date().toISOString() });
};
