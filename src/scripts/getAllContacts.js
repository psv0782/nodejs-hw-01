import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  try {
    return await readContacts();
  } catch (error) {
    console.error('❌ Failed to read contacts: ', error.message);
  }
};

console.log(await getAllContacts());
