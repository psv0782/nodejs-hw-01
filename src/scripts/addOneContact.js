import { readContacts } from '../utils/readContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  try {
    const readFile = await readContacts();
    const contacts = createFakeContact();
    const arrContacts = [...readFile, contacts];

    await writeContacts(arrContacts);
    console.log('✅ One contact added. Total contacts:', arrContacts.length);
  } catch (error) {
    console.error('❌ Failed to add contact: ', error.message);
  }
};

addOneContact();
